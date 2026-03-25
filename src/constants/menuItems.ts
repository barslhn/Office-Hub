import type { MenuItem } from "@/types/Sidebar";

export const menuItems: MenuItem[] = [
  { label: "Home", href: "/home", roles: ["admin", "employee", "guest"] },
  { label: "Employees", href: "/employees", roles: ["admin", "employee"] },
  { label: "Admin Panel", href: "/admin", roles: ["admin"] },
  {label: "Onboarding", href: "/onboarding", roles: ["admin"] },
  { label: "Announcements", href: "/announcements", roles: ["admin", "employee",] },
] as const;

