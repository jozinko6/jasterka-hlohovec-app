import { AdminTable } from "@/components/admin/AdminTable";
import { getPizzaItems } from "@/lib/services/menu-service";
import { formatPrice } from "@/lib/formatters";

export default async function AdminPizzaPage() {
  const pizzas = await getPizzaItems();
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Pizza</h1>
      <AdminTable
        columns={["Názov", "Cena", "Možnosti"]}
        rows={pizzas.map((pizza) => [
          pizza.name,
          formatPrice(pizza.price),
          pizza.options.map((option) => option.name).join(", "),
        ])}
      />
    </div>
  );
}
