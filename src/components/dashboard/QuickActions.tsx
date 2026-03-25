"use client";

import { cva } from "class-variance-authority";
import { useAuthStore } from "@/stores/useAuthStore";
import { Plus, FileDown, LifeBuoy } from "lucide-react";
import { ICON_SIZE, ICON_STROKE } from "@/constants/ui";

const actionButton = cva(
  "inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold transition",
  {
    variants: {
      role: {
        admin:
          "bg-primary text-primary-foreground border-primary/20 hover:opacity-90",
        employee: "bg-background text-foreground border-border hover:bg-accent",
        guest: "bg-background text-foreground border-border hover:bg-accent",
      },
      intent: {
        neutral: "",
        danger: "border-destructive/30 text-destructive hover:bg-destructive/10",
      },
    },
    defaultVariants: {
      role: "employee",
      intent: "neutral",
    },
  }
);

export function QuickActions() {
  const userRole = useAuthStore((s) => s.user?.role) ?? "guest";
  const role = (userRole === "guest" ? "employee" : userRole) as "admin" | "employee";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={actionButton({ role })}>
        <Plus size={ICON_SIZE} strokeWidth={ICON_STROKE} />
        New Task
      </button>

      <button type="button" className={actionButton({ role })}>
        <FileDown size={ICON_SIZE} strokeWidth={ICON_STROKE} />
        Export
      </button>

      <button
        type="button"
        className={actionButton({
          role,
          intent: role === "admin" ? "neutral" : "danger",
        })}
      >
        <LifeBuoy size={ICON_SIZE} strokeWidth={ICON_STROKE} />
        Support
      </button>
    </div>
  );
}
