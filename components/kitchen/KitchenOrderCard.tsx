"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import {
  acceptOrderAction,
  rejectOrderAction,
  updateOrderStatusAction,
} from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { PrintableOrder } from "@/components/print/PrintableOrder";
import {
  formatPrice,
  formatTime,
  translateKitchenStation,
  translateOrderType,
  translatePaymentMethod,
} from "@/lib/formatters";
import type { KitchenOrderDTO } from "@/lib/order-presenters";

type KitchenOrderCardProps = {
  order: KitchenOrderDTO;
  onChanged?: () => void;
};

function createFormData(values: Record<string, string | number>) {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => formData.set(key, String(value)));
  return formData;
}

export function KitchenOrderCard({ order, onChanged }: KitchenOrderCardProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [printStation, setPrintStation] = useState<"ALL" | "KITCHEN" | "PIZZA" | "BAR" | "DELIVERY">("ALL");
  const groupedItems = order.items.reduce<Record<string, typeof order.items>>((groups, item) => {
    groups[item.station] = groups[item.station] ?? [];
    groups[item.station].push(item);
    return groups;
  }, {});

  async function runAction(action: () => Promise<{ ok: boolean; message?: string }>) {
    setError(null);

    startTransition(async () => {
      const result = await action();

      if (!result.ok) {
        setError(result.message ?? "Akciu sa nepodarilo vykonať.");
        return;
      }

      toast.success("Objednávka bola aktualizovaná.");
      onChanged?.();
    });
  }

  function accept(preparationMinutes: number) {
    void runAction(() => acceptOrderAction(createFormData({ orderId: order.id, preparationMinutes })));
  }

  function update(status: string, note?: string) {
    void runAction(() => updateOrderStatusAction(createFormData({ orderId: order.id, status, note: note ?? "" })));
  }

  function reject() {
    const reason = window.prompt("Zadajte dôvod odmietnutia objednávky:");
    if (!reason) return;

    void runAction(() => rejectOrderAction(createFormData({ orderId: order.id, reason })));
  }

  function print(station: typeof printStation) {
    setPrintStation(station);
    window.setTimeout(() => window.print(), 50);
  }

  const printableStation = printStation === "ALL" ? undefined : printStation;

  return (
    <article className="rounded-2xl border bg-white p-4 shadow-sm print:border-0 print:p-0 print:shadow-none">
      <PrintableOrder
        order={order}
        station={printableStation}
        title={printStation === "ALL" ? "Celá objednávka" : translateKitchenStation(printStation)}
      />

      <div className="print:hidden">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-olive-950">{order.orderNumber}</h2>
            <p className="text-sm text-muted-foreground">
              {formatTime(order.createdAt)} · {translateOrderType(order.type)} · {order.orderCode}
            </p>
          </div>
          <strong className="text-lg text-olive-950">{formatPrice(order.total)}</strong>
        </div>

        <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">Zákazník:</span> {order.customerName}, {order.customerPhone}
          </p>
          {order.type === "DELIVERY" ? (
            <p>
              <span className="font-medium text-foreground">Adresa:</span> {order.addressStreet} {order.addressNumber},{" "}
              {order.addressCity}
              {order.deliveryZone ? ` · ${order.deliveryZone.name}` : ""}
            </p>
          ) : null}
          <p>
            <span className="font-medium text-foreground">Platba:</span> {translatePaymentMethod(order.paymentMethod)}
          </p>
          {order.customerNote ? (
            <p>
              <span className="font-medium text-foreground">Poznámka:</span> {order.customerNote}
            </p>
          ) : null}
        </div>

        <div className="mt-5 space-y-4">
          {Object.entries(groupedItems).map(([station, items]) => (
            <section key={station} className="rounded-xl bg-cream-100 p-3">
              <h3 className="font-semibold text-olive-950">{translateKitchenStation(station)}</h3>
              <ul className="mt-2 space-y-2 text-sm">
                {items.map((item) => (
                  <li key={item.id}>
                    <span className="font-medium">
                      {item.quantity}× {item.nameSnapshot}
                    </span>
                    {item.options.length ? (
                      <ul className="ml-4 mt-1 text-muted-foreground">
                        {item.options.map((option) => (
                          <li key={option.id}>{option.nameSnapshot}</li>
                        ))}
                      </ul>
                    ) : null}
                    {item.note ? <p className="ml-4 text-muted-foreground">Poznámka: {item.note}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {error ? <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

        <div className="mt-5 flex flex-wrap gap-2">
          {order.status === "NEW" ? (
            <>
              {[25, 35, 45, 60].map((minutes) => (
                <Button key={minutes} disabled={isPending} onClick={() => accept(minutes)}>
                  Prijať {minutes} min
                </Button>
              ))}
              <Button variant="destructive" disabled={isPending} onClick={reject}>
                Odmietnuť
              </Button>
            </>
          ) : null}

          {order.status === "ACCEPTED" ? (
            <>
              <Button disabled={isPending} onClick={() => update("PREPARING")}>
                Začať prípravu
              </Button>
              <Button variant="destructive" disabled={isPending} onClick={reject}>
                Odmietnuť
              </Button>
            </>
          ) : null}

          {order.status === "PREPARING" ? (
            <Button
              disabled={isPending}
              onClick={() => update(order.type === "DELIVERY" ? "OUT_FOR_DELIVERY" : "READY_FOR_PICKUP")}
            >
              {order.type === "DELIVERY" ? "Odovzdané rozvozu" : "Pripravené na odber"}
            </Button>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
          <Button variant="outline" type="button" onClick={() => print("ALL")}>
            Tlačiť celú objednávku
          </Button>
          <Button variant="outline" type="button" onClick={() => print("KITCHEN")}>
            Tlačiť kuchyňu
          </Button>
          <Button variant="outline" type="button" onClick={() => print("PIZZA")}>
            Tlačiť pizzu
          </Button>
          <Button variant="outline" type="button" onClick={() => print("DELIVERY")}>
            Tlačiť rozvoz
          </Button>
        </div>
      </div>
    </article>
  );
}
