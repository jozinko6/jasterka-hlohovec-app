import { KitchenBoard } from "@/components/kitchen/KitchenBoard";
import { toKitchenOrderDTO } from "@/lib/order-presenters";
import { getKitchenOrders } from "@/lib/services/order-service";

export const dynamic = "force-dynamic";

export default async function KitchenPage() {
  const orders = await getKitchenOrders();

  return (
    <main className="mx-auto max-w-[1600px] px-4 py-8">
      <KitchenBoard initialOrders={orders.map(toKitchenOrderDTO)} />
    </main>
  );
}
