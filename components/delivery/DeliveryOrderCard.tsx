import { updateOrderStatusAction } from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { PrintableOrder } from "@/components/print/PrintableOrder";
import { PrintButton } from "@/components/print/PrintButton";
import {
  formatPrice,
  formatTime,
  translateOrderStatus,
  translatePaymentMethod,
} from "@/lib/formatters";
import type { KitchenOrderDTO } from "@/lib/order-presenters";

export function DeliveryOrderCard({ order }: { order: KitchenOrderDTO }) {
  const nextStatus = order.status === "READY_FOR_PICKUP" ? "OUT_FOR_DELIVERY" : "COMPLETED";
  const actionLabel = order.status === "READY_FOR_PICKUP" ? "Prevziať na rozvoz" : "Doručené";

  async function submitStatus(formData: FormData) {
    "use server";
    await updateOrderStatusAction(formData);
  }

  return (
    <article className="rounded-2xl border bg-white p-5 shadow-sm print:border-0 print:p-0 print:shadow-none">
      <PrintableOrder order={order} station="DELIVERY" title="Rozvozový lístok" />

      <div className="print:hidden">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-olive-950">{order.orderNumber}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {formatTime(order.createdAt)} · {translateOrderStatus(order.status)} · {order.orderCode}
            </p>
          </div>
          <strong className="text-lg text-olive-950">{formatPrice(order.total)}</strong>
        </div>

        <div className="mt-4 grid gap-2 text-sm">
          <p>
            <span className="font-medium">Zákazník:</span> {order.customerName}, {order.customerPhone}
          </p>
          <p>
            <span className="font-medium">Adresa:</span> {order.addressStreet} {order.addressNumber},{" "}
            {order.addressCity}
            {order.deliveryZone ? ` · ${order.deliveryZone.name}` : ""}
          </p>
          <p>
            <span className="font-medium">Platba:</span> {translatePaymentMethod(order.paymentMethod)}
          </p>
          {order.addressNote ? (
            <p>
              <span className="font-medium">Poznámka pre kuriéra:</span> {order.addressNote}
            </p>
          ) : null}
          {order.customerNote ? (
            <p>
              <span className="font-medium">Poznámka zákazníka:</span> {order.customerNote}
            </p>
          ) : null}
        </div>

        <div className="mt-4 rounded-xl bg-cream-100 p-3">
          <h3 className="font-semibold text-olive-950">Položky</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {order.items.map((item) => (
              <li key={item.id}>
                {item.quantity}× {item.nameSnapshot}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <form action={submitStatus} className="flex-1">
            <input type="hidden" name="orderId" value={order.id} />
            <input type="hidden" name="status" value={nextStatus} />
            <Button type="submit" className="w-full bg-accent-cta text-white hover:bg-accent-cta/90">
              {actionLabel}
            </Button>
          </form>
          <PrintButton>Tlačiť rozvoz</PrintButton>
        </div>
      </div>
    </article>
  );
}
