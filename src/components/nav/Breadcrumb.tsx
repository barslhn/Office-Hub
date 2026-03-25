"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function toTitle(seg: string) {
  return seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

type Crumb = { label: string; href: string };

export function Breadcrumb() {
  const pathname = usePathname();
  const parts = React.useMemo(() => pathname.split("/").filter(Boolean), [pathname]);

  const base: Crumb[] = [{ label: "Home", href: "/home" }];

  if (parts.length === 0 || (parts.length === 1 && parts[0] === "home")) {
    return (
      <nav className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2" />
      </nav>
    );
  }

  const startIndex = parts[0] === "home" ? 1 : 0;

  const dynamic = parts.slice(startIndex).map((seg, index) => {
    const href = "/" + parts.slice(0, startIndex + index + 1).join("/");
    return { label: toTitle(seg), href };
  });

  const crumbs = [...base, ...dynamic];

  return (
    <nav className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-2">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;

          return (
            <li key={`${crumb.href}-${index}`} className="flex items-center gap-2">
              {isLast ? (
                <span className="font-semibold text-foreground">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="transition hover:text-foreground">
                  {crumb.label}
                </Link>
              )}

              {!isLast ? <span className="select-none">&gt;</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
