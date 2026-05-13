import type { OrderStatus } from "@prisma/client";
import { addDays, startOfDay } from "date-fns";
import { NotificationService } from "@/lib/notifications";
import { createOrderCode, createOrderNumber as formatOrderNumber } from "@/lib/order-number";
import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";
import { validateDeliveryZone } from "@/lib/services/delivery-zone-service";
import {
  isDeliveryEnabled,
  isOrderingEnabled,
  isPickupEnabled,
} from "@/lib/services/settings-service";
import type { CreateOrderInput } from "@/lib/validations";

const allowedStatusTransitions: Record<OrderStatus, OrderStatus[]> = {
  NEW: ["ACCEPTED", "REJECTED", "CANCELLED"],
  ACCEPTED: ["PREPARING", "REJECTED", "CANCELLED"],
  PREPARING: ["READY_FOR_PICKUP", "OUT_FOR_DELIVERY"],
  READY_FOR_PICKUP: ["COMPLETED"],
  OUT_FOR_DELIVERY: ["COMPLETED"],
  COMPLETED: [],
  CANCELLED: [],
  REJECTED: [],
};

export async function generateOrderNumber() {
  if (!hasDatabaseUrl()) return formatOrderNumber(1);

  const today = startOfDay(new Date());
  const tomorrow = addDays(today, 1);
  const sequence = await getPrisma().order.count({
    where: { createdAt: { gte: today, lt: tomorrow } },
  });

  return formatOrderNumber(sequence + 1);
}

export function generateOrderCode() {
  return createOrderCode();
}

export async function calculateOrderTotals(
  items: CreateOrderInput["items"],
  deliveryZoneId: string | undefined,
  type: CreateOrderInput["type"],
) {
  if (!hasDatabaseUrl()) {
    throw new Error("Databáza nie je nastavená.");
  }

  const prisma = getPrisma();
  let subtotal = 0;

  for (const inputItem of items) {
    const menuItem = await prisma.menuItem.findUnique({
      where: { id: inputItem.menuItemId },
      include: { options: true },
    });

    if (!menuItem) {
      throw new Error("Položka v objednávke nebola nájdená.");
    }

    if (!menuItem.isAvailable) {
      throw new Error(`Položka ${menuItem.name} nie je dostupná.`);
    }

    const optionTotal = inputItem.options.reduce((sum, optionInput) => {
      if (!optionInput.menuItemOptionId) {
        return sum + Number(optionInput.priceSnapshot ?? 0);
      }

      const option = menuItem.options.find((candidate) => candidate.id === optionInput.menuItemOptionId);

      if (!option || !option.isAvailable) {
        throw new Error("Vybraná možnosť položky nie je dostupná.");
      }

      return sum + option.price.toNumber();
    }, 0);

    subtotal += (menuItem.price.toNumber() + optionTotal) * inputItem.quantity;
  }

  let deliveryFee = 0;

  if (type === "DELIVERY") {
    const zone = await validateDeliveryZone(deliveryZoneId, subtotal);
    deliveryFee = zone.deliveryFee.toNumber();
  }

  return { subtotal, deliveryFee, total: subtotal + deliveryFee };
}

export async function createOrder(input: CreateOrderInput) {
  if (!hasDatabaseUrl()) {
    throw new Error("Databáza nie je nastavená.");
  }

  if (!(await isOrderingEnabled())) {
    throw new Error("Online objednávanie je aktuálne vypnuté.");
  }

  if (input.type === "DELIVERY" && !(await isDeliveryEnabled())) {
    throw new Error("Rozvoz je aktuálne vypnutý.");
  }

  if (input.type === "PICKUP" && !(await isPickupEnabled())) {
    throw new Error("Osobný odber je aktuálne vypnutý.");
  }

  const prisma = getPrisma();
  const totals = await calculateOrderTotals(input.items, input.deliveryZoneId, input.type);
  const orderNumber = await generateOrderNumber();
  const orderCode = generateOrderCode();

  const order = await prisma.order.create({
    data: {
      orderNumber,
      orderCode,
      customerName: input.customerName,
      customerPhone: input.customerPhone,
      customerEmail: input.customerEmail || undefined,
      type: input.type,
      paymentMethod: input.paymentMethod,
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      deliveryZoneId: input.type === "DELIVERY" ? input.deliveryZoneId : undefined,
      addressStreet: input.type === "DELIVERY" ? input.addressStreet : undefined,
      addressNumber: input.type === "DELIVERY" ? input.addressNumber : undefined,
      addressCity: input.type === "DELIVERY" ? input.addressCity : undefined,
      addressNote: input.type === "DELIVERY" ? input.addressNote : undefined,
      customerNote: input.customerNote,
      requestedTime: input.requestedTime,
      statusHistory: { create: { status: "NEW", note: "Objednávka vytvorená zákazníkom." } },
      items: {
        create: await Promise.all(
          input.items.map(async (inputItem) => {
            const menuItem = await prisma.menuItem.findUniqueOrThrow({
              where: { id: inputItem.menuItemId },
              include: { options: true },
            });

            return {
              menuItemId: menuItem.id,
              nameSnapshot: menuItem.name,
              priceSnapshot: menuItem.price,
              quantity: inputItem.quantity,
              note: inputItem.note,
              station: menuItem.station,
              options: {
                create: inputItem.options.map((optionInput) => {
                  const option = optionInput.menuItemOptionId
                    ? menuItem.options.find((candidate) => candidate.id === optionInput.menuItemOptionId)
                    : null;

                  return {
                    nameSnapshot: option?.name ?? optionInput.nameSnapshot ?? "Doplnok",
                    priceSnapshot: option?.price ?? optionInput.priceSnapshot ?? 0,
                  };
                }),
              },
            };
          }),
        ),
      },
    },
  });

  await NotificationService.sendOrderCreatedNotification(order);
  return order;
}

export async function getOrderByCode(orderCode: string) {
  if (!hasDatabaseUrl()) return null;

  return getPrisma().order.findUnique({
    where: { orderCode },
    include: {
      deliveryZone: true,
      items: { include: { options: true } },
      statusHistory: { orderBy: { createdAt: "asc" } },
    },
  });
}

export async function getKitchenOrders() {
  if (!hasDatabaseUrl()) return [];

  return getPrisma().order.findMany({
    where: { status: { in: ["NEW", "ACCEPTED", "PREPARING"] } },
    include: {
      deliveryZone: true,
      items: { include: { options: true } },
      statusHistory: { orderBy: { createdAt: "asc" } },
    },
    orderBy: { createdAt: "asc" },
  });
}

export async function getDeliveryOrders() {
  if (!hasDatabaseUrl()) return [];

  return getPrisma().order.findMany({
    where: {
      type: "DELIVERY",
      status: { in: ["READY_FOR_PICKUP", "OUT_FOR_DELIVERY"] },
    },
    include: {
      deliveryZone: true,
      items: { include: { options: true } },
      statusHistory: { orderBy: { createdAt: "asc" } },
    },
    orderBy: { createdAt: "asc" },
  });
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
  note?: string,
  userId?: string,
) {
  if (!hasDatabaseUrl()) {
    throw new Error("Databáza nie je nastavená.");
  }

  const prisma = getPrisma();
  const currentOrder = await prisma.order.findUnique({ where: { id: orderId } });

  if (!currentOrder) {
    throw new Error("Objednávka nebola nájdená.");
  }

  if (!allowedStatusTransitions[currentOrder.status].includes(status)) {
    throw new Error(`Neplatný prechod stavu objednávky z ${currentOrder.status} na ${status}.`);
  }

  const order = await prisma.order.update({
    where: { id: orderId },
    data: {
      status,
      completedAt: status === "COMPLETED" ? new Date() : undefined,
      statusHistory: { create: { status, note, createdById: userId } },
    },
  });

  if (status === "READY_FOR_PICKUP") {
    await NotificationService.sendOrderReadyNotification(order);
  }

  if (status === "OUT_FOR_DELIVERY") {
    await NotificationService.sendOrderOutForDeliveryNotification(order);
  }

  if (status === "COMPLETED") {
    await NotificationService.sendOrderCompletedNotification(order);
  }

  return order;
}

export async function acceptOrder(orderId: string, preparationMinutes: number, userId?: string) {
  if (!hasDatabaseUrl()) {
    throw new Error("Databáza nie je nastavená.");
  }

  const prisma = getPrisma();
  const currentOrder = await prisma.order.findUnique({ where: { id: orderId } });

  if (!currentOrder) {
    throw new Error("Objednávka nebola nájdená.");
  }

  if (!allowedStatusTransitions[currentOrder.status].includes("ACCEPTED")) {
    throw new Error("Objednávku nie je možné prijať z aktuálneho stavu.");
  }

  const order = await prisma.order.update({
    where: { id: orderId },
    data: {
      status: "ACCEPTED",
      acceptedPreparationMinutes: preparationMinutes,
      acceptedAt: new Date(),
      statusHistory: {
        create: {
          status: "ACCEPTED",
          note: `Prijaté na ${preparationMinutes} min.`,
          createdById: userId,
        },
      },
    },
  });

  await NotificationService.sendOrderAcceptedNotification(order);
  return order;
}

export async function rejectOrder(orderId: string, reason: string, userId?: string) {
  const order = await updateOrderStatus(orderId, "REJECTED", reason, userId);
  await NotificationService.sendOrderRejectedNotification(order);
  return order;
}
