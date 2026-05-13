import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { getPizzaItems } from "@/lib/services/menu-service";

export const dynamic = "force-dynamic";

type PizzaItem = Awaited<ReturnType<typeof getPizzaItems>>[number];

function toMenuItemCardItem(item: PizzaItem) {
  return {
    id: item.id,
    name: item.name,
    description: item.description,
    weight: item.weight,
    price: item.price.toNumber(),
    allergens: item.allergens,
    station: item.station,
    imageUrl: item.imageUrl,
    isAvailable: item.isAvailable,
    isFeatured: item.isFeatured,
    isPopular: item.isPopular,
  };
}

export default async function PizzaPage() {
  const pizzas = await getPizzaItems();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">Pizzeria</p>
        <h1 className="mt-2 text-3xl font-semibold text-olive-950">Pizza Jašterka</h1>
        <p className="mt-3 text-muted-foreground">
          Pizza ponuka s možnosťami na extra prílohy je pripravená v databáze a bude použitá
          v ďalšej fáze pre košík.
        </p>
      </div>

      {pizzas.length ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {pizzas.map((pizza) => (
            <MenuItemCard key={pizza.id} item={toMenuItemCardItem(pizza)} />
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState
            title="Pizza ponuka zatiaľ nie je dostupná"
            description="Po spustení seedu alebo doplnení databázy sa tu zobrazia pizze."
          />
        </div>
      )}
    </main>
  );
}
