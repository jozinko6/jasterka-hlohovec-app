"use client";

import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/components/cart/use-cart";
import { formatPrice } from "@/lib/formatters";
import type { MenuItemDTO } from "@/lib/types";

export function PizzaCard({ item, index }: { item: MenuItemDTO; index: number }) {
  const addItem = useCart((state) => state.addItem);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [note, setNote] = useState("");

  const options = item.options ?? [];
  const selected = options.filter((option) => selectedOptions.includes(option.id));
  const total = item.price + selected.reduce((sum, option) => sum + option.price, 0);

  return (
    <article className="grid overflow-hidden rounded-lg border bg-card shadow-sm">
      <div className="relative aspect-[4/3]">
        <Image src={item.imageUrl || "/images/pizza/pizza-jasterka.jpg"} alt={item.name} fill className="object-cover" sizes="(min-width:1024px) 33vw, 100vw" />
        <Badge className="absolute left-3 top-3 bg-primary text-primary-foreground">Pizza č. {index + 1}</Badge>
        {!item.isAvailable ? <Badge variant="destructive" className="absolute right-3 top-3">Vypredané</Badge> : null}
      </div>
      <div className="space-y-4 p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
          </div>
          <strong className="whitespace-nowrap text-lg text-primary">{formatPrice(total)}</strong>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {item.weight ? <span className="rounded-full bg-muted px-2 py-1">{item.weight}</span> : null}
          {item.allergens ? <span className="rounded-full bg-muted px-2 py-1">Alergény: {item.allergens}</span> : null}
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Úpravy pizze</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {options.map((option) => (
              <label key={option.id} className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedOptions.includes(option.id)}
                  onChange={(event) =>
                    setSelectedOptions((current) =>
                      event.target.checked ? [...current, option.id] : current.filter((id) => id !== option.id),
                    )
                  }
                />
                <span>{option.name}</span>
                {option.price > 0 ? <span className="ml-auto text-muted-foreground">+{formatPrice(option.price)}</span> : null}
              </label>
            ))}
          </div>
        </div>
        <Textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Poznámka ku pizze" aria-label="Poznámka ku pizze" />
        <Button
          className="w-full bg-accent-cta text-white hover:bg-accent-cta/90"
          disabled={!item.isAvailable}
          onClick={() => {
            addItem({
              menuItemId: item.id,
              nameSnapshot: item.name,
              priceSnapshot: item.price,
              station: item.station,
              note,
              options: selected.map((option) => ({ nameSnapshot: option.name, priceSnapshot: option.price })),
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
