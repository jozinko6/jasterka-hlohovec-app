import type { KitchenStation } from "@prisma/client";
import { formatPrice, translateKitchenStation, translateOrderType, translatePaymentMethod } from "@/lib/formatters";
import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";

async function getPrintableOrder(orderId: string) {
  if (!hasDatabaseUrl()) {
    throw new Error("Databáza nie je nastavená.");
  }

  const order = await getPrisma().order.findUnique({
    where: { id: orderId },
    include: { items: { include: { options: true } } },
  });

  if (!order) throw new Error("Objednávka nebola nájdená.");
  return order;
}

function renderTicket(order: Awaited<ReturnType<typeof getPrintableOrder>>, station?: KitchenStation) {
  const items = station ? order.items.filter((item) => item.station === station) : order.items;

  return [
    "Reštaurácia Jašterka Hlohovec",
    station ? `Lístok: ${translateKitchenStation(station)}` : "Lístok: Celá objednávka",
    `Objednávka: ${order.orderNumber}`,
    `Kód: ${order.orderCode}`,
    `Typ: ${translateOrderType(order.type)}`,
    `Zákazník: ${order.customerName}`,
    `Telefón: ${order.customerPhone}`,
    order.type === "DELIVERY"
      ? `Adresa: ${order.addressStreet ?? ""} ${order.addressNumber ?? ""}, ${order.addressCity ?? ""}`
      : null,
    `Platba: ${translatePaymentMethod(order.paymentMethod)}`,
    "",
    "Položky:",
    ...items.flatMap((item) => [
      `${item.quantity}x ${item.nameSnapshot}${item.note ? ` (${item.note})` : ""}`,
      ...item.options.map((option) => `  + ${option.nameSnapshot}`),
    ]),
    "",
    order.customerNote ? `Poznámka: ${order.customerNote}` : null,
    `Medzisúčet: ${formatPrice(order.subtotal)}`,
    `Doprava: ${formatPrice(order.deliveryFee)}`,
    `Spolu: ${formatPrice(order.total)}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export const PrinterService = {
  async printOrder(orderId: string) {
    return renderTicket(await getPrintableOrder(orderId));
  },
  async printKitchenTicket(orderId: string) {
    return renderTicket(await getPrintableOrder(orderId), "KITCHEN");
  },
  async printPizzaTicket(orderId: string) {
    return renderTicket(await getPrintableOrder(orderId), "PIZZA");
  },
  async printDeliveryTicket(orderId: string) {
    return renderTicket(await getPrintableOrder(orderId), "DELIVERY");
  },
};
