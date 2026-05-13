import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Galéria | Reštaurácia Jašterka Hlohovec",
  description:
    "Fotogaléria jedál, pizze, interiéru, terasy a priestorov na oslavy v Reštaurácii Jašterka Hlohovec.",
  alternates: { canonical: "/galeria" },
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">Galéria</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-olive-950">
          Jedlá, pizza, terasa a priestory
        </h1>
        <p className="mt-3 text-muted-foreground">
          Fotky z pôvodného webu môžu byť použité na základe súhlasu majiteľa. Placeholdery
          majú jasné názvy a dajú sa nahradiť reálnymi zábermi.
        </p>
      </div>
      <GalleryGrid />
    </section>
  );
}
