import Link from "next/link";
import {
  Clock,
  ClipboardList,
  Image as ImageIcon,
  LayoutDashboard,
  Pizza,
  Settings,
  Soup,
  Truck,
  Users,
  Utensils,
} from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import type { SessionUser } from "@/lib/auth";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/objednavky", label: "Objednávky", icon: ClipboardList },
  { href: "/kuchyna", label: "Kuchyňa", icon: Utensils },
  { href: "/admin/jedla", label: "Jedlá", icon: Soup },
  { href: "/admin/kategorie", label: "Kategórie", icon: ClipboardList },
  { href: "/admin/denne-menu", label: "Denné menu", icon: Soup },
  { href: "/admin/pizza", label: "Pizza", icon: Pizza },
  { href: "/admin/prilohy-extra", label: "Prílohy a extra", icon: Utensils },
  { href: "/admin/rozvozove-zony", label: "Rozvozové zóny", icon: Truck },
  { href: "/admin/rezervacie", label: "Rezervácie", icon: Users },
  { href: "/admin/galeria", label: "Galéria", icon: ImageIcon },
  { href: "/admin/otvaracie-hodiny", label: "Otváracie hodiny", icon: Clock },
  { href: "/admin/nastavenia", label: "Nastavenia", icon: Settings },
  { href: "/admin/pouzivatelia", label: "Používatelia", icon: Users },
];

export function AdminSidebar({ user }: { user: SessionUser }) {
  return (
    <aside className="border-r bg-primary text-primary-foreground lg:min-h-screen">
      <div className="sticky top-0 p-4">
        <div className="mb-6">
          <h1 className="text-lg font-semibold">Jašterka Admin</h1>
          <p className="text-xs text-primary-foreground/70">
            {user.name} · {user.role}
          </p>
        </div>
        <nav className="grid gap-1">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-primary-foreground/80 hover:bg-white/10 hover:text-white"
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <form action={logoutAction} className="mt-6">
          <Button variant="secondary" className="w-full">
            Odhlásiť
          </Button>
        </form>
      </div>
    </aside>
  );
}
