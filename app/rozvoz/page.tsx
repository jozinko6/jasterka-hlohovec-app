import { DeliveryOrderCard } from "@/components/delivery/DeliveryOrderCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { toKitchenOrderDTO } from "@/lib/order-presenters";
import { getDeliveryOrders } from "@/lib/services/order-service";

export const dynamic = "force-dynamic";

export default async function DeliveryPage() {
  const orders = (await getDeliveryOrders()).map(toKitchenOrderDTO);
  const readyOrders = orders.filter((order) => order.status === "READY_FOR_PICKUP");
  const onRoadOrders = orders.filter((order) => order.status === "OUT_FOR_DELIVERY");

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-10">
      <div>
        <h1 className="text-3xl font-semibold text-olive-950">Rozvoz</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Objednávky pripravené na prevzatie a objednávky, ktoré sú aktuálne na ceste.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl bg-cream-100 p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-olive-950">Pripravené na rozvoz</h2>
            <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold">
              {readyOrders.length}
            </span>
          </div>
          <div className="space-y-4">
            {readyOrders.map((order) => (
              <DeliveryOrderCard key={order.id} order={order} />
            ))}
            {!readyOrders.length ? (
              <EmptyState
                title="Žiadne objednávky na prevzatie"
                description="Kuchyňa sem pošle rozvozové objednávky po príprave."
              />
            ) : null}
          </div>
        </section>

        <section className="rounded-3xl bg-cream-100 p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-olive-950">Na ceste</h2>
            <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold">
              {onRoadOrders.length}
            </span>
          </div>
          <div className="space-y-4">
            {onRoadOrders.map((order) => (
              <DeliveryOrderCard key={order.id} order={order} />
            ))}
            {!onRoadOrders.length ? (
              <EmptyState
                title="Žiadne objednávky na ceste"
                description="Po prevzatí rozvozu sa objednávky zobrazia v tomto stĺpci."
              />
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
