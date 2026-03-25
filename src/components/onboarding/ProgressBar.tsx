"use client";

import { Progress } from "@/components/ui/progress";

export function ProgressBar({ step }: { step: 1 | 2 | 3 }) {
  const value = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Step {step} / 3</span>
        <span>{value}%</span>
      </div>
      <Progress value={value} />
    </div>
  );

}