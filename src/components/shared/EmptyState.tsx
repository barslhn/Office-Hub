"use client";

import Link from "next/link";
import { SearchX, RefreshCcw, ArrowLeft } from "lucide-react";
import { EmptyStateProps } from "../../types/EmptyState";

export function EmptyState({
  title,
  description,
  primaryActionLabel,
  onPrimaryAction,
  secondaryHrefLabel,
  secondaryHref,
  icon,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border bg-background p-8 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border bg-muted">
          {icon ?? <SearchX className="h-6 w-6" />}
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-bold tracking-tight">{title}</h3>

          {description ? (
            <p className="text-sm text-muted-foreground">{description}</p>
          ) : null}

          {(primaryActionLabel && onPrimaryAction) || (secondaryHref && secondaryHrefLabel) ? (
            <div className="pt-3 flex flex-wrap gap-2">
              {primaryActionLabel && onPrimaryAction ? (
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition"
                >
                  <RefreshCcw className="h-4 w-4" />
                  {primaryActionLabel}
                </button>
              ) : null}

              {secondaryHref && secondaryHrefLabel ? (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {secondaryHrefLabel}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}