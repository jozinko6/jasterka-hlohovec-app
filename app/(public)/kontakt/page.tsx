import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";
import { getRestaurantSettings } from "@/lib/services/settings-service";

export const dynamic = "force-dynamic";

const dayLabels = ["Pondelok", "Utorok", "Streda", "Štvrtok", "Piatok", "Sobota", "Nedeľa"];

export default async function ContactPage() {
  const settings = await getRestaurantSettings();
  const openingHours = hasDatabaseUrl()
    ? await getPrisma().openingHour.findMany({ orderBy: { dayOfWeek: "asc" } })
    : [];

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">Kontakt</p>
        <h1 className="mt-2 text-3xl font-semibold text-olive-950">
          Reštaurácia Jašterka Hlohovec
        </h1>
        <p className="mt-3 text-muted-foreground">
          Adresa, telefóny a otváracie hodiny pre reštauráciu, pizzeriu a rozvoz.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-olive-950">Prevádzka</h2>
          <div className="mt-4 space-y-2 text-sm">
            <p className="font-medium">{settings.restaurant_name}</p>
            <p>{settings.restaurant_address}</p>
            <p>Reštaurácia: {settings.restaurant_phone}</p>
            <p>Pizzeria: {settings.pizza_phone}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/objednat"
              className="rounded-full bg-accent-cta px-4 py-2 text-sm font-semibold text-white"
            >
              Objednať online
            </a>
            <a
              href="/rezervacia"
              className="rounded-full border px-4 py-2 text-sm font-semibold text-olive-950"
            >
              Rezervovať stôl
            </a>
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-olive-950">Otváracie hodiny</h2>
          {openingHours.length ? (
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {openingHours.map((hour) => (
                <li key={hour.id} className="flex justify-between gap-4">
                  <span>{dayLabels[hour.dayOfWeek - 1] ?? `Deň ${hour.dayOfWeek}`}</span>
                  <span>
                    {hour.isClosed ? "Zatvorené" : `${hour.openTime} – ${hour.closeTime}`}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              Otváracie hodiny budú doplnené po naplnení databázy.
            </p>
          )}
        </section>
      </div>

      <div className="mt-5 rounded-2xl border border-dashed bg-cream-100 p-6 text-sm text-muted-foreground">
        Miesto pre Google Maps embed alebo statickú mapu prevádzky.
      </div>
    </main>
  );
}
