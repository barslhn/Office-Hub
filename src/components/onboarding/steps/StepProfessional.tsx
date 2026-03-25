"use client";

import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DEPARTMENTS } from "@/constants/onboarding";

type DepartmentValue = (typeof DEPARTMENTS)[number];

export function StepProfessional() {
  const data = useOnboardingStore((s) => s.data);
  const setData = useOnboardingStore((s) => s.setData);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Department</Label>
        <Select
          value={data.department}
          onValueChange={(v) => setData({ department: v as DepartmentValue })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select your department" />
          </SelectTrigger>
          <SelectContent>
            {DEPARTMENTS.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Role Title</Label>
        <Input
          value={data.roleTitle}
          onChange={(e) => setData({ roleTitle: e.target.value })}
          placeholder="Enter your role title"
        />
      </div>
    </div>
  );
}
