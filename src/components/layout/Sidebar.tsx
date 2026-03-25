"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import  { SidebarProps } from "@/types/Sidebar";
import { useAuthStore } from "@/stores/useAuthStore";
import { SidebarThemeToggle } from "@/components/layout/SidebarThemeToggle";


export function Sidebar({ menuItems }: SidebarProps) {
  const pathname = usePathname();
  const role = useAuthStore((s) => s.user?.role);

  const visibleItems = role ? menuItems.filter((item) => item.roles.includes(role)) : [];

  return (
    <aside className="w-64 shrink-0 border-r bg-background flex flex-col">
      <div className="p-4">
        <div className="text-lg font-black tracking-tight">OfficeHub</div>
      </div>

      <nav className="px-2 pb-4">
        <ul className="space-y-1">
          {visibleItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    "block rounded-md px-3 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent hover:text-accent-foreground",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-3">
        <SidebarThemeToggle />
      </div>
    </aside>
  );
}
