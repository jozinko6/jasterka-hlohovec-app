import { MenuCategoryTabs } from "@/components/menu/MenuCategoryTabs";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { getActiveCategories, getAvailableMenuItems } from "@/lib/services/menu-service";

export const dynamic = "force-dynamic";

type MenuItem = Awaited<ReturnType<typeof getAvailableMenuItems>>[number];

function toMenuItemCardItem(item: MenuItem) {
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

export default async function MenuPage() {
  const [categories, items] = await Promise.all([getActiveCategories(), getAvailableMenuItems()]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">
          Jedálny lístok
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-olive-950">
          Tradičné jedlá, špeciality a prílohy
        </h1>
        <p className="mt-3 text-muted-foreground">
          Prehľadná ponuka jedál Reštaurácie Jašterka. Ceny a dostupnosť sa dajú spravovať
          v administrácii.
        </p>
      </div>

      {categories.length ? (
        <div className="mt-6">
          <MenuCategoryTabs categories={categories} />
        </div>
      ) : null}

      <div className="mt-8 space-y-10">
        {categories.map((category) => {
          const categoryItems = items.filter((item) => item.categoryId === category.id);
          if (!categoryItems.length) return null;

          return (
            <section key={category.id} id={category.slug} className="scroll-mt-24">
              <h2 className="text-xl font-semibold text-olive-950">{category.name}</h2>
              <div className="mt-4 grid gap-5 md:grid-cols-2">
                {categoryItems.map((item) => (
                  <MenuItemCard key={item.id} item={toMenuItemCardItem(item)} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {!items.length ? (
        <div className="mt-8">
          <EmptyState
            title="Jedálny lístok zatiaľ nie je dostupný"
            description="Po naplnení databázy sa tu zobrazia kategórie a jedlá."
          />
        </div>
      ) : null}
    </main>
  );
}
