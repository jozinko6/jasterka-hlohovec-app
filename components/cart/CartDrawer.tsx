"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatPrice } from "@/lib/formatters";
import { useCart, useCartTotals } from "@/components/cart/use-cart";

export function CartDrawer() {
  const items = useCart((state) => state.items);
  const isOpen = useCart((state) => state.isOpen);
  const closeCart = useCart((state) => state.closeCart);
  const removeItem = useCart((state) => state.removeItem);
  const updateQuantity = useCart((state) => state.updateQuantity);
  const updateNote = useCart((state) => state.updateNote);
  const { subtotal, count } = useCartTotals();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Zatvoriť košík"
        className="absolute inset-0 bg-black/40"
        onClick={closeCart}
      />
      <aside className="absolute inset-x-0 bottom-0 max-h-[90vh] overflow-hidden rounded-t-3xl bg-white shadow-2xl md:inset-y-0 md:left-auto md:right-0 md:h-full md:max-h-none md:w-[420px] md:rounded-l-3xl md:rounded-tr-none">
        <div className="flex h-full flex-col">
          <header className="flex items-center justify-between border-b p-5">
            <div>
              <h2 className="text-lg font-semibold text-olive-950">Košík</h2>
              <p className="text-sm text-muted-foreground">
                {count > 0 ? `${count} položiek v objednávke` : "Košík je prázdny"}
              </p>
            </div>
            <Button variant="outline" size="icon" onClick={closeCart} aria-label="Zatvoriť košík">
              <X className="size-4" />
            </Button>
          </header>

          <div className="flex-1 overflow-y-auto p-5">
            {!items.length ? (
              <EmptyState
                title="Košík je prázdny"
                description="Vyberte si jedlo z menu alebo pizzu a pridajte ho do košíka."
              />
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <article key={item.cartItemId} className="rounded-2xl border p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-olive-950">{item.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {formatPrice(item.price)}
                          {item.weight ? ` · ${item.weight}` : ""}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.cartItemId)}
                        aria-label={`Odstrániť ${item.name}`}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>

                    {item.selectedOptions.length ? (
                      <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                        {item.selectedOptions.map((option) => (
                          <li key={`${item.cartItemId}-${option.optionId ?? option.name}`}>
                            {option.name}
                            {option.price > 0 ? ` +${formatPrice(option.price)}` : ""}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <label className="mt-3 block text-sm">
                      <span className="text-muted-foreground">Poznámka k položke</span>
                      <textarea
                        value={item.note ?? ""}
                        onChange={(event) => updateNote(item.cartItemId, event.target.value)}
                        className="mt-1 min-h-16 w-full rounded-lg border px-3 py-2 text-sm"
                        placeholder="Napr. bez cibule"
                      />
                    </label>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="flex items-center rounded-full border">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          aria-label="Znížiť množstvo"
                        >
                          <Minus className="size-4" />
                        </Button>
                        <span className="w-9 text-center text-sm font-semibold">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          aria-label="Zvýšiť množstvo"
                        >
                          <Plus className="size-4" />
                        </Button>
                      </div>
                      <strong className="text-olive-950">
                        {formatPrice(useCart.getState().getItemTotal(item.cartItemId))}
                      </strong>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <footer className="border-t bg-cream-100 p-5">
            <div className="flex items-center justify-between text-sm">
              <span>Medzisúčet</span>
              <strong className="text-lg text-olive-950">{formatPrice(subtotal)}</strong>
            </div>
            <Button
              className="mt-4 w-full bg-accent-cta text-white hover:bg-accent-cta/90"
              disabled={!items.length}
              asChild={items.length > 0}
            >
              {items.length ? (
                <Link href="/objednat" onClick={closeCart}>
                  Pokračovať k objednávke
                </Link>
              ) : (
                <span>Pokračovať k objednávke</span>
              )}
            </Button>
          </footer>
        </div>
      </aside>
    </div>
  );
}
