export type PaymentProvider = "CASH" | "CARD_ON_DELIVERY" | "ONLINE_CARD";

export const PaymentService = {
  async createPayment(method: PaymentProvider) {
    if (method === "ONLINE_CARD") {
      return { ok: false, message: "Online platba je pripravená v architektúre, ale ešte nie je napojená." };
    }
    return { ok: true, message: "Platba bude vybavená pri prevzatí." };
  },
};
