import { format } from "date-fns";
import { sk } from "date-fns/locale";
import {
  ORDER_STATUS_LABELS,
  ORDER_TYPE_LABELS,
  PAYMENT_METHOD_LABELS,
  STATION_LABELS,
} from "@/lib/constants";

export function formatPrice(value: number | string | { toNumber: () => number }) {
  const numeric = typeof value === "object" ? value.toNumber() : Number(value);
  return new Intl.NumberFormat("sk-SK", {
    style: "currency",
    currency: "EUR",
  }).format(numeric);
}

export function formatDate(value: string | Date) {
  return format(new Date(value), "d. MMMM yyyy", { locale: sk });
}

export function formatTime(value: string | Date) {
  return format(new Date(value), "HH:mm", { locale: sk });
}

export function formatPhone(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function translateOrderStatus(status: string) {
  return ORDER_STATUS_LABELS[status as keyof typeof ORDER_STATUS_LABELS] ?? status;
}

export function translatePaymentMethod(method: string) {
  return PAYMENT_METHOD_LABELS[method as keyof typeof PAYMENT_METHOD_LABELS] ?? method;
}

export function translateOrderType(type: string) {
  return ORDER_TYPE_LABELS[type as keyof typeof ORDER_TYPE_LABELS] ?? type;
}

export function translateKitchenStation(station: string) {
  return STATION_LABELS[station as keyof typeof STATION_LABELS] ?? station;
}

export const orderStatusLabel = translateOrderStatus;
export const paymentLabel = translatePaymentMethod;
export const stationLabel = translateKitchenStation;

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
