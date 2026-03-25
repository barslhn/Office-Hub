import * as React from "react";
import type { RootProps } from "../../../types/StatCard";

function Root({ children, className }: RootProps) {
  return (
    <div className={["rounded-lg border bg-background p-4", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}

function Icon({ children }: { children: React.ReactNode }) {
  return <div className="text-muted-foreground mb-3">{children}</div>;
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-xs text-muted-foreground">{children}</div>;
}

function Value({ children }: { children: React.ReactNode }) {
  return <div className="text-2xl font-black tracking-tight mt-1">{children}</div>;
}

function Meta({ children }: { children: React.ReactNode }) {
  return <div className="text-xs text-muted-foreground mt-2">{children}</div>;
}

export const StatCard = {
  Root,
  Icon,
  Label,
  Value,
  Meta,
};
