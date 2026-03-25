"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function SidebarThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-10 w-full rounded-md border bg-background" aria-hidden="true" />
    );
  }

  const current = resolvedTheme ?? theme;
  const isDark = current === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-full h-10 rounded-md border bg-background px-3 flex items-center justify-between hover:bg-accent transition"
      aria-label="Toggle theme"
    >
      <div className="flex items-center gap-2">
        {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        <span className="text-sm font-medium">
          {isDark ? "Dark Mode" : "Light Mode"}
        </span>
      </div>

      <div className="relative h-5 w-10 rounded-full border bg-muted">
        <div
          className={[
            "absolute top-0.5 h-4 w-4 rounded-full bg-background shadow transition-all",
            isDark ? "left-5" : "left-0.5",
          ].join(" ")}
        />
      </div>
    </button>
  );
}