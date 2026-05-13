import type { Category } from "@prisma/client";

export function MenuCategoryTabs({ categories }: { categories: Category[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <a key={category.id} href={`#${category.slug}`} className="rounded-md border px-3 py-2 text-sm hover:bg-muted">
          {category.name}
        </a>
      ))}
    </div>
  );
}
