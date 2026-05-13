import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Oslavy a priestory | Reštaurácia Jašterka Hlohovec",
  description:
    "Priestory Reštaurácie Jašterka Hlohovec pre oslavy, krstiny, narodeniny, firemné akcie, rodinné posedenia a letnú terasu.",
  alternates: { canonical: "/oslavy" },
};

export default function CelebrationsPage() {
  const spaces = [
    "Reštaurácia",
    "Kaviareň",
    "Nefajčiarsky salónik",
    "Veľká sála",
    "Letná terasa",
    "Detské ihrisko",
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">
            Oslavy a priestory
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-olive-950">
            Priestor pre rodiny, oslavy aj firemné akcie
          </h1>
          <p className="mt-4 text-muted-foreground">
            Jašterka ponúka priestory s celkovou kapacitou približne 150 miest, vhodné
            na narodeniny, krstiny, firemné akcie a spoločenské udalosti.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {spaces.map((space) => (
              <div key={space} className="rounded-xl border bg-white p-4 font-medium shadow-sm">
                {space}
              </div>
            ))}
          </div>
          <Button className="mt-6 bg-accent-cta text-white hover:bg-accent-cta/90" asChild>
            <a href="/rezervacia">Rezervovať priestor</a>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border sm:col-span-2">
            <Image
              src="/images/restaurant/celebration-room.jpg"
              alt="Veľká sála v Jašterke"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border">
            <Image
              src="/images/restaurant/terrace.jpg"
              alt="Letná terasa Jašterka"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border">
            <Image
              src="/images/restaurant/interior.jpg"
              alt="Interiér Jašterka"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
