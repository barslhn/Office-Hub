"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useAuthStore";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function getInitials(name?: string) {
  const safe = (name ?? "").trim();
  if (!safe) return "GU";

  const parts = safe.split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return (first + last).toUpperCase() || "GU";
}

function formatRole(role?: string) {
  if (role === "admin") return "Admin";
  if (role === "employee") return "Employee";
  return "Guest";
}

export function UserProfileDropdown() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();

  const displayName = user?.name ?? "Guest User";
  const displayRole = user?.role ?? "guest";
  const initials = getInitials(user?.name);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-3 rounded-full border bg-background px-2 py-1.5 shadow-sm hover:bg-accent transition">
          <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
            {initials}
          </div>

          <div className="hidden sm:flex flex-col items-start leading-tight">
            <span className="text-sm font-semibold">{displayName}</span>
            <span className="text-xs text-muted-foreground">
              {formatRole(displayRole)}
            </span>
          </div>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="space-y-1">
          <div className="text-sm font-semibold">{displayName}</div>
          <div className="text-xs text-muted-foreground">
            Role: {formatRole(displayRole)}
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {user ? (
          <button
            onClick={handleLogout}
            className="w-full text-left px-2 py-1.5 text-sm text-destructive hover:bg-accent rounded-sm transition"
          >
            Logout
          </button>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
