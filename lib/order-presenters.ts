import type { Prisma } from "@prisma/client";

export type KitchenOrderWithDetails = Prisma.OrderGetPayload<{
  include: {
    deliveryZone: true;
    items: { include: { options: true } };
    statusHistory: true;
  };
}>;

export type KitchenOrderDTO = {
  id: string;
  orderNumber: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  type: "PICKUP" | "DELIVERY";
  status: "NEW" | "ACCEPTED" | "PREPARING" | "READY_FOR_PICKUP" | "OUT_FOR_DELIVERY" | "COMPLETED" | "CANCELLED" | "REJECTED";
  paymentMethod: "CASH" | "CARD_ON_DELIVERY" | "ONLINE_CARD";
  subtotal: number;
  deliveryFee: number;
  total: number;
  addressStreet?: string | null;
  addressNumber?: string | null;
  addressCity?: string | null;
  addressNote?: string | null;
  customerNote?: string | null;
  createdAt: string;
  deliveryZone?: { name: string } | null;
  items: {
    id: string;
    nameSnapshot: string;
    quantity: number;
    note?: string | null;
    station: "KITCHEN" | "PIZZA" | "BAR" | "DELIVERY";
    options: { id: string; nameSnapshot: string; priceSnapshot: number }[];
  }[];
};

export function toKitchenOrderDTO(order: KitchenOrderWithDetails): KitchenOrderDTO {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    orderCode: order.orderCode,
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    type: order.type,
    status: order.status,
    paymentMethod: order.paymentMethod,
    subtotal: order.subtotal.toNumber(),
    deliveryFee: order.deliveryFee.toNumber(),
    total: order.total.toNumber(),
    addressStreet: order.addressStreet,
    addressNumber: order.addressNumber,
    addressCity: order.addressCity,
    addressNote: order.addressNote,
    customerNote: order.customerNote,
    createdAt: order.createdAt.toISOString(),
    deliveryZone: order.deliveryZone ? { name: order.deliveryZone.name } : null,
    items: order.items.map((item) => ({
      id: item.id,
      nameSnapshot: item.nameSnapshot,
      quantity: item.quantity,
      note: item.note,
      station: item.station,
      options: item.options.map((option) => ({
        id: option.id,
        nameSnapshot: option.nameSnapshot,
        priceSnapshot: option.priceSnapshot.toNumber(),
      })),
    })),
  };
}
