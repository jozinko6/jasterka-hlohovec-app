import { AdminTable } from "@/components/admin/AdminTable";
import { Badge } from "@/components/ui/badge";
import { getCategories } from "@/lib/data";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Kategórie</h1>
        <p className="text-muted-foreground">Kategórie majú názov, slug, poradie a aktívny stav.</p>
      </div>
      <AdminTable
        columns={["Názov", "Slug", "Poradie", "Stav"]}
        rows={categories.map((category) => [
          category.name,
          category.slug,
          category.sortOrder,
          category.isActive ? <Badge key="active">Aktívna</Badge> : <Badge key="inactive" variant="secondary">Neaktívna</Badge>,
        ])}
      />
    </div>
  );
}
