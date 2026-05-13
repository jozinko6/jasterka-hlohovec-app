"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, ShoppingBasket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart, useCartTotals } from "@/components/cart/use-cart";

const nav = [
  { href: "/denne-menu", label: "Denné menu" },
  { href: "/menu", label: "Jedálny lístok" },
  { href: "/pizza", label: "Pizza" },
  { href: "/rezervacia", label: "Rezervácia" },
  { href: "/oslavy", label: "Oslavy" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const openCart = useCart((state) => state.openCart);
  const { count } = useCartTotals();

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[#fff8ec]/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Reštaurácia Jašterka Hlohovec">
          <Image
            src="/images/restaurant/logo-jasterka-wide.png"
            alt="Logo Reštaurácia Jašterka"
            width={180}
            height={80}
            priority
            className="h-12 w-32 rounded-xl bg-[#b98505] object-cover object-center shadow-sm sm:w-40"
          />
          <div className="hidden leading-tight sm:block">
            <span className="block text-sm font-bold text-[#25301f] sm:text-base">Reštaurácia Jašterka</span>
            <span className="text-xs text-[#6a6f62]">Hlohovec</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Button key={item.href} variant="ghost" asChild>
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="outline" asChild>
            <a href="tel:+421337422135">
              <Phone className="size-4" />
              Zavolať
            </a>
          </Button>
          <Button className="bg-[#bf5a32] text-white shadow-sm hover:bg-[#a94d2b]" asChild>
            <Link href="/objednat">Objednať online</Link>
          </Button>
          <Button variant="outline" size="icon" aria-label="Otvoriť košík" onClick={openCart} className="relative">
            <ShoppingBasket className="size-5" />
            {count > 0 ? <span className="absolute -right-2 -top-2 rounded-full bg-[#bf5a32] px-1.5 text-xs text-white">{count}</span> : null}
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button variant="outline" size="icon" aria-label="Otvoriť košík" onClick={openCart} className="relative">
            <ShoppingBasket className="size-5" />
            {count > 0 ? <span className="absolute -right-2 -top-2 rounded-full bg-[#bf5a32] px-1.5 text-xs text-white">{count}</span> : null}
          </Button>
          <Sheet>
            <SheetTrigger render={<Button variant="outline" size="icon" aria-label="Otvoriť menu" />}>
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="mt-8 grid gap-2">
                {nav.map((item) => (
                  <Button key={item.href} variant="ghost" className="justify-start" asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
                <Button className="mt-4 bg-[#bf5a32] text-white hover:bg-[#a94d2b]" asChild>
                  <Link href="/objednat">Objednať online</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
