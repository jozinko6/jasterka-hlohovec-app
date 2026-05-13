import { updateMenuItemAvailabilityAction } from "@/app/actions/admin";
import { AdminTable } from "@/components/admin/AdminTable";
import { Button } from "@/components/ui/button";
import { formatPrice, translateKitchenStation } from "@/lib/formatters";
import { getMenuItemsByCategory } from "@/lib/services/menu-service";

export default async function AdminMenuItemsPage() {
  const items = await getMenuItemsByCategory();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-olive-950">Jedlá</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Prehľad položiek menu vrátane dostupnosti, kategórie a pracoviska.
        </p>
      </div>
      <AdminTable
        columns={["Názov", "Kategória", "Cena", "Gramáž", "Pracovisko", "Stav", "Akcie"]}
        rows={items.map((item) => [
          item.name,
          item.category.name,
          formatPrice(item.price),
          item.weight ?? "-",
          translateKitchenStation(item.station),
          item.isAvailable ? "Dostupné" : "Vypredané",
          <AvailabilityForm
            key={item.id}
            id={item.id}
            isAvailable={!item.isAvailable}
            label={item.isAvailable ? "Označiť vypredané" : "Označiť dostupné"}
          />,
        ])}
      />
    </div>
  );
}

function AvailabilityForm({
  id,
  isAvailable,
  label,
}: {
  id: string;
  isAvailable: boolean;
  label: string;
}) {
  return (
    <form action={updateMenuItemAvailabilityAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="isAvailable" value={String(isAvailable)} />
      <Button type="submit" size="sm" variant="outline">
        {label}
      </Button>
    </form>
  );
}
