"use client";

import Link from "next/link";
import { Home, MapPin, MenuSquare, ShoppingBasket, Soup } from "lucide-react";
import { useCart, useCartTotals } from "@/components/cart/use-cart";

export function MobileBottomNav() {
  const openCart = useCart((state) => state.openCart);
  const { count } = useCartTotals();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 border-t bg-background md:hidden">
      <Link className="flex flex-col items-center justify-center gap-1 text-[11px]" href="/">
        <Home className="size-5" />
        Domov
      </Link>
      <Link className="flex flex-col items-center justify-center gap-1 text-[11px]" href="/menu">
        <MenuSquare className="size-5" />
        Menu
      </Link>
      <Link className="flex flex-col items-center justify-center gap-1 text-[11px]" href="/denne-menu">
        <Soup className="size-5" />
        Denné
      </Link>
      <button className="relative flex flex-col items-center justify-center gap-1 text-[11px]" onClick={openCart} type="button">
        <ShoppingBasket className="size-5" />
        Košík
        {count > 0 ? <span className="absolute right-4 top-1 rounded-full bg-accent-cta px-1.5 text-[10px] text-white">{count}</span> : null}
      </button>
      <Link className="flex flex-col items-center justify-center gap-1 text-[11px]" href="/kontakt">
        <MapPin className="size-5" />
        Kontakt
      </Link>
    </nav>
  );
}
