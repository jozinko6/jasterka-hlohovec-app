import type { Order } from "@prisma/client";
import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";

type MinimalOrder = Pick<
  Order,
  "id" | "orderCode" | "orderNumber" | "customerPhone" | "customerEmail" | "acceptedPreparationMinutes"
>;

async function writeNotification(order: MinimalOrder, subject: string, message: string) {
  const recipient = order.customerPhone || order.customerEmail || "system";

  console.log(`[NotificationService] ${subject}`, {
    orderCode: order.orderCode,
    recipient,
  });

  if (!hasDatabaseUrl()) return;

  await getPrisma().notificationLog.create({
    data: {
      type: "INTERNAL",
      recipient,
      subject,
      message,
      status: "SENT",
      orderId: order.id,
    },
  });
}

export const NotificationService = {
  sendOrderCreatedNotification(order: MinimalOrder) {
    return writeNotification(
      order,
      "Nová objednávka",
      "Vaša objednávka bola prijatá systémom.",
    );
  },
  sendOrderAcceptedNotification(order: MinimalOrder) {
    const preparationMinutes = order.acceptedPreparationMinutes ?? 35;

    return writeNotification(
      order,
      "Objednávka prijatá",
      `Reštaurácia prijala vašu objednávku. Predpokladaný čas prípravy je ${preparationMinutes} minút.`,
    );
  },
  sendOrderRejectedNotification(order: MinimalOrder) {
    return writeNotification(
      order,
      "Objednávka odmietnutá",
      "Objednávka bola odmietnutá. Dôvod nájdete v stave objednávky.",
    );
  },
  sendOrderReadyNotification(order: MinimalOrder) {
    return writeNotification(
      order,
      "Objednávka pripravená",
      "Objednávka je pripravená na odber.",
    );
  },
  sendOrderOutForDeliveryNotification(order: MinimalOrder) {
    return writeNotification(order, "Objednávka na ceste", "Objednávka je na ceste.");
  },
  sendOrderCompletedNotification(order: MinimalOrder) {
    return writeNotification(order, "Objednávka dokončená", "Objednávka bola dokončená.");
  },
};
