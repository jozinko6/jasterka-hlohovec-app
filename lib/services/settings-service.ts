import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";

const fallbackSettings: Record<string, string> = {
  restaurant_name: "Reštaurácia Jašterka Hlohovec",
  restaurant_address: "Pribinova 378/17, Hlohovec",
  ordering_enabled: "true",
  delivery_enabled: "true",
  pickup_enabled: "true",
  average_preparation_minutes: "35",
  restaurant_phone: "0944 154 114",
  pizza_phone: "0949 401 505",
  site_description: "Tradičná kuchyňa, pizza, denné menu a rozvoz v Hlohovci.",
};

export async function getSetting(key: string) {
  if (!hasDatabaseUrl()) return fallbackSettings[key] ?? null;

  const setting = await getPrisma().restaurantSetting.findUnique({ where: { key } });
  return setting?.value ?? fallbackSettings[key] ?? null;
}

export async function getBooleanSetting(key: string) {
  return (await getSetting(key)) === "true";
}

export async function getNumberSetting(key: string) {
  return Number(await getSetting(key));
}

export async function getRestaurantSettings() {
  if (!hasDatabaseUrl()) return fallbackSettings;

  const settings = await getPrisma().restaurantSetting.findMany();
  return {
    ...fallbackSettings,
    ...Object.fromEntries(settings.map((setting) => [setting.key, setting.value])),
  };
}

export async function updateRestaurantSettings(settings: Record<string, string>) {
  if (!hasDatabaseUrl()) {
    throw new Error("Databáza nie je nastavená.");
  }

  await getPrisma().$transaction(
    Object.entries(settings).map(([key, value]) =>
      getPrisma().restaurantSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      }),
    ),
  );
}

export function isOrderingEnabled() {
  return getBooleanSetting("ordering_enabled");
}

export function isDeliveryEnabled() {
  return getBooleanSetting("delivery_enabled");
}

export function isPickupEnabled() {
  return getBooleanSetting("pickup_enabled");
}
