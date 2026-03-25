import * as React from "react";
import { Member } from "@/types";

interface StaffCardProps {
  member: Member;
}

function StaffCardImpl({ member }: StaffCardProps) {
  return (
    <div className="group p-5 border rounded-2xl bg-card hover:shadow-lg hover:border-primary/50 transition-all duration-300">
      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
          {member.name}
        </h3>
        <p className="text-sm font-medium text-muted-foreground italic">
          {member.role}
        </p>
        <p className="text-xs text-muted-foreground">
          Stack: <span className="font-medium text-foreground">{member.techStack}</span>
        </p>
      </div>
      
      <div className="mt-6 flex items-center justify-between border-t pt-4">
        <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">
          {member.department}
        </span>
        <span className="text-xs bg-secondary px-3 py-1 rounded-full">
          Zodiac: {member.zodiac}
        </span>
      </div>
    </div>
  );
}

export const StaffCard = React.memo(StaffCardImpl);
StaffCard.displayName = "StaffCard";
