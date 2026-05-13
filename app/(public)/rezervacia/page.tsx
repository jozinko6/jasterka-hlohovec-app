import { ReservationForm } from "@/components/reservation/ReservationForm";

export default function ReservationPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-cta">Rezervácia</p>
        <h1 className="mt-2 text-3xl font-semibold text-olive-950">Rezervovať stôl alebo priestor</h1>
        <p className="mt-3 text-muted-foreground">
          Rezervácie pre bežné posedenie, oslavy, firemné akcie a rodinné udalosti.
        </p>
      </div>
      <div className="mt-8">
        <ReservationForm />
      </div>
    </main>
  );
}
