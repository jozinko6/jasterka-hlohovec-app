import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";

export default async function AdminUsersPage() {
  const user = await requireUser(["ADMIN"]);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Používatelia</h1>
        <p className="text-muted-foreground">Roly: ADMIN, MANAGER, KITCHEN, DELIVERY. Heslá sú hashované cez bcrypt.</p>
      </div>
      <Card>
        <CardHeader><CardTitle>Aktuálny používateľ</CardTitle></CardHeader>
        <CardContent className="space-y-1 text-sm">
          <p><strong>Meno:</strong> {user.name}</p>
          <p><strong>E-mail:</strong> {user.email}</p>
          <p><strong>Rola:</strong> {user.role}</p>
        </CardContent>
      </Card>
    </div>
  );
}
