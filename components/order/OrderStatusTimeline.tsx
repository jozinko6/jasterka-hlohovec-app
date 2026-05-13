import { CheckCircle2, Circle } from "lucide-react";
import { orderStatusLabel } from "@/lib/formatters";
import type { OrderStatus, OrderType } from "@/lib/types";

const pickupSteps: { status: OrderStatus; label: string }[] = [
  { status: "NEW", label: "Objednávka prijatá systémom" },
  { status: "ACCEPTED", label: "Potvrdená reštauráciou" },
  { status: "PREPARING", label: "Pripravuje sa" },
  { status: "READY_FOR_PICKUP", label: "Pripravená na odber" },
  { status: "COMPLETED", label: "Dokončená" },
];

const deliverySteps: { status: OrderStatus; label: string }[] = [
  { status: "NEW", label: "Objednávka prijatá systémom" },
  { status: "ACCEPTED", label: "Potvrdená reštauráciou" },
  { status: "PREPARING", label: "Pripravuje sa" },
  { status: "OUT_FOR_DELIVERY", label: "Na ceste" },
  { status: "COMPLETED", label: "Dokončená" },
];

type OrderStatusTimelineProps = {
  status: OrderStatus;
  type: OrderType;
  rejectionReason?: string | null;
};

export function OrderStatusTimeline({ status, type, rejectionReason }: OrderStatusTimelineProps) {
  const visibleSteps = type === "PICKUP" ? pickupSteps : deliverySteps;
  const activeIndex = visibleSteps.findIndex((step) => step.status === status);

  if (status === "CANCELLED" || status === "REJECTED") {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
        <p className="font-semibold">Objednávka bola {orderStatusLabel(status).toLowerCase()}.</p>
        {rejectionReason ? <p className="mt-2 text-sm">Dôvod: {rejectionReason}</p> : null}
      </div>
    );
  }

  return (
    <ol className="grid gap-3 sm:grid-cols-5">
      {visibleSteps.map((step, index) => {
        const done = activeIndex >= 0 && index <= activeIndex;

        return (
          <li key={step.status} className="rounded-2xl border bg-white p-4 text-sm shadow-sm">
            <div className="flex items-center gap-2">
              {done ? (
                <CheckCircle2 className="size-5 text-olive-700" />
              ) : (
                <Circle className="size-5 text-muted-foreground" />
              )}
              <span className={done ? "font-semibold text-olive-950" : "text-muted-foreground"}>
                {step.label}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
