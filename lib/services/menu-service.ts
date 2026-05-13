import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";

export async function getActiveCategories() {
  if (!hasDatabaseUrl()) return [];
  return getPrisma().category.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getMenuItemsByCategory(categorySlug?: string) {
  if (!hasDatabaseUrl()) return [];
  return getPrisma().menuItem.findMany({
    where: {
      category: categorySlug ? { slug: categorySlug } : undefined,
    },
    include: { category: true, options: { orderBy: { sortOrder: "asc" } } },
    orderBy: [{ category: { sortOrder: "asc" } }, { sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getFeaturedMenuItems() {
  if (!hasDatabaseUrl()) return [];
  return getPrisma().menuItem.findMany({
    where: { isFeatured: true, isAvailable: true },
    include: { category: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    take: 8,
  });
}

export async function getPopularMenuItems() {
  if (!hasDatabaseUrl()) return [];
  return getPrisma().menuItem.findMany({
    where: { isPopular: true, isAvailable: true },
    include: { category: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    take: 12,
  });
}

export async function getMenuItemBySlug(slug: string) {
  if (!hasDatabaseUrl()) return null;
  return getPrisma().menuItem.findUnique({
    where: { slug },
    include: { category: true, options: true },
  });
}

export async function getPizzaItems() {
  if (!hasDatabaseUrl()) return [];
  return getPrisma().menuItem.findMany({
    where: { station: "PIZZA", isAvailable: true },
    include: { category: true, options: { orderBy: { sortOrder: "asc" } } },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getAvailableMenuItems() {
  if (!hasDatabaseUrl()) return [];
  return getPrisma().menuItem.findMany({
    where: { isAvailable: true },
    include: { category: true, options: { orderBy: { sortOrder: "asc" } } },
    orderBy: [{ category: { sortOrder: "asc" } }, { sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function updateMenuItemAvailability(id: string, isAvailable: boolean) {
  if (!hasDatabaseUrl()) throw new Error("Databáza nie je nastavená.");

  return getPrisma().menuItem.update({
    where: { id },
    data: { isAvailable },
  });
}
