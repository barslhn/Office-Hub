"use client";

import * as React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import type { Props } from "@/types/EmployeeCard";

function EmployeeCardImpl({
  name,
  department,
  zodiac,
  avatarUrl,
  selected,
  onToggleSelect,
}: Props) {
  return (
    <div className="rounded-xl border bg-background p-4 space-y-2 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image
            src={avatarUrl}
            alt={`${name} avatar`}
            width={40}
            height={40}
            unoptimized
            className="h-10 w-10 rounded-full border"
          />

          <div>
            <h3 className="font-semibold text-sm">{name}</h3>
            <div className="text-xs text-muted-foreground">
              Zodiac: <span className="font-medium">{zodiac}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="secondary">{department}</Badge>

          <input
            type="checkbox"
            checked={selected}
            onChange={onToggleSelect}
            className="h-4 w-4"
            aria-label="Select employee"
          />
        </div>
      </div>
    </div>
  );
}

export const EmployeeCard = React.memo(EmployeeCardImpl);
