"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EmptyState } from "@/components/shared/EmptyState";
import { useCart, useCartTotals } from "@/components/cart/use-cart";
import { formatPrice } from "@/lib/formatters";
import type { OrderType, PaymentMethod } from "@/lib/types";

type DeliveryZoneOption = {
  id: string;
  name: string;
  deliveryFee: number;
  minimumOrderAmount: number;
  estimatedMinutes: number;
  note?: string | null;
};

type CheckoutFormProps = {
  deliveryZones?: DeliveryZoneOption[];
};

export function CheckoutForm({ deliveryZones = [] }: CheckoutFormProps) {
  const router = useRouter();
  const items = useCart((state) => state.items);
  const clearCart = useCart((state) => state.clearCart);
  const { subtotal } = useCartTotals();
  const [orderType, setOrderType] = useState<OrderType>("PICKUP");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("CASH");
  const [deliveryZoneId, setDeliveryZoneId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [addressStreet, setAddressStreet] = useState("");
  const [addressNumber, setAddressNumber] = useState("");
  const [addressCity, setAddressCity] = useState("");
  const [addressNote, setAddressNote] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [requestedTimeMode, setRequestedTimeMode] = useState<"ASAP" | "SCHEDULED">("ASAP");
  const [requestedTime, setRequestedTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedZone = useMemo(
    () => deliveryZones.find((zone) => zone.id === deliveryZoneId),
    [deliveryZoneId, deliveryZones],
  );
  const deliveryFee = orderType === "DELIVERY" ? selectedZone?.deliveryFee ?? 0 : 0;
  const total = subtotal + deliveryFee;
  const minimumOrderMissing =
    orderType === "DELIVERY" &&
    selectedZone &&
    subtotal < selectedZone.minimumOrderAmount;

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!items.length) {
      setErrorMessage("Košík je prázdny. Najprv si vyberte jedlo z menu.");
      return;
    }

    if (minimumOrderMissing) {
      setErrorMessage(
        `Minimálna objednávka pre zónu ${selectedZone.name} je ${formatPrice(
          selectedZone.minimumOrderAmount,
        )}.`,
      );
      return;
    }

    setIsSubmitting(true);

    const payload = {
      customerName,
      customerPhone,
      customerEmail,
      type: orderType,
      paymentMethod,
      deliveryZoneId: orderType === "DELIVERY" ? deliveryZoneId : undefined,
      addressStreet: orderType === "DELIVERY" ? addressStreet : undefined,
      addressNumber: orderType === "DELIVERY" ? addressNumber : undefined,
      addressCity: orderType === "DELIVERY" ? addressCity : undefined,
      addressNote: orderType === "DELIVERY" ? addressNote : undefined,
      customerNote,
      requestedTime: requestedTimeMode === "SCHEDULED" && requestedTime ? requestedTime : undefined,
      items: items.map((item) => ({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        note: item.note,
        options: item.selectedOptions
          .filter((option) => option.optionId)
          .map((option) => ({ menuItemOptionId: option.optionId })),
      })),
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { orderCode?: string; message?: string };

      if (!response.ok || !result.orderCode) {
        setErrorMessage(result.message ?? "Objednávku sa nepodarilo odoslať.");
        return;
      }

      clearCart();
      toast.success("Objednávka bola odoslaná.");
      router.push(`/objednavka/${result.orderCode}`);
    } catch {
      setErrorMessage("Objednávku sa nepodarilo odoslať. Skúste to znova.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!items.length) {
    return (
      <EmptyState
        title="Košík je prázdny"
        description="Prejdite do jedálneho lístka alebo pizze a pridajte položky do košíka."
      />
    );
  }

  return (
    <form onSubmit={submitOrder} className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-5">
        <section className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-olive-950">Spôsob prevzatia</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ["PICKUP", "Osobný odber"],
              ["DELIVERY", "Rozvoz"],
            ].map(([value, label]) => (
              <label key={value} className="rounded-xl border p-4 text-sm">
                <input
                  type="radio"
                  name="orderType"
                  value={value}
                  checked={orderType === value}
                  onChange={() => setOrderType(value as OrderType)}
                  className="mr-2"
                />
                {label}
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-olive-950">Kontaktné údaje</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm">
              Meno
              <Input value={customerName} onChange={(event) => setCustomerName(event.target.value)} required />
            </label>
            <label className="text-sm">
              Telefón
              <Input value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} required />
            </label>
            <label className="text-sm sm:col-span-2">
              E-mail voliteľne
              <Input
                type="email"
                value={customerEmail}
                onChange={(event) => setCustomerEmail(event.target.value)}
              />
            </label>
          </div>
        </section>

        {orderType === "DELIVERY" ? (
          <section className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-olive-950">Adresa doručenia</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm sm:col-span-2">
                Rozvozová zóna
                <select
                  value={deliveryZoneId}
                  onChange={(event) => {
                    const nextZone = deliveryZones.find((zone) => zone.id === event.target.value);
                    setDeliveryZoneId(event.target.value);
                    if (nextZone && !addressCity) setAddressCity(nextZone.name);
                  }}
                  required
                  className="mt-1 h-9 w-full rounded-lg border bg-white px-3 text-sm"
                >
                  <option value="">Vyberte zónu</option>
                  {deliveryZones.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.name}
                    </option>
                  ))}
                </select>
              </label>
              {selectedZone ? (
                <div className="rounded-xl bg-cream-100 p-3 text-sm sm:col-span-2">
                  Doprava {formatPrice(selectedZone.deliveryFee)} · minimum{" "}
                  {formatPrice(selectedZone.minimumOrderAmount)} · približne{" "}
                  {selectedZone.estimatedMinutes} min.
                </div>
              ) : null}
              <label className="text-sm">
                Ulica
                <Input value={addressStreet} onChange={(event) => setAddressStreet(event.target.value)} required />
              </label>
              <label className="text-sm">
                Číslo domu
                <Input value={addressNumber} onChange={(event) => setAddressNumber(event.target.value)} required />
              </label>
              <label className="text-sm sm:col-span-2">
                Obec
                <Input value={addressCity} onChange={(event) => setAddressCity(event.target.value)} required />
              </label>
              <label className="text-sm sm:col-span-2">
                Poznámka pre kuriéra
                <Textarea value={addressNote} onChange={(event) => setAddressNote(event.target.value)} />
              </label>
            </div>
          </section>
        ) : null}

        <section className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-olive-950">Čas a platba</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm">
              Čas
              <select
                value={requestedTimeMode}
                onChange={(event) => setRequestedTimeMode(event.target.value as "ASAP" | "SCHEDULED")}
                className="mt-1 h-9 w-full rounded-lg border bg-white px-3 text-sm"
              >
                <option value="ASAP">Čo najskôr</option>
                <option value="SCHEDULED">Na konkrétny čas</option>
              </select>
            </label>
            {requestedTimeMode === "SCHEDULED" ? (
              <label className="text-sm">
                Konkrétny čas
                <Input
                  type="datetime-local"
                  value={requestedTime}
                  onChange={(event) => setRequestedTime(event.target.value)}
                  required
                />
              </label>
            ) : null}
            <label className="text-sm sm:col-span-2">
              Platba
              <select
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)}
                className="mt-1 h-9 w-full rounded-lg border bg-white px-3 text-sm"
              >
                <option value="CASH">Hotovosť</option>
                <option value="CARD_ON_DELIVERY">Kartou pri prevzatí</option>
                <option value="ONLINE_CARD" disabled>
                  Online kartou, pripravujeme
                </option>
              </select>
            </label>
            <label className="text-sm sm:col-span-2">
              Poznámka k objednávke
              <Textarea value={customerNote} onChange={(event) => setCustomerNote(event.target.value)} />
            </label>
          </div>
        </section>
      </div>

      <aside className="h-fit rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-olive-950">Súhrn objednávky</h2>
        <div className="mt-4 space-y-3">
          {items.map((item) => (
            <div key={item.cartItemId} className="border-b pb-3 text-sm">
              <div className="flex justify-between gap-3">
                <span>
                  {item.quantity}× {item.name}
                </span>
                <span>{formatPrice(useCart.getState().getItemTotal(item.cartItemId))}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Medzisúčet</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Doprava</span>
            <span>{formatPrice(deliveryFee)}</span>
          </div>
          <div className="flex justify-between border-t pt-3 text-base font-semibold text-olive-950">
            <span>Spolu</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        {minimumOrderMissing ? (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            Minimálna objednávka pre túto zónu ešte nie je splnená.
          </p>
        ) : null}
        {errorMessage ? (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{errorMessage}</p>
        ) : null}
        <Button
          type="submit"
          className="mt-5 w-full bg-accent-cta text-white hover:bg-accent-cta/90"
          disabled={isSubmitting || Boolean(minimumOrderMissing)}
        >
          {isSubmitting ? "Odosielam..." : "Potvrdiť objednávku"}
        </Button>
      </aside>
    </form>
  );
}
