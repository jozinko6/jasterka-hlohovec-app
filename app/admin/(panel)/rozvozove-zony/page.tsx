import { updateDeliveryZoneAction } from "@/app/actions/admin";
import { formatPrice } from "@/lib/formatters";
import { getDeliveryZones } from "@/lib/services/delivery-zone-service";

export const dynamic = "force-dynamic";

function decimalToInput(value: { toString(): string }) {
  return value.toString();
}

export default async function AdminDeliveryZonesPage() {
  const zones = await getDeliveryZones();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-olive-950">Rozvozové zóny</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Upravte dostupnosť rozvozu, poplatok, minimálnu objednávku a orientačný čas doručenia.
        </p>
      </div>

      <div className="grid gap-4">
        {zones.map((zone) => (
          <form key={zone.id} action={updateDeliveryZoneAction} className="rounded-2xl border bg-white p-4 shadow-sm">
            <input name="id" type="hidden" value={zone.id} />
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-olive-950">{zone.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Aktuálne: doprava {formatPrice(zone.deliveryFee)}, minimum {formatPrice(zone.minimumOrderAmount)},{" "}
                  {zone.estimatedMinutes} min
                </p>
              </div>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input name="isActive" type="checkbox" defaultChecked={zone.isActive} />
                Aktívna zóna
              </label>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-4">
              <label className="block text-sm font-medium">
                Cena dopravy
                <input
                  name="deliveryFee"
                  defaultValue={decimalToInput(zone.deliveryFee)}
                  className="mt-1 w-full rounded-xl border px-3 py-2"
                  inputMode="decimal"
                />
              </label>
              <label className="block text-sm font-medium">
                Minimálna objednávka
                <input
                  name="minimumOrderAmount"
                  defaultValue={decimalToInput(zone.minimumOrderAmount)}
                  className="mt-1 w-full rounded-xl border px-3 py-2"
                  inputMode="decimal"
                />
              </label>
              <label className="block text-sm font-medium">
                Čas doručenia
                <input
                  name="estimatedMinutes"
                  type="number"
                  min="1"
                  defaultValue={zone.estimatedMinutes}
                  className="mt-1 w-full rounded-xl border px-3 py-2"
                />
              </label>
              <label className="block text-sm font-medium">
                Poznámka
                <input
                  name="note"
                  defaultValue={zone.note ?? ""}
                  className="mt-1 w-full rounded-xl border px-3 py-2"
                  placeholder="Voliteľná poznámka"
                />
              </label>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="rounded-full bg-olive-900 px-5 py-2 text-sm font-semibold text-white hover:bg-olive-950"
              >
                Uložiť zónu
              </button>
            </div>
          </form>
        ))}
      </div>
    </div>
  );
}
