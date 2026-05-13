import { updateOrderStatusAction } from "@/app/actions/admin";
import { AdminTable } from "@/components/admin/AdminTable";
import { Button } from "@/components/ui/button";
import {
  formatPrice,
  formatTime,
  translateOrderStatus,
  translateOrderType,
} from "@/lib/formatters";
import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";

export default async function AdminOrdersPage() {
  const orders = hasDatabaseUrl()
    ? await getPrisma().order.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
        include: { items: true },
      })
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-olive-950">Objednávky</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Posledných 50 objednávok s rýchlou zmenou stavov.
        </p>
      </div>
      <AdminTable
        columns={["Čas", "Číslo", "Kód", "Zákazník", "Typ", "Stav", "Položky", "Suma", "Akcie"]}
        rows={orders.map((order) => [
          formatTime(order.createdAt),
          order.orderNumber,
          order.orderCode,
          order.customerName,
          translateOrderType(order.type),
          translateOrderStatus(order.status),
          order.items.length,
          formatPrice(order.total),
          <div key={order.id} className="flex flex-wrap gap-2">
            {order.status === "READY_FOR_PICKUP" || order.status === "OUT_FOR_DELIVERY" ? (
              <StatusForm orderId={order.id} status="COMPLETED" label="Dokončiť" />
            ) : null}
            <Button variant="outline" size="sm" asChild>
              <a href={`/objednavka/${order.orderCode}`}>Detail</a>
            </Button>
          </div>,
        ])}
      />
    </div>
  );
}

function StatusForm({ orderId, status, label }: { orderId: string; status: string; label: string }) {
  async function submitStatus(formData: FormData) {
    "use server";
    await updateOrderStatusAction(formData);
  }

  return (
    <form action={submitStatus}>
      <input type="hidden" name="orderId" value={orderId} />
      <input type="hidden" name="status" value={status} />
      <Button size="sm" type="submit">
        {label}
      </Button>
    </form>
  );
}
