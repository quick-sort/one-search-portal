"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { BarChart3, Key, ShoppingCart, Play, LogOut, Search } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "用量统计", icon: BarChart3 },
  { href: "/dashboard/keys", label: "API Keys", icon: Key },
  { href: "/dashboard/playground", label: "Playground", icon: Play },
  { href: "/dashboard/purchase", label: "购买服务", icon: ShoppingCart },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/");
  };

  return (
    <div className="min-h-screen flex">
      <aside className="w-56 border-r bg-muted/30 flex flex-col">
        <Link href="/" className="flex items-center gap-2 px-4 h-16 border-b font-bold">
          <Search className="h-5 w-5" /> MCP Store
        </Link>
        <nav className="flex-1 p-2 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}>
              <Button variant={pathname === href ? "secondary" : "ghost"} className="w-full justify-start gap-2">
                <Icon className="h-4 w-4" /> {label}
              </Button>
            </Link>
          ))}
        </nav>
        <div className="p-2 border-t">
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={handleLogout}>
            <LogOut className="h-4 w-4" /> 退出登录
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
