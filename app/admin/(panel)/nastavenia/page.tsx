import { updateRestaurantSettingsAction } from "@/app/actions/admin";
import { getRestaurantSettings } from "@/lib/services/settings-service";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getRestaurantSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-olive-950">Nastavenia prevádzky</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Základné nastavenia pre objednávanie, kontakty a informácie zobrazené zákazníkom.
        </p>
      </div>

      <form action={updateRestaurantSettingsAction} className="space-y-5 rounded-2xl border bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-medium">
            Názov prevádzky
            <input
              name="restaurant_name"
              defaultValue={settings.restaurant_name}
              className="mt-1 w-full rounded-xl border px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium">
            Adresa
            <input
              name="restaurant_address"
              defaultValue={settings.restaurant_address}
              className="mt-1 w-full rounded-xl border px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium">
            Telefón reštaurácia
            <input
              name="restaurant_phone"
              defaultValue={settings.restaurant_phone}
              className="mt-1 w-full rounded-xl border px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium">
            Telefón pizzeria
            <input
              name="pizza_phone"
              defaultValue={settings.pizza_phone}
              className="mt-1 w-full rounded-xl border px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium">
            Priemerný čas prípravy
            <input
              name="average_preparation_minutes"
              type="number"
              min="1"
              defaultValue={settings.average_preparation_minutes}
              className="mt-1 w-full rounded-xl border px-3 py-2"
            />
          </label>
        </div>

        <label className="block text-sm font-medium">
          Popis webu
          <textarea
            name="site_description"
            defaultValue={settings.site_description}
            className="mt-1 min-h-24 w-full rounded-xl border px-3 py-2"
          />
        </label>

        <div className="grid gap-3 rounded-2xl bg-cream-50 p-4 md:grid-cols-3">
          <label className="flex items-center gap-2 text-sm font-medium">
            <input name="ordering_enabled" type="checkbox" defaultChecked={settings.ordering_enabled === "true"} />
            Online objednávky zapnuté
          </label>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input name="delivery_enabled" type="checkbox" defaultChecked={settings.delivery_enabled === "true"} />
            Rozvoz zapnutý
          </label>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input name="pickup_enabled" type="checkbox" defaultChecked={settings.pickup_enabled === "true"} />
            Osobný odber zapnutý
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-full bg-olive-900 px-6 py-3 text-sm font-semibold text-white hover:bg-olive-950"
          >
            Uložiť nastavenia
          </button>
        </div>
      </form>
    </div>
  );
}
