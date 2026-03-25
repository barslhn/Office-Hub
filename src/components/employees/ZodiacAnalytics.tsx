"use client";
import * as React from "react";
import { Employee } from "../../types/ZodiacAnalytics";

export function ZodiacAnalytics({ items }: { items: Employee[] }) {
  const analytics = React.useMemo(() => {
    const total = items.length || 1;
    const byDept: Record<string, Record<string, number>> = {};

    for (const e of items) {
      byDept[e.department] ??= {};
      byDept[e.department][e.zodiac] = (byDept[e.department][e.zodiac] ?? 0) + 1;
    }

    return { total, byDept };
  }, [items]);

  return (
    <div className="rounded-xl border bg-background p-4 space-y-3">
      <div className="text-sm font-semibold">Zodiac Analytics</div>
      <div className="text-xs text-muted-foreground">
        Distribution per department (count + % within dept)
      </div>

      <div className="space-y-4">
        {Object.entries(analytics.byDept).map(([dept, zmap]) => {
          const deptTotal = Object.values(zmap).reduce((a, b) => a + b, 0) || 1;

          return (
            <div key={dept} className="rounded-lg border p-3">
              <div className="text-sm font-semibold">{dept}</div>

              <div className="mt-2 flex flex-wrap gap-2">
                {Object.entries(zmap)
                  .sort((a, b) => b[1] - a[1])
                  .map(([z, count]) => {
                    const pct = Math.round((count / deptTotal) * 100);
                    return (
                      <div
                        key={z}
                        className="text-xs rounded-full border px-3 py-1"
                      >
                        {z}: {count} ({pct}%)
                      </div>
                    );
                  })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
