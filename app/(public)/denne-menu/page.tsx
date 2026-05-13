import { EmptyState } from "@/components/shared/EmptyState";
import { formatDate, formatPrice } from "@/lib/formatters";
import { getTodayDailyMenu } from "@/lib/services/daily-menu-service";

export const dynamic = "force-dynamic";

export default async function DailyMenuPage() {
  const menu = await getTodayDailyMenu();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">Dnes</p>
        <h1 className="mt-2 text-3xl font-semibold text-olive-950">Denné menu</h1>
        <p className="mt-3 text-muted-foreground">
          Aktuálna obedová ponuka Reštaurácie Jašterka Hlohovec.
        </p>
      </div>

      {menu ? (
        <section className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-muted-foreground">{formatDate(menu.date)}</p>
          <div className="mt-5 rounded-xl bg-cream-100 p-4">
            <h2 className="font-semibold text-olive-950">Polievka</h2>
            <p className="mt-1">{menu.soupName || "Polievka bude doplnená."}</p>
            {menu.soupDescription ? (
              <p className="mt-1 text-sm text-muted-foreground">{menu.soupDescription}</p>
            ) : null}
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              {
                name: menu.menu1Name,
                description: menu.menu1Description,
                price: menu.menu1Price,
                isSoldOut: menu.menu1IsSoldOut,
              },
              {
                name: menu.menu2Name,
                description: menu.menu2Description,
                price: menu.menu2Price,
                isSoldOut: menu.menu2IsSoldOut,
              },
              {
                name: menu.menu3Name,
                description: menu.menu3Description,
                price: menu.menu3Price,
                isSoldOut: menu.menu3IsSoldOut,
              },
            ].map((item, index) =>
              item.name ? (
                <article key={item.name} className="rounded-xl border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-olive-950">Menu {index + 1}</h3>
                    {item.isSoldOut ? (
                      <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-700">
                        Vypredané
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 font-medium">{item.name}</p>
                  {item.description ? (
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  ) : null}
                  {item.price ? (
                    <p className="mt-4 font-semibold text-olive-950">{formatPrice(item.price)}</p>
                  ) : null}
                </article>
              ) : null,
            )}
          </div>
        </section>
      ) : (
        <div className="mt-8">
          <EmptyState
            title="Denné menu pripravujeme"
            description="Dnešná ponuka zatiaľ nie je zverejnená."
          />
        </div>
      )}
    </main>
  );
}
