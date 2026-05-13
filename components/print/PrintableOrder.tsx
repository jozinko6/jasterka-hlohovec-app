import { formatPrice, formatTime, translateOrderType, translatePaymentMethod } from "@/lib/formatters";
import type { KitchenOrderDTO } from "@/lib/order-presenters";

type PrintableOrderProps = {
  order: KitchenOrderDTO;
  station?: "KITCHEN" | "PIZZA" | "BAR" | "DELIVERY";
  title?: string;
};

export function PrintableOrder({ order, station, title = "Objednávka" }: PrintableOrderProps) {
  const items = station ? order.items.filter((item) => item.station === station) : order.items;

  return (
    <div className="print-ticket hidden print:block">
      <div className="border-b pb-2 text-center">
        <h1 className="text-lg font-bold">Reštaurácia Jašterka Hlohovec</h1>
        <p className="text-sm">{title}</p>
      </div>
      <div className="mt-3 space-y-1 text-sm">
        <p>Číslo: {order.orderNumber}</p>
        <p>Kód: {order.orderCode}</p>
        <p>Čas: {formatTime(order.createdAt)}</p>
        <p>Typ: {translateOrderType(order.type)}</p>
        <p>Zákazník: {order.customerName}</p>
        <p>Telefón: {order.customerPhone}</p>
        {order.type === "DELIVERY" ? (
          <p>
            Adresa: {order.addressStreet} {order.addressNumber}, {order.addressCity}
          </p>
        ) : null}
        <p>Platba: {translatePaymentMethod(order.paymentMethod)}</p>
      </div>
      <div className="mt-3 border-y py-2">
        <h2 className="font-bold">Položky</h2>
        {items.length ? (
          <ul className="mt-2 space-y-2 text-sm">
            {items.map((item) => (
              <li key={item.id}>
                <p className="font-semibold">
                  {item.quantity}× {item.nameSnapshot}
                </p>
                {item.options.length ? (
                  <ul className="ml-4">
                    {item.options.map((option) => (
                      <li key={option.id}>+ {option.nameSnapshot}</li>
                    ))}
                  </ul>
                ) : null}
                {item.note ? <p>Poznámka: {item.note}</p> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm">Žiadne položky pre tento lístok.</p>
        )}
      </div>
      {order.customerNote ? <p className="mt-3 text-sm">Poznámka: {order.customerNote}</p> : null}
      <div className="mt-3 space-y-1 text-sm">
        <p>Medzisúčet: {formatPrice(order.subtotal)}</p>
        <p>Doprava: {formatPrice(order.deliveryFee)}</p>
        <p className="font-bold">Spolu: {formatPrice(order.total)}</p>
      </div>
    </div>
  );
}
