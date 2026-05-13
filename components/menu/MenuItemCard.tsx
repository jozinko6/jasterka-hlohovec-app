"use client";

import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/use-cart";
import { formatPrice, translateKitchenStation } from "@/lib/formatters";
import type { Station } from "@/lib/types";

type MenuItemCardItem = {
  id: string;
  name: string;
  description?: string | null;
  weight?: string | null;
  price: number | string | { toNumber: () => number };
  allergens?: string[] | string | null;
  station: Station | string;
  imageUrl?: string | null;
  isAvailable?: boolean;
  isFeatured?: boolean;
  isPopular?: boolean;
};

function toNumber(value: MenuItemCardItem["price"]) {
  return typeof value === "object" ? value.toNumber() : Number(value);
}

function normalizeAllergens(value: MenuItemCardItem["allergens"]) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function MenuItemCard({ item }: { item: MenuItemCardItem }) {
  const addItem = useCart((state) => state.addItem);
  const allergens = normalizeAllergens(item.allergens);
  const imageUrl = item.imageUrl || "/images/menu/placeholder-food.jpg";
  const isAvailable = item.isAvailable ?? true;

  return (
    <article className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="relative aspect-[16/10] bg-cream-100">
        <Image
          src={imageUrl}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        {!isAvailable ? (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
            Vypredané
          </span>
        ) : null}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap gap-2">
              {item.isFeatured ? (
                <span className="rounded-full bg-olive-100 px-2 py-1 text-xs font-medium text-olive-900">
                  Odporúčané
                </span>
              ) : null}
              {item.isPopular ? (
                <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-900">
                  Obľúbené
                </span>
              ) : null}
            </div>
            <h3 className="mt-2 font-semibold text-olive-950">{item.name}</h3>
            {item.description ? (
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            ) : null}
          </div>
          <strong className="whitespace-nowrap text-olive-950">{formatPrice(item.price)}</strong>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {item.weight ? `${item.weight} · ` : ""}
          {translateKitchenStation(item.station)}
          {allergens.length ? ` · alergény: ${allergens.join(", ")}` : ""}
        </p>
        <Button
          className="mt-4 w-full bg-accent-cta text-white hover:bg-accent-cta/90"
          disabled={!isAvailable}
          onClick={() => {
            addItem({
              menuItemId: item.id,
              name: item.name,
              price: toNumber(item.price),
              imageUrl: item.imageUrl,
              weight: item.weight,
              allergens,
              station: item.station as Station,
              options: [],
            });
            toast.success(`${item.name} je v košíku.`);
          }}
        >
          + Pridať
        </Button>
      </div>
    </article>
  );
}
