"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import type { CategoryDTO, MenuItemDTO } from "@/lib/types";

export function MenuCatalog({ categories, items }: { categories: CategoryDTO[]; items: MenuItemDTO[] }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = category === "all" || item.categorySlug === category;
      const matchesQuery = `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, items, query]);

  return (
    <div className="space-y-6">
      <div className="sticky top-18 z-20 bg-background/95 py-4 backdrop-blur">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Hľadať jedlo, pizzu alebo prílohu" className="pl-9" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <Button variant={category === "all" ? "default" : "outline"} onClick={() => setCategory("all")}>Všetko</Button>
            {categories.map((cat) => (
              <Button key={cat.id} variant={category === cat.slug ? "default" : "outline"} onClick={() => setCategory(cat.slug)} className="whitespace-nowrap">
                {cat.name}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">Nenašli sme žiadne jedlo podľa zadaného filtra.</div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => <MenuItemCard key={item.id} item={item} />)}
        </div>
      )}
    </div>
  );
}
