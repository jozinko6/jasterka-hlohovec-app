"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const spaceTypes = [
  ["RESTAURANT", "Reštaurácia"],
  ["CAFE", "Kaviareň"],
  ["SALON", "Salónik"],
  ["HALL", "Sála"],
  ["TERRACE", "Terasa"],
] as const;

const occasions = [
  ["REGULAR", "Bežná rezervácia"],
  ["CELEBRATION", "Oslava"],
  ["COMPANY_EVENT", "Firemná akcia"],
  ["CHRISTENING", "Krstiny"],
  ["BIRTHDAY", "Narodeniny"],
  ["OTHER", "Iné"],
] as const;

export function ReservationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submitReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    setIsSubmitting(true);

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      date: String(form.get("date") ?? ""),
      time: String(form.get("time") ?? ""),
      guests: Number(form.get("guests") ?? 1),
      spaceType: String(form.get("spaceType") ?? "RESTAURANT"),
      occasion: String(form.get("occasion") ?? "REGULAR"),
      note: String(form.get("note") ?? ""),
    };

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setError(result.message ?? "Rezerváciu sa nepodarilo odoslať.");
        return;
      }

      event.currentTarget.reset();
      setMessage("Rezervácia bola odoslaná. Prevádzka ju následne potvrdí telefonicky alebo e-mailom.");
      toast.success("Rezervácia bola odoslaná.");
    } catch {
      setError("Rezerváciu sa nepodarilo odoslať. Skúste to prosím znova.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={submitReservation} className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-olive-900">Rezervačný formulár</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Vyplňte údaje a pošlite nezáväznú rezerváciu. Personál ju potvrdí po spracovaní.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          Meno
          <Input name="name" required minLength={2} autoComplete="name" />
        </label>
        <label className="text-sm">
          Telefón
          <Input name="phone" required autoComplete="tel" placeholder="0900 123 456" />
        </label>
        <label className="text-sm sm:col-span-2">
          E-mail voliteľne
          <Input name="email" type="email" autoComplete="email" />
        </label>
        <label className="text-sm">
          Dátum
          <Input name="date" type="date" required />
        </label>
        <label className="text-sm">
          Čas
          <Input name="time" type="time" required />
        </label>
        <label className="text-sm">
          Počet osôb
          <Input name="guests" type="number" min={1} max={150} defaultValue={2} required />
        </label>
        <label className="text-sm">
          Priestor
          <select name="spaceType" className="mt-1 h-9 w-full rounded-lg border bg-white px-3 text-sm">
            {spaceTypes.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm sm:col-span-2">
          Účel rezervácie
          <select name="occasion" className="mt-1 h-9 w-full rounded-lg border bg-white px-3 text-sm">
            {occasions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm sm:col-span-2">
          Poznámka
          <Textarea name="note" placeholder="Napr. detská stolička, oslava, špeciálne požiadavky" />
        </label>
      </div>

      {message ? <p className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p> : null}
      {error ? <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

      <Button className="mt-6 bg-accent-cta text-white hover:bg-accent-cta/90" disabled={isSubmitting}>
        {isSubmitting ? "Odosielam..." : "Odoslať rezerváciu"}
      </Button>
    </form>
  );
}
