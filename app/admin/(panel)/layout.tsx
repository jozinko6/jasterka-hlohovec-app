import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { requireUser } from "@/lib/auth";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser(["ADMIN", "MANAGER", "KITCHEN", "DELIVERY"]);
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[280px_1fr]">
      <AdminSidebar user={user} />
      <main className="min-w-0 p-4 lg:p-8">{children}</main>
    </div>
  );
}
