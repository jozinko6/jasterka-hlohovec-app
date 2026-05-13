import { NextResponse } from "next/server";
import { createOrder, getKitchenOrders } from "@/lib/services/order-service";
import { toKitchenOrderDTO } from "@/lib/order-presenters";
import { createOrderSchema } from "@/lib/validations";

export async function GET() {
  const orders = await getKitchenOrders();
  return NextResponse.json({ orders: orders.map(toKitchenOrderDTO) });
}

export async function POST(request: Request) {
  const parsed = createOrderSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Skontrolujte údaje objednávky.", errors: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const order = await createOrder(parsed.data);

    return NextResponse.json(
      {
        orderCode: order.orderCode,
        orderNumber: order.orderNumber,
        redirectUrl: `/objednavka/${order.orderCode}`,
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Objednávku sa nepodarilo vytvoriť." },
      { status: 400 },
    );
  }
}
