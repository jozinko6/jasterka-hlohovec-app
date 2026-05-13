"use server";

import { revalidatePath } from "next/cache";
import { createOrderSchema, createReservationSchema } from "@/lib/validations";
import { createOrder } from "@/lib/services/order-service";
import { createReservation } from "@/lib/services/reservation-service";

export async function createOrderAction(input: unknown) {
  const parsed = createOrderSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: "Skontrolujte údaje objednávky.", errors: parsed.error.flatten() };
  }

  try {
    const order = await createOrder(parsed.data);
    revalidatePath("/admin/objednavky");
    revalidatePath("/kuchyna");
    return { ok: true, orderCode: order.orderCode };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Objednávku sa nepodarilo vytvoriť.",
    };
  }
}

export async function createReservationAction(input: unknown) {
  const parsed = createReservationSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: "Skontrolujte údaje rezervácie.", errors: parsed.error.flatten() };
  }

  try {
    await createReservation(parsed.data);
    revalidatePath("/admin/rezervacie");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Rezerváciu sa nepodarilo vytvoriť.",
    };
  }
}
