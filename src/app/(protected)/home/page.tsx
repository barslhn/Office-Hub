"use client";

import * as React from "react";
import {
  Megaphone,
  FolderKanban,
  BarChart3,
  Users,
  ClipboardList,
  TrendingUp,
} from "lucide-react";

import { ICON_SIZE, ICON_STROKE } from "@/constants/ui";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { StatCard } from "@/components/dashboard/stat-card/StatCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { ActivityEvent } from "@/types/ActivityFeed";

function SectionHeader({
  title,
  icon,
}: {
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <h2 className="text-sm font-semibold">{title}</h2>
    </div>
  );
}

const DEMO_EVENTS: ActivityEvent[] = (() => {
  const now = Date.now();

  return [
    {
      id: "evt-1",
      type: "security",
      title: "Password policy enforced",
      description: "Validation rules are now active across the app.",
      at: new Date(now - 1000 * 60 * 25).toISOString(),
    },
    {
      id: "evt-2",
      type: "auth",
      title: "Admin signed in",
      description: "admin@neonapps.com",
      at: new Date(now - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: "evt-3",
      type: "project",
      title: "OfficeHub Dashboard updated",
      description: "Stats + Quick Actions integrated.",
      at: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
    },
  ];
})();

export default function HomePage() {
  const events = DEMO_EVENTS;

  return (
    <div className="p-6 space-y-6">
      <QuickActions />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 rounded-xl border bg-background p-5">
          <SectionHeader
            title="Announcements"
            icon={<Megaphone size={ICON_SIZE} strokeWidth={ICON_STROKE} />}
          />

          <div className="mt-4 space-y-3">
            <div className="rounded-lg border p-3">
              <div className="text-sm font-semibold">Security Update</div>
              <div className="text-xs text-muted-foreground mt-1">
                Password policy is enforced across the company.
              </div>
            </div>

            <div className="rounded-lg border p-3">
              <div className="text-sm font-semibold">Remote Day</div>
              <div className="text-xs text-muted-foreground mt-1">
                Friday is now remote-friendly for all teams.
              </div>
            </div>
          </div>
        </section>

        <div className="lg:col-span-7 space-y-6">
          <section className="rounded-xl border bg-background p-5">
            <SectionHeader
              title="Stats"
              icon={<BarChart3 size={ICON_SIZE} strokeWidth={ICON_STROKE} />}
            />

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard.Root>
                <StatCard.Icon>
                  <Users size={ICON_SIZE} strokeWidth={ICON_STROKE} />
                </StatCard.Icon>
                <StatCard.Label>Active Users</StatCard.Label>
                <StatCard.Value>128</StatCard.Value>
              </StatCard.Root>

              <StatCard.Root>
                <StatCard.Icon>
                  <ClipboardList size={ICON_SIZE} strokeWidth={ICON_STROKE} />
                </StatCard.Icon>
                <StatCard.Label>Open Tasks</StatCard.Label>
                <StatCard.Value>42</StatCard.Value>
              </StatCard.Root>

              <StatCard.Root>
                <StatCard.Icon>
                  <TrendingUp size={ICON_SIZE} strokeWidth={ICON_STROKE} />
                </StatCard.Icon>
                <StatCard.Label>Growth</StatCard.Label>
                <StatCard.Value>+12%</StatCard.Value>
                <StatCard.Meta>vs last week</StatCard.Meta>
              </StatCard.Root>
            </div>
          </section>

          <section className="rounded-xl border bg-background p-5">
            <SectionHeader
              title="Active Projects"
              icon={<FolderKanban size={ICON_SIZE} strokeWidth={ICON_STROKE} />}
            />

            <div className="mt-4 space-y-3">
              <div className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">OfficeHub Dashboard</div>
                  <div className="text-xs text-muted-foreground">In Progress</div>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Owner: Admin
                </div>
              </div>

              <div className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Mobile App Revamp</div>
                  <div className="text-xs text-muted-foreground">Planning</div>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Owner: Employee
                </div>
              </div>
            </div>
          </section>

          <ActivityFeed events={events} />
        </div>
      </div>
    </div>
  );
}
