import { addDays, startOfDay } from "date-fns";
import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";

export type UpsertDailyMenuInput = {
  date: Date;
  soupName?: string | null;
  soupDescription?: string | null;
  soupAllergens?: string[];
  menu1Name?: string | null;
  menu1Description?: string | null;
  menu1Price?: string | null;
  menu1Allergens?: string[];
  menu1IsSoldOut?: boolean;
  menu2Name?: string | null;
  menu2Description?: string | null;
  menu2Price?: string | null;
  menu2Allergens?: string[];
  menu2IsSoldOut?: boolean;
  menu3Name?: string | null;
  menu3Description?: string | null;
  menu3Price?: string | null;
  menu3Allergens?: string[];
  menu3IsSoldOut?: boolean;
  isPublished?: boolean;
};

export async function getTodayDailyMenu() {
  return getDailyMenuByDate(new Date());
}

export async function getDailyMenuByDate(date: Date) {
  if (!hasDatabaseUrl()) return null;
  const day = startOfDay(date);
  return getPrisma().dailyMenu.findUnique({ where: { date: day } });
}

export async function getPublishedDailyMenusForWeek(date = new Date()) {
  if (!hasDatabaseUrl()) return [];
  const start = startOfDay(date);
  const end = addDays(start, 7);
  return getPrisma().dailyMenu.findMany({
    where: { isPublished: true, date: { gte: start, lt: end } },
    orderBy: { date: "asc" },
  });
}

export async function upsertDailyMenu(input: UpsertDailyMenuInput) {
  if (!hasDatabaseUrl()) {
    throw new Error("Databaza nie je nastavena.");
  }

  const { date: inputDate, ...data } = input;
  const date = startOfDay(inputDate);

  return getPrisma().dailyMenu.upsert({
    where: { date },
    update: data,
    create: {
      date,
      ...data,
      soupAllergens: data.soupAllergens ?? [],
      menu1Allergens: data.menu1Allergens ?? [],
      menu2Allergens: data.menu2Allergens ?? [],
      menu3Allergens: data.menu3Allergens ?? [],
      isPublished: data.isPublished ?? false,
    },
  });
}
