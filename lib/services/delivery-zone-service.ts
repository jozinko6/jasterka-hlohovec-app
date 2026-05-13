import { formatPrice } from "@/lib/formatters";
import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";

export async function getActiveDeliveryZones() {
  if (!hasDatabaseUrl()) return [];

  return getPrisma().deliveryZone.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
  });
}

export async function getDeliveryZones() {
  if (!hasDatabaseUrl()) return [];

  return getPrisma().deliveryZone.findMany({
    orderBy: { name: "asc" },
  });
}

export async function getDeliveryZoneById(id: string) {
  if (!hasDatabaseUrl()) return null;

  return getPrisma().deliveryZone.findUnique({ where: { id } });
}

export async function updateDeliveryZone(input: {
  id: string;
  deliveryFee: string;
  minimumOrderAmount: string;
  estimatedMinutes: number;
  isActive: boolean;
  note?: string | null;
}) {
  if (!hasDatabaseUrl()) {
    throw new Error("Databáza nie je nastavená.");
  }

  return getPrisma().deliveryZone.update({
    where: { id: input.id },
    data: {
      deliveryFee: input.deliveryFee,
      minimumOrderAmount: input.minimumOrderAmount,
      estimatedMinutes: input.estimatedMinutes,
      isActive: input.isActive,
      note: input.note,
    },
  });
}

export async function validateDeliveryZone(zoneId: string | undefined, subtotal: number) {
  if (!zoneId) {
    throw new Error("Vyberte rozvozovú zónu.");
  }

  const zone = await getDeliveryZoneById(zoneId);

  if (!zone || !zone.isActive) {
    throw new Error("Rozvozová zóna neexistuje alebo nie je aktívna.");
  }

  const minimumOrderAmount = zone.minimumOrderAmount.toNumber();

  if (subtotal < minimumOrderAmount) {
    throw new Error(
      `Minimálna objednávka pre zónu ${zone.name} je ${formatPrice(minimumOrderAmount)}.`,
    );
  }

  return zone;
}
