import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OpeningHours } from "@/components/layout/OpeningHours";

export function ContactSection() {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">Kontakt a mapa</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Zastavte sa v Jašterke alebo si objednajte domov</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border bg-background p-5">
              <MapPin className="mb-3 size-5 text-primary" />
              <h3 className="font-semibold">Adresa</h3>
              <p className="mt-2 text-sm text-muted-foreground">Reštaurácia Jašterka, Hlohovec</p>
            </div>
            <div className="rounded-lg border bg-background p-5">
              <Phone className="mb-3 size-5 text-primary" />
              <h3 className="font-semibold">Telefóny</h3>
              <p className="mt-2 text-sm text-muted-foreground">Reštaurácia: 033 / 742 21 35</p>
              <p className="text-sm text-muted-foreground">Pizzeria: 0905 602 650</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button className="bg-accent-cta text-white hover:bg-accent-cta/90" asChild>
              <a href="tel:+421337422135">Zavolať</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/objednat">Objednať online</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/rezervacia">Rezervovať stôl</a>
            </Button>
          </div>
          <div className="mt-8 aspect-[16/9] rounded-lg border bg-[linear-gradient(135deg,#e7dec8,#f8f3e7)] p-6 text-sm text-muted-foreground">
            Miesto pre Google Maps embed alebo statickú mapu prevádzky v Hlohovci.
          </div>
        </div>
        <OpeningHours />
      </div>
    </section>
  );
}
