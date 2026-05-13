export type Station = "KITCHEN" | "PIZZA" | "BAR" | "DELIVERY";
export type OrderType = "PICKUP" | "DELIVERY";
export type OrderStatus =
  | "NEW"
  | "ACCEPTED"
  | "PREPARING"
  | "READY_FOR_PICKUP"
  | "OUT_FOR_DELIVERY"
  | "COMPLETED"
  | "CANCELLED"
  | "REJECTED";

export type PaymentMethod = "CASH" | "CARD_ON_DELIVERY" | "ONLINE_CARD";

export type CategoryDTO = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  sortOrder: number;
  isActive: boolean;
};

export type MenuItemDTO = {
  id: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  name: string;
  slug: string;
  description?: string | null;
  weight?: string | null;
  price: number;
  allergens?: string | null;
  imageUrl?: string | null;
  station: Station;
  isAvailable: boolean;
  isHidden?: boolean;
  isFeatured: boolean;
  isPopular: boolean;
  sortOrder: number;
  options?: MenuItemOptionDTO[];
};

export type MenuItemOptionDTO = {
  id: string;
  name: string;
  price: number;
  type: "SIDE" | "SAUCE" | "EXTRA" | "REMOVE_INGREDIENT" | "VARIANT";
  isAvailable: boolean;
};

export type DailyMenuDTO = {
  id: string;
  date: string;
  soupName?: string | null;
  soupDescription?: string | null;
  soupAllergens?: string | null;
  items: {
    key: "menu1" | "menu2" | "menu3" | "pizza";
    name?: string | null;
    description?: string | null;
    price?: number | null;
    allergens?: string | null;
    soldOut: boolean;
  }[];
  isPublished: boolean;
};

export type DeliveryZoneDTO = {
  id: string;
  name: string;
  slug: string;
  deliveryFee: number;
  minimumOrderAmount: number;
  estimatedMinutes: number;
  isActive: boolean;
  note?: string | null;
};

export type OrderItemDTO = {
  id: string;
  nameSnapshot: string;
  priceSnapshot: number;
  quantity: number;
  note?: string | null;
  station: Station;
  options: { nameSnapshot: string; priceSnapshot: number }[];
};

export type OrderDTO = {
  id: string;
  orderNumber: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string | null;
  type: OrderType;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  subtotal: number;
  deliveryFee: number;
  total: number;
  addressStreet?: string | null;
  addressNumber?: string | null;
  addressCity?: string | null;
  addressNote?: string | null;
  customerNote?: string | null;
  acceptedPreparationMinutes?: number | null;
  createdAt: string;
  items: OrderItemDTO[];
};

export type ReservationDTO = {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  date: string;
  time: string;
  guests: number;
  spaceType: string;
  occasion: string;
  note?: string | null;
  status: string;
  createdAt: string;
};
