"use client";

import { useAuthStore } from "@/stores/useAuthStore";
import { Role } from "@/types/useHasRole";

export function useHasRole(allowedRoles: Role[]) {
  const user = useAuthStore((s) => s.user);

  if (!user) return false;
  return allowedRoles.includes(user.role);
}