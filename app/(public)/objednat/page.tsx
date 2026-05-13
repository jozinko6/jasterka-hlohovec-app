import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { getActiveDeliveryZones } from "@/lib/services/delivery-zone-service";

export const dynamic = "force-dynamic";

export default async function OrderPage() {
  const zones = await getActiveDeliveryZones();

  const deliveryZones = zones.map((zone) => ({
    id: zone.id,
    name: zone.name,
    deliveryFee: zone.deliveryFee.toNumber(),
    minimumOrderAmount: zone.minimumOrderAmount.toNumber(),
    estimatedMinutes: zone.estimatedMinutes,
    note: zone.note,
  }));

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">
          Online objednávka
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-olive-950">Objednať jedlo</h1>
        <p className="mt-3 text-muted-foreground">
          Skontrolujte košík, vyberte osobný odber alebo rozvoz a odošlite objednávku do
          reštaurácie.
        </p>
      </div>
      <div className="mt-8">
        <CheckoutForm deliveryZones={deliveryZones} />
      </div>
    </main>
  );
}
