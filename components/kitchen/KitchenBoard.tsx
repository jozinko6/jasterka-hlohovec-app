"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { KitchenOrderCard } from "@/components/kitchen/KitchenOrderCard";
import { EmptyState } from "@/components/shared/EmptyState";
import type { KitchenOrderDTO } from "@/lib/order-presenters";

type KitchenBoardProps = {
  initialOrders: KitchenOrderDTO[];
};

const columns = [
  { status: "NEW", title: "Nové" },
  { status: "ACCEPTED", title: "Prijaté" },
  { status: "PREPARING", title: "Pripravuje sa" },
] as const;

export function KitchenBoard({ initialOrders }: KitchenBoardProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewOrderAlert, setHasNewOrderAlert] = useState(false);
  const previousIdsRef = useRef(new Set(initialOrders.map((order) => order.id)));

  async function refreshOrders() {
    setIsLoading(true);

    try {
      const response = await fetch("/api/orders", { cache: "no-store" });
      const data = (await response.json()) as { orders: KitchenOrderDTO[] };
      const nextIds = new Set(data.orders.map((order) => order.id));
      const hasNewOrder = data.orders.some(
        (order) => order.status === "NEW" && !previousIdsRef.current.has(order.id),
      );

      setOrders(data.orders);
      previousIdsRef.current = nextIds;
      if (hasNewOrder) setHasNewOrderAlert(true);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    const interval = window.setInterval(() => {
      void refreshOrders();
    }, 10_000);

    return () => window.clearInterval(interval);
  }, []);

  const grouped = useMemo(
    () =>
      columns.map((column) => ({
        ...column,
        orders: orders.filter((order) => order.status === column.status),
      })),
    [orders],
  );

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-olive-950">Kuchyňa</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Objednávky sa automaticky obnovujú každých 10 sekúnd.
          </p>
        </div>
        <button
          type="button"
          className="rounded-full border px-4 py-2 text-sm font-semibold"
          onClick={() => void refreshOrders()}
        >
          {isLoading ? "Obnovujem..." : "Obnoviť"}
        </button>
      </div>

      {hasNewOrderAlert ? (
        <button
          type="button"
          className="mb-5 w-full rounded-2xl bg-orange-100 p-4 text-left text-sm font-semibold text-orange-900"
          onClick={() => setHasNewOrderAlert(false)}
        >
          Prišla nová objednávka. Kliknutím skryjete upozornenie.
        </button>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-3">
        {grouped.map((column) => (
          <section key={column.status} className="rounded-3xl bg-cream-100 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-olive-950">{column.title}</h2>
              <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold">
                {column.orders.length}
              </span>
            </div>
            <div className="space-y-4">
              {column.orders.map((order) => (
                <KitchenOrderCard key={order.id} order={order} onChanged={() => void refreshOrders()} />
              ))}
              {!column.orders.length ? (
                <EmptyState title="Žiadne objednávky" description="V tomto stĺpci momentálne nič nečaká." />
              ) : null}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
