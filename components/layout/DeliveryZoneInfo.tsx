import type { DeliveryZoneDTO } from "@/lib/types";
import { formatPrice } from "@/lib/formatters";

export function DeliveryZoneInfo({ zones }: { zones: DeliveryZoneDTO[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {zones.map((zone) => (
        <div key={zone.id} className="rounded-lg border bg-card p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold">{zone.name}</h3>
            <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">{zone.estimatedMinutes} min</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">Doprava {formatPrice(zone.deliveryFee)} · min. objednávka {formatPrice(zone.minimumOrderAmount)}</p>
          {zone.note ? <p className="mt-2 text-xs text-muted-foreground">{zone.note}</p> : null}
        </div>
      ))}
    </div>
  );
}
