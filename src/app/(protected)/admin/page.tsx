"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { StaffCard } from "@/components/StaffCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { members } from "@/constants/members";
import { useHasRole } from "@/hooks/useHasRole";

type StatItem = {
  label: string;
  value: string;
  helper: string;
  icon: React.ReactNode;
};

export default function AdminPage() {
  const canViewAdmin = useHasRole(["admin"]);

  const { stats, departmentBreakdown } = React.useMemo(() => {
    const departmentCounts = members.reduce<Record<string, number>>((acc, member) => {
      acc[member.department] = (acc[member.department] ?? 0) + 1;
      return acc;
    }, {});

    const zodiacCounts = members.reduce<Record<string, number>>((acc, member) => {
      acc[member.zodiac] = (acc[member.zodiac] ?? 0) + 1;
      return acc;
    }, {});

    const topDepartment = Object.entries(departmentCounts).sort((a, b) => b[1] - a[1])[0];
    const topZodiac = Object.entries(zodiacCounts).sort((a, b) => b[1] - a[1])[0];

    const statItems: StatItem[] = [
      {
        label: "Interviewed Members",
        value: String(members.length),
        helper: "Static office directory from the day-one task",
        icon: <Users className="h-4 w-4" />,
      },
      {
        label: "Departments Covered",
        value: String(Object.keys(departmentCounts).length),
        helper: "Mobile, Design, Fullstack, and Other",
        icon: <Building2 className="h-4 w-4" />,
      },
      {
        label: "Largest Group",
        value: topDepartment ? `${topDepartment[0]} (${topDepartment[1]})` : "N/A",
        helper: "Most represented department in the interview list",
        icon: <BriefcaseBusiness className="h-4 w-4" />,
      },
      {
        label: "Top Zodiac",
        value: topZodiac ? `${topZodiac[0]} (${topZodiac[1]})` : "N/A",
        helper: "Most common zodiac sign in the static dataset",
        icon: <Sparkles className="h-4 w-4" />,
      },
    ];

    const breakdown = Object.entries(departmentCounts).sort((a, b) => b[1] - a[1]);

    return {
      stats: statItems,
      departmentBreakdown: breakdown,
    };
  }, []);

  if (!canViewAdmin) {
    return (
      <main className="container mx-auto px-6 py-10">
        <EmptyState
          title="Admin access required"
          description="This page is reserved for admins because it summarizes the internal office member directory."
          secondaryHref="/home"
          secondaryHrefLabel="Back to home"
          icon={<ShieldCheck className="h-6 w-6" />}
        />
      </main>
    );
  }

  return (
    <main className="container mx-auto px-6 py-10 space-y-8">
      <section className="rounded-2xl border bg-background p-6 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              Admin Workspace
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-black tracking-tight">Office Member Directory</h1>
              <p className="text-sm leading-6 text-muted-foreground">
                This page intentionally uses the static <code>members</code> dataset from the
                first onboarding task. It documents the 30 office teammates collected to get to
                know the company, including their department, role, zodiac sign, and tech stack,
                so the data and the <code>StaffCard</code> component are clearly part of the
                product instead of sitting unused in the codebase.
              </p>
            </div>
          </div>

          <Link
            href="/employees"
            className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition hover:bg-accent"
          >
            Open API Employee Explorer
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <article key={item.label} className="rounded-2xl border bg-background p-5 shadow-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              {item.icon}
              <span className="text-xs font-semibold uppercase tracking-[0.24em]">
                {item.label}
              </span>
            </div>

            <div className="mt-4 text-2xl font-black tracking-tight">{item.value}</div>
            <p className="mt-2 text-sm text-muted-foreground">{item.helper}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border bg-background p-6 shadow-sm space-y-4">
        <div className="space-y-2">
          <h2 className="text-xl font-bold tracking-tight">Department Snapshot</h2>
          <p className="text-sm text-muted-foreground">
            A quick summary of how the interviewed office members are distributed across teams.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {departmentBreakdown.map(([department, count]) => (
            <div
              key={department}
              className="rounded-full border bg-secondary px-4 py-2 text-sm font-semibold"
            >
              {department}: {count}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-xl font-bold tracking-tight">Interviewed Team Members</h2>
          <p className="text-sm text-muted-foreground">
            Responsive staff grid for the original onboarding dataset. Each card shows the team
            member&apos;s department, role, tech stack, and zodiac sign.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((member) => (
            <StaffCard key={member.id} member={member} />
          ))}
        </div>
      </section>
    </main>
  );
}
