import type { ReservationStatus } from "@prisma/client";
import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";
import type { CreateReservationInput } from "@/lib/validations";

export async function createReservation(input: CreateReservationInput) {
  if (!hasDatabaseUrl()) throw new Error("Databáza nie je nastavená.");

  return getPrisma().reservation.create({
    data: {
      ...input,
      email: input.email || undefined,
    },
  });
}

export async function getReservations() {
  if (!hasDatabaseUrl()) return [];

  return getPrisma().reservation.findMany({ orderBy: [{ date: "asc" }, { time: "asc" }] });
}

export async function updateReservationStatus(id: string, status: ReservationStatus) {
  if (!hasDatabaseUrl()) throw new Error("Databáza nie je nastavená.");

  return getPrisma().reservation.update({ where: { id }, data: { status } });
}
