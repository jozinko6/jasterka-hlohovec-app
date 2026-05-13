import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  Pizza,
  ShoppingBag,
  Sparkles,
  Truck,
  UsersRound,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const quickCards = [
  {
    title: "Denné menu",
    text: "Rýchly obed v Hlohovci, pripravený na osobný odber aj rozvoz.",
    href: "/denne-menu",
    image: "/images/menu/daily-menu.jpg",
  },
  {
    title: "Jedálny lístok",
    text: "Tradičná kuchyňa, mäsové jedlá, šaláty, prílohy a dezerty.",
    href: "/menu",
    image: "/images/menu/food-speciality.jpg",
  },
  {
    title: "Pizzeria",
    text: "Pizza Jašterka, štangle, focaccio a extra prílohy podľa chuti.",
    href: "/pizza",
    image: "/images/pizza/pizza-jasterka.jpg",
  },
  {
    title: "Oslavy a posedenia",
    text: "Reštaurácia, salónik, sála a terasa pre rodiny aj firemné akcie.",
    href: "/oslavy",
    image: "/images/restaurant/celebration-room.jpg",
  },
];

const featureCards = [
  { title: "Kvalitné suroviny", text: "Poctivá domáca kuchyňa a čerstvé ingrediencie.", icon: Sparkles },
  { title: "Chrumkavá pizza", text: "Pizza s paradajkovým aj smotanovým základom.", icon: Pizza },
  { title: "Rýchly rozvoz", text: "Rozvoz v Hlohovci a okolitých obciach.", icon: Truck },
  { title: "Rodinné posedenie", text: "Priestory s terasou, sálou a detským ihriskom.", icon: UsersRound },
];

const benefits = [
  { label: "Rozvoz", detail: "Hlohovec a okolie", icon: Truck },
  { label: "Osobný odber", detail: "Objednajte vopred", icon: ShoppingBag },
  { label: "Denné menu", detail: "Obed bez čakania", icon: CalendarDays },
  { label: "Platba", detail: "Hotovosť alebo karta pri prevzatí", icon: CreditCard },
];

export default function HomePage() {
  return (
    <main className="bg-[#fff8ec]">
      <section className="border-b bg-[#2f3b27] text-white">
        <div className="mx-auto grid max-w-7xl gap-2 px-4 py-3 text-sm sm:px-6 md:grid-cols-3 lg:px-8">
          <p className="flex items-center gap-2">
            <MapPin className="size-4 text-[#f0bd63]" /> Pribinova 378/17, Hlohovec
          </p>
          <p className="flex items-center gap-2">
            <Clock className="size-4 text-[#f0bd63]" /> Dnes otvorené: 10:00 – 22:00
          </p>
          <p className="flex items-center gap-2">
            <Truck className="size-4 text-[#f0bd63]" /> Rozvoz v Hlohovci a okolí
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(29,38,25,0.97), rgba(42,51,33,0.82), rgba(42,51,33,0.36)), url('/images/restaurant/hero-restaurant.jpg')",
          }}
        />
        <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div className="max-w-3xl text-white">
            <div className="mb-8 inline-flex rounded-3xl bg-[#b98505]/90 p-3 shadow-2xl ring-1 ring-white/20">
              <Image
                src="/images/restaurant/logo-jasterka-wide.png"
                alt="Reštaurácia Jašterka Hlohovec"
                width={520}
                height={270}
                priority
                className="h-auto w-[280px] rounded-2xl object-cover sm:w-[420px]"
              />
            </div>
            <p className="mb-4 inline-flex rounded-full bg-white/12 px-4 py-2 text-sm font-medium ring-1 ring-white/20">
              Tradičné recepty, kvalitné ingrediencie
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Tradičná kuchyňa a pizza v Hlohovci
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/86">
              Denné menu, rozvoz, pizza a príjemné posedenie pre rodiny, oslavy aj firemné akcie.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="h-12 bg-[#bf5a32] px-6 text-white shadow-lg shadow-black/20 hover:bg-[#a94d2b]" asChild>
                <Link href="/objednat">Objednať online</Link>
              </Button>
              <Button size="lg" variant="secondary" className="h-12 px-6" asChild>
                <Link href="/pizza">Pozrieť pizzu</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 border-white/40 bg-white/10 px-6 text-white hover:bg-white/20" asChild>
                <Link href="/rezervacia">Rezervovať stôl</Link>
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap gap-3 text-sm text-white/80">
              <span className="rounded-full bg-white/12 px-4 py-2">Otvorené podľa otváracích hodín</span>
              <span className="rounded-full bg-white/12 px-4 py-2">Rozvoz dostupný</span>
              <span className="rounded-full bg-white/12 px-4 py-2">Príprava približne 35 min</span>
            </div>
          </div>

          <div className="grid gap-3 rounded-3xl border border-white/15 bg-white/12 p-4 shadow-2xl backdrop-blur md:grid-cols-2">
            {featureCards.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="rounded-2xl bg-white/94 p-5 text-[#25301f] shadow-sm">
                  <Icon className="mb-4 size-7 text-[#bf5a32]" />
                  <h2 className="font-semibold">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#5d6256]">{feature.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#bf5a32]">Rýchle voľby</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#25301f]">Čo si dáte dnes?</h2>
          </div>
          <p className="max-w-xl text-sm text-[#66695f]">
            Prejdite priamo na obedové menu, kompletný lístok, pizzeriu alebo priestory na oslavy.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {quickCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className="h-44 bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.03), rgba(0,0,0,0.24)), url('${card.image}')`,
                }}
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-[#25301f]">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#66695f]">{card.text}</p>
                <span className="mt-4 inline-flex text-sm font-semibold text-[#bf5a32]">
                  Otvoriť sekciu
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.label} className="flex items-center gap-3 rounded-2xl bg-[#f7efe0] p-4">
                <span className="grid size-11 place-items-center rounded-full bg-[#3c4a2f] text-white">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-[#25301f]">{benefit.label}</h3>
                  <p className="text-sm text-[#66695f]">{benefit.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div className="rounded-3xl bg-[#3c4a2f] p-7 text-white shadow-xl">
          <Utensils className="size-8 text-[#f0bd63]" />
          <h2 className="mt-4 text-2xl font-bold">Jedálny lístok doplnený podľa aktuálneho webu</h2>
          <p className="mt-3 text-white/80">
            V databázovom seede sú pripravené pizze, štangle, focaccio aj jedlá z aktuálneho webu.
            Pred produkciou stačí overiť ceny a dostupnosť.
          </p>
        </div>
        <div className="rounded-3xl bg-[#bf5a32] p-7 text-white shadow-xl">
          <Phone className="size-8 text-white/90" />
          <h2 className="mt-4 text-2xl font-bold">Objednávky a rezervácie</h2>
          <p className="mt-3 text-white/85">
            Online objednávka je pripravená na ďalšie testovanie. Pre klasické objednávky ostáva
            miesto aj pre telefónne kontakty reštaurácie a pizzerie.
          </p>
          <Button className="mt-6 bg-white text-[#bf5a32] hover:bg-white/90" asChild>
            <Link href="/kontakt">Kontaktovať prevádzku</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
