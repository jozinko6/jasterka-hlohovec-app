"use server";

import type { OrderStatus, ReservationStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { upsertDailyMenu } from "@/lib/services/daily-menu-service";
import { updateDeliveryZone } from "@/lib/services/delivery-zone-service";
import { updateMenuItemAvailability } from "@/lib/services/menu-service";
import { acceptOrder, rejectOrder, updateOrderStatus } from "@/lib/services/order-service";
import { updateReservationStatus } from "@/lib/services/reservation-service";
import { updateRestaurantSettings } from "@/lib/services/settings-service";

function textValue(value: FormDataEntryValue | null) {
  const text = String(value ?? "").trim();
  return text.length > 0 ? text : null;
}

function priceValue(value: FormDataEntryValue | null) {
  const text = String(value ?? "").replace(",", ".").trim();
  return text.length > 0 ? text : null;
}

function allergensValue(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function updateOrderStatusAction(formData: FormData) {
  const orderId = String(formData.get("orderId"));
  const status = String(formData.get("status")) as OrderStatus;
  const note = String(formData.get("note") || "");

  try {
    const order = await updateOrderStatus(orderId, status, note || undefined);
    revalidatePath("/admin/objednavky");
    revalidatePath("/kuchyna");
    revalidatePath("/rozvoz");
    revalidatePath(`/objednavka/${order.orderCode}`);
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Stav objednávky sa nepodarilo zmeniť.",
    };
  }
}

export async function acceptOrderAction(formData: FormData) {
  const orderId = String(formData.get("orderId"));
  const preparationMinutes = Number(formData.get("preparationMinutes") || 35);

  try {
    const order = await acceptOrder(orderId, preparationMinutes);
    revalidatePath("/kuchyna");
    revalidatePath("/admin/objednavky");
    revalidatePath(`/objednavka/${order.orderCode}`);
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Objednávku sa nepodarilo prijať.",
    };
  }
}

export async function rejectOrderAction(formData: FormData) {
  const orderId = String(formData.get("orderId"));
  const reason = String(formData.get("reason") || "Objednávka bola odmietnutá.");

  try {
    const order = await rejectOrder(orderId, reason);
    revalidatePath("/kuchyna");
    revalidatePath("/admin/objednavky");
    revalidatePath(`/objednavka/${order.orderCode}`);
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Objednávku sa nepodarilo odmietnuť.",
    };
  }
}

export async function updateDailyMenuAction(formData: FormData) {
  const dateValue = String(formData.get("date") || "");

  await upsertDailyMenu({
    date: dateValue ? new Date(dateValue) : new Date(),
    soupName: textValue(formData.get("soupName")),
    soupDescription: textValue(formData.get("soupDescription")),
    soupAllergens: allergensValue(formData.get("soupAllergens")),
    menu1Name: textValue(formData.get("menu1Name")),
    menu1Description: textValue(formData.get("menu1Description")),
    menu1Price: priceValue(formData.get("menu1Price")),
    menu1Allergens: allergensValue(formData.get("menu1Allergens")),
    menu1IsSoldOut: formData.get("menu1IsSoldOut") === "on",
    menu2Name: textValue(formData.get("menu2Name")),
    menu2Description: textValue(formData.get("menu2Description")),
    menu2Price: priceValue(formData.get("menu2Price")),
    menu2Allergens: allergensValue(formData.get("menu2Allergens")),
    menu2IsSoldOut: formData.get("menu2IsSoldOut") === "on",
    menu3Name: textValue(formData.get("menu3Name")),
    menu3Description: textValue(formData.get("menu3Description")),
    menu3Price: priceValue(formData.get("menu3Price")),
    menu3Allergens: allergensValue(formData.get("menu3Allergens")),
    menu3IsSoldOut: formData.get("menu3IsSoldOut") === "on",
    isPublished: formData.get("isPublished") === "on",
  });

  revalidatePath("/admin/denne-menu");
  revalidatePath("/denne-menu");
  revalidatePath("/");
}

export async function updateDeliveryZoneAction(formData: FormData) {
  const id = String(formData.get("id"));
  const estimatedMinutes = Number(formData.get("estimatedMinutes") || 35);

  await updateDeliveryZone({
    id,
    deliveryFee: priceValue(formData.get("deliveryFee")) ?? "0",
    minimumOrderAmount: priceValue(formData.get("minimumOrderAmount")) ?? "0",
    estimatedMinutes: Number.isFinite(estimatedMinutes) && estimatedMinutes > 0 ? estimatedMinutes : 35,
    isActive: formData.get("isActive") === "on",
    note: textValue(formData.get("note")),
  });

  revalidatePath("/admin/rozvozove-zony");
  revalidatePath("/objednat");
}

export async function updateRestaurantSettingsAction(formData: FormData) {
  const averagePreparationMinutes = Number(formData.get("average_preparation_minutes") || 35);

  await updateRestaurantSettings({
    restaurant_name: textValue(formData.get("restaurant_name")) ?? "Reštaurácia Jašterka Hlohovec",
    restaurant_address: textValue(formData.get("restaurant_address")) ?? "Pribinova 378/17, Hlohovec",
    restaurant_phone: textValue(formData.get("restaurant_phone")) ?? "",
    pizza_phone: textValue(formData.get("pizza_phone")) ?? "",
    site_description: textValue(formData.get("site_description")) ?? "",
    ordering_enabled: formData.get("ordering_enabled") === "on" ? "true" : "false",
    delivery_enabled: formData.get("delivery_enabled") === "on" ? "true" : "false",
    pickup_enabled: formData.get("pickup_enabled") === "on" ? "true" : "false",
    average_preparation_minutes:
      Number.isFinite(averagePreparationMinutes) && averagePreparationMinutes > 0
        ? String(averagePreparationMinutes)
        : "35",
  });

  revalidatePath("/admin/nastavenia");
  revalidatePath("/");
  revalidatePath("/kontakt");
  revalidatePath("/objednat");
}

export async function updateReservationStatusAction(formData: FormData) {
  const id = String(formData.get("id"));
  const status = String(formData.get("status")) as ReservationStatus;

  await updateReservationStatus(id, status);
  revalidatePath("/admin/rezervacie");
}

export async function updateMenuItemAvailabilityAction(formData: FormData) {
  const id = String(formData.get("id"));
  const isAvailable = String(formData.get("isAvailable")) === "true";

  await updateMenuItemAvailability(id, isAvailable);
  revalidatePath("/admin/jedla");
  revalidatePath("/menu");
  revalidatePath("/pizza");
}
