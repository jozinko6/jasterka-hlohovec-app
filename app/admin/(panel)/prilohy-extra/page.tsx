import { AdminTable } from "@/components/admin/AdminTable";
import { getMenuItems } from "@/lib/data";
import { formatPrice } from "@/lib/formatters";

export default async function AdminExtrasPage() {
  const items = await getMenuItems();
  const options = items.flatMap((item) => (item.options ?? []).map((option) => ({ item: item.name, ...option })));
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Prílohy a extra položky</h1>
        <p className="text-muted-foreground">Extra prílohy pizze a voliteľné prílohy sú pripravené cez model MenuItemOption.</p>
      </div>
      <AdminTable
        columns={["Položka", "Názov", "Typ", "Cena", "Stav"]}
        rows={options.map((option) => [
          option.item,
          option.name,
          option.type,
          formatPrice(option.price),
          option.isAvailable ? "Dostupné" : "Vypredané",
        ])}
      />
    </div>
  );
}
