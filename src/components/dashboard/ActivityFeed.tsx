import * as React from "react";
import {
  Activity,
  CheckCircle2,
  FileText,
  Shield,
  UserPlus,
} from "lucide-react";
import { ICON_SIZE, ICON_STROKE } from "@/constants/ui";
import { ActivityEvent } from "@/types/ActivityFeed";

function getIcon(type: ActivityEvent["type"]) {
  const iconProps = { size: ICON_SIZE, strokeWidth: ICON_STROKE };

  switch (type) {
    case "auth":
      return <Activity {...iconProps} />;
    case "project":
      return <FileText {...iconProps} />;
    case "task":
      return <CheckCircle2 {...iconProps} />;
    case "security":
      return <Shield {...iconProps} />;
    case "user":
      return <UserPlus {...iconProps} />;
    default:
      return <Activity {...iconProps} />;
  }
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

type ActivityFeedProps = {
  events: ActivityEvent[];
};

export function ActivityFeed({ events }: ActivityFeedProps) {
  const sorted = React.useMemo(() => {
    return [...events].sort((a, b) => +new Date(b.at) - +new Date(a.at));
  }, [events]);

  return (
    <div className="rounded-xl border bg-background p-5">
      <div className="flex items-center gap-2">
        <Activity size={ICON_SIZE} strokeWidth={ICON_STROKE} />
        <h2 className="text-sm font-semibold">Activity Feed</h2>
      </div>

      <div className="mt-4 space-y-3">
        {sorted.length === 0 ? (
          <div className="text-sm text-muted-foreground">
            No recent activity.
          </div>
        ) : (
          sorted.map((e) => (
            <div key={e.id} className="rounded-lg border p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-muted-foreground">
                    {getIcon(e.type)}
                  </div>

                  <div>
                    <div className="text-sm font-semibold">{e.title}</div>
                    {e.description ? (
                      <div className="text-xs text-muted-foreground mt-1">
                        {e.description}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatTime(e.at)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
