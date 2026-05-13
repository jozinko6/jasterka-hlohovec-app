import { formatPrice } from "@/lib/formatters";
import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const counts = hasDatabaseUrl()
    ? {
        orders: await getPrisma().order.count(),
        todayOrders: await getPrisma().order.count({
          where: { createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } },
        }),
        menuItems: await getPrisma().menuItem.count(),
        reservations: await getPrisma().reservation.count({ where: { status: "NEW" } }),
        deliveryOrders: await getPrisma().order.count({ where: { type: "DELIVERY" } }),
        pickupOrders: await getPrisma().order.count({ where: { type: "PICKUP" } }),
        soldOutItems: await getPrisma().menuItem.count({ where: { isAvailable: false } }),
      }
    : {
        orders: 0,
        todayOrders: 0,
        menuItems: 0,
        reservations: 0,
        deliveryOrders: 0,
        pickupOrders: 0,
        soldOutItems: 0,
      };

  const todayRevenue = hasDatabaseUrl()
    ? await getPrisma().order.aggregate({
        where: {
          createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) },
          status: { notIn: ["CANCELLED", "REJECTED"] },
        },
        _sum: { total: true },
      })
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-olive-950">Admin dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Základný prehľad prevádzky, objednávok, menu a rezervácií.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric label="Objednávky dnes" value={counts.todayOrders} />
        <Metric label="Tržby dnes" value={formatPrice(todayRevenue?._sum.total ?? 0)} />
        <Metric label="Všetky objednávky" value={counts.orders} />
        <Metric label="Jedlá v menu" value={counts.menuItems} />
        <Metric label="Rozvozy" value={counts.deliveryOrders} />
        <Metric label="Osobné odbery" value={counts.pickupOrders} />
        <Metric label="Nové rezervácie" value={counts.reservations} />
        <Metric label="Vypredané položky" value={counts.soldOutItems} />
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-olive-950">{value}</p>
    </div>
  );
}
