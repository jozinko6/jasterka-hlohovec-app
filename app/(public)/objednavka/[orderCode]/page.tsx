import Link from "next/link";
import { EmptyState } from "@/components/shared/EmptyState";
import { OrderStatusTimeline } from "@/components/order/OrderStatusTimeline";
import {
  formatPrice,
  formatTime,
  translateOrderStatus,
  translateOrderType,
  translatePaymentMethod,
} from "@/lib/formatters";
import { getOrderByCode } from "@/lib/services/order-service";
import type { OrderStatus, OrderType } from "@/lib/types";

export default async function OrderTrackingPage({
  params,
}: {
  params: Promise<{ orderCode: string }>;
}) {
  const { orderCode } = await params;
  const order = await getOrderByCode(orderCode);

  if (!order) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <EmptyState
          title="Objednávka nebola nájdená"
          description="Skontrolujte kód objednávky alebo kontaktujte reštauráciu."
        />
      </main>
    );
  }

  const rejectionReason =
    order.statusHistory.findLast((history) => history.status === "REJECTED" || history.status === "CANCELLED")
      ?.note ?? null;
  const estimatedReadyAt = order.acceptedAt && order.acceptedPreparationMinutes
    ? new Date(order.acceptedAt.getTime() + order.acceptedPreparationMinutes * 60_000)
    : null;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">
            Sledovanie objednávky
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-olive-950">
            Objednávka {order.orderNumber}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">Kód sledovania: {order.orderCode}</p>
        </div>
        <Link
          href={`/objednavka/${order.orderCode}`}
          className="rounded-full border px-4 py-2 text-center text-sm font-semibold text-olive-950"
        >
          Obnoviť stav
        </Link>
      </div>

      <section className="mt-8 rounded-2xl border bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-muted-foreground">Aktuálny stav</p>
            <p className="mt-1 font-semibold text-olive-950">{translateOrderStatus(order.status)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Typ objednávky</p>
            <p className="mt-1 font-semibold text-olive-950">{translateOrderType(order.type)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Predpokladaný čas</p>
            <p className="mt-1 font-semibold text-olive-950">
              {estimatedReadyAt ? formatTime(estimatedReadyAt) : "Čaká na potvrdenie"}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <OrderStatusTimeline
          status={order.status as OrderStatus}
          type={order.type as OrderType}
          rejectionReason={rejectionReason}
        />
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-olive-950">Položky objednávky</h2>
          <div className="mt-4 space-y-4">
            {order.items.map((item) => (
              <article key={item.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                <div className="flex justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-olive-950">
                      {item.quantity}× {item.nameSnapshot}
                    </h3>
                    {item.options.length ? (
                      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                        {item.options.map((option) => (
                          <li key={option.id}>
                            {option.nameSnapshot}
                            {option.priceSnapshot.toNumber() > 0
                              ? ` +${formatPrice(option.priceSnapshot)}`
                              : ""}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {item.note ? (
                      <p className="mt-2 text-sm text-muted-foreground">Poznámka: {item.note}</p>
                    ) : null}
                  </div>
                  <strong className="whitespace-nowrap text-olive-950">
                    {formatPrice(item.priceSnapshot.toNumber() * item.quantity)}
                  </strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-olive-950">Súhrn</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Medzisúčet</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Doprava</span>
                <span>{formatPrice(order.deliveryFee)}</span>
              </div>
              <div className="flex justify-between border-t pt-3 text-base font-semibold text-olive-950">
                <span>Spolu</span>
                <span>{formatPrice(order.total)}</span>
              </div>
              <div className="flex justify-between pt-2">
                <span>Platba</span>
                <span>{translatePaymentMethod(order.paymentMethod)}</span>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-olive-950">Kontakt</h2>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>{order.customerName}</p>
              <p>{order.customerPhone}</p>
              {order.customerEmail ? <p>{order.customerEmail}</p> : null}
              {order.customerNote ? <p>Poznámka: {order.customerNote}</p> : null}
            </div>
          </section>

          {order.type === "DELIVERY" ? (
            <section className="rounded-2xl border bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-olive-950">Adresa doručenia</h2>
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <p>
                  {order.addressStreet} {order.addressNumber}
                </p>
                <p>{order.addressCity}</p>
                {order.deliveryZone ? <p>Zóna: {order.deliveryZone.name}</p> : null}
                {order.addressNote ? <p>Poznámka pre kuriéra: {order.addressNote}</p> : null}
              </div>
            </section>
          ) : null}
        </aside>
      </div>
    </main>
  );
}
