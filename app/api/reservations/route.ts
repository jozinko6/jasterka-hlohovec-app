import { NextResponse } from "next/server";
import { createReservation } from "@/lib/services/reservation-service";
import { createReservationSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const parsed = createReservationSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Skontrolujte údaje rezervácie.", errors: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const reservation = await createReservation(parsed.data);
    return NextResponse.json({ ok: true, reservationId: reservation.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Rezerváciu sa nepodarilo vytvoriť." },
      { status: 400 },
    );
  }
}
