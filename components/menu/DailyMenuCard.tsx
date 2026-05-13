"use client";

import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/use-cart";
import { formatDate, formatPrice } from "@/lib/formatters";
import type { DailyMenuDTO } from "@/lib/types";

export function DailyMenuCard({ menu }: { menu: DailyMenuDTO | null }) {
  const addItem = useCart((state) => state.addItem);

  if (!menu) {
    return (
      <div className="rounded-lg border bg-card p-6 text-center">
        <h3 className="text-xl font-semibold">Denné menu pripravujeme</h3>
        <p className="mt-2 text-sm text-muted-foreground">Nové denné menu sa zobrazí hneď po zverejnení v administrácii.</p>
      </div>
    );
  }

  return (
    <article className="rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge className="bg-primary text-primary-foreground">Dnes</Badge>
          <h3 className="mt-2 text-2xl font-semibold">{formatDate(menu.date)}</h3>
        </div>
        <span className="text-sm text-muted-foreground">Editovateľné denné menu z databázy</span>
      </div>
      {menu.soupName ? (
        <div className="mt-5 rounded-md bg-cream p-4">
          <p className="text-sm font-semibold">Polievka</p>
          <h4 className="text-lg font-semibold">{menu.soupName}</h4>
          <p className="text-sm text-muted-foreground">{menu.soupDescription}</p>
          {menu.soupAllergens ? <p className="mt-1 text-xs text-muted-foreground">Alergény: {menu.soupAllergens}</p> : null}
        </div>
      ) : null}
      <div className="mt-5 grid gap-3">
        {menu.items.filter((item) => item.name).map((item) => (
          <div key={item.key} className="rounded-md border p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold">{item.name}</h4>
                  {item.soldOut ? <Badge variant="destructive">Vypredané</Badge> : <Badge variant="secondary">Dostupné</Badge>}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                {item.allergens ? <p className="mt-1 text-xs text-muted-foreground">Alergény: {item.allergens}</p> : null}
              </div>
              <div className="text-right">
                <strong className="text-lg text-primary">{formatPrice(item.price ?? 0)}</strong>
                <Button
                  size="sm"
                  className="mt-2 block bg-accent-cta text-white hover:bg-accent-cta/90"
                  disabled={item.soldOut}
                  onClick={() => {
                    addItem({
                      menuItemId: `daily-${item.key}`,
                      nameSnapshot: item.name || "Denné menu",
                      priceSnapshot: item.price ?? 0,
                      station: item.key === "pizza" ? "PIZZA" : "KITCHEN",
                      options: [],
                    });
                    toast.success("Denné menu je v košíku.");
                  }}
                >
                  Objednať
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
