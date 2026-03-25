import { UserProfileDropdown } from "@/components/layout/UserProfileDropdown";

export function Header() {
  return (
    <header className="h-14 border-b bg-background">
      <div className="h-full px-4 flex items-center justify-between">
        <div className="text-sm font-semibold text-muted-foreground">
          Dashboard
        </div>

        <div className="flex items-center gap-3">
          <UserProfileDropdown />
        </div>
      </div>
    </header>
  );
}
