import { z } from "zod";

const phoneRegex = /^(\+421|0)\s?\d{3}\s?\d{3}\s?\d{3}$/;

export const createOrderItemOptionSchema = z.object({
  menuItemOptionId: z.string().optional(),
  nameSnapshot: z.string().optional(),
  priceSnapshot: z.number().nonnegative().optional(),
});

export const createOrderItemSchema = z.object({
  menuItemId: z.string().min(1, "Chýba položka menu."),
  quantity: z.coerce
    .number()
    .int()
    .min(1, "Množstvo musí byť aspoň 1.")
    .max(20, "Maximálne množstvo je 20."),
  note: z.string().max(500).optional(),
  options: z.array(createOrderItemOptionSchema).optional().default([]),
});

export const createOrderSchema = z
  .object({
    customerName: z.string().min(2, "Zadajte meno."),
    customerPhone: z.string().regex(phoneRegex, "Zadajte platné slovenské telefónne číslo."),
    customerEmail: z.string().email("Zadajte platný e-mail.").optional().or(z.literal("")),
    type: z.enum(["PICKUP", "DELIVERY"]),
    paymentMethod: z.enum(["CASH", "CARD_ON_DELIVERY", "ONLINE_CARD"]),
    deliveryZoneId: z.string().optional(),
    addressStreet: z.string().optional(),
    addressNumber: z.string().optional(),
    addressCity: z.string().optional(),
    addressNote: z.string().max(500).optional(),
    customerNote: z.string().max(700).optional(),
    requestedTime: z.coerce.date().optional(),
    items: z.array(createOrderItemSchema).min(1, "Objednávka musí obsahovať aspoň jednu položku."),
  })
  .superRefine((data, ctx) => {
    if (data.type === "DELIVERY") {
      for (const field of ["deliveryZoneId", "addressStreet", "addressNumber", "addressCity"] as const) {
        if (!data[field]) {
          ctx.addIssue({ code: "custom", path: [field], message: "Povinné pre rozvoz." });
        }
      }
    }
  });

export const createReservationSchema = z.object({
  name: z.string().min(2, "Zadajte meno."),
  phone: z.string().regex(phoneRegex, "Zadajte platné telefónne číslo."),
  email: z.string().email("Zadajte platný e-mail.").optional().or(z.literal("")),
  date: z.coerce.date(),
  time: z.string().min(1, "Zadajte čas."),
  guests: z.coerce.number().int().min(1).max(150),
  spaceType: z.enum(["RESTAURANT", "CAFE", "SALON", "HALL", "TERRACE"]),
  occasion: z.enum(["REGULAR", "CELEBRATION", "COMPANY_EVENT", "CHRISTENING", "BIRTHDAY", "OTHER"]),
  note: z.string().max(700).optional(),
});

export const createMenuItemSchema = z.object({
  categoryId: z.string().min(1),
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().optional(),
  weight: z.string().optional(),
  price: z.coerce.number().positive(),
  allergens: z.array(z.string()).default([]),
  station: z.enum(["KITCHEN", "PIZZA", "BAR", "DELIVERY"]),
  isAvailable: z.coerce.boolean().default(true),
  isFeatured: z.coerce.boolean().default(false),
  isPopular: z.coerce.boolean().default(false),
});

export const createDailyMenuSchema = z.object({
  date: z.coerce.date(),
  soupName: z.string().optional(),
  soupDescription: z.string().optional(),
  soupAllergens: z.array(z.string()).default([]),
  menu1Name: z.string().optional(),
  menu1Description: z.string().optional(),
  menu1Price: z.coerce.number().positive().optional(),
  menu1Allergens: z.array(z.string()).default([]),
  menu2Name: z.string().optional(),
  menu2Description: z.string().optional(),
  menu2Price: z.coerce.number().positive().optional(),
  menu2Allergens: z.array(z.string()).default([]),
  menu3Name: z.string().optional(),
  menu3Description: z.string().optional(),
  menu3Price: z.coerce.number().positive().optional(),
  menu3Allergens: z.array(z.string()).default([]),
  isPublished: z.coerce.boolean().default(false),
});

export const createDeliveryZoneSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  deliveryFee: z.coerce.number().nonnegative(),
  minimumOrderAmount: z.coerce.number().nonnegative(),
  estimatedMinutes: z.coerce.number().int().positive(),
  isActive: z.coerce.boolean().default(true),
  note: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Zadajte e-mail."),
  password: z.string().min(8, "Heslo musí mať aspoň 8 znakov."),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type CreateReservationInput = z.infer<typeof createReservationSchema>;
