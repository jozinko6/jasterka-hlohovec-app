import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#2f3a27] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <h2 className="text-xl font-bold">Reštaurácia Jašterka Hlohovec</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/78">
            Tradičná kuchyňa, výborná pizza, denné menu, rozvoz, rodinné posedenie, terasa a priestory na oslavy.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/objednat" className="rounded-full bg-[#bf5a32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a94d2b]">
              Objednať online
            </Link>
            <Link href="/rezervacia" className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15">
              Rezervovať stôl
            </Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Kontakt</h3>
          <div className="mt-3 space-y-2 text-sm text-white/78">
            <p className="flex gap-2"><MapPin className="size-4 text-[#f2b36d]" /> Pribinova 378/17, Hlohovec</p>
            <p className="flex gap-2"><Phone className="size-4 text-[#f2b36d]" /> Reštaurácia: placeholder</p>
            <p className="flex gap-2"><Phone className="size-4 text-[#f2b36d]" /> Pizzeria: placeholder</p>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Rýchle odkazy</h3>
          <div className="mt-3 grid gap-2 text-sm text-white/78">
            <Link href="/denne-menu">Denné menu</Link>
            <Link href="/menu">Jedálny lístok</Link>
            <Link href="/pizza">Pizza</Link>
            <Link href="/oslavy">Oslavy</Link>
            <Link href="/kontakt">Kontakt</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/65">
        <Clock className="mr-1 inline size-3" />
        Dnes otvorené: 10:00 - 22:00 · Rozvoz v Hlohovci a okolí
      </div>
    </footer>
  );
}
