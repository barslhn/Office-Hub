"use client";

import { useOnboardingStore } from "@/stores/useOnboardingStore";

export function StepConfirmation() {
    const data = useOnboardingStore((s) => s.data);

return (
    <div className="space-y-3 text-sm">
      <div className="rounded-lg border p-3">
        <div className="text-xs text-muted-foreground">Name</div>
        <div className="font-semibold">{data.name}</div>
      </div>

      <div className="rounded-lg border p-3">
        <div className="text-xs text-muted-foreground">Surname</div>
        <div className="font-semibold">{data.surname}</div>
      </div>

       <div className="rounded-lg border p-3">
        <div className="text-xs text-muted-foreground">Zodiac</div>
        <div className="font-semibold">{data.zodiac}</div>
      </div>

      <div className="rounded-lg border p-3">
        <div className="text-xs text-muted-foreground">Department</div>
        <div className="font-semibold">{data.department}</div>
      </div>

      <div className="rounded-lg border p-3">
        <div className="text-xs text-muted-foreground">Role Title</div>
        <div className="font-semibold">{data.roleTitle}</div>
      </div>
    </div>
  );
}