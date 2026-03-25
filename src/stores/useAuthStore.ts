import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { AuthStore } from "@/types/Sidebar";

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: (user) =>
        set({
          user,
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
        }),

      setRole: (role) => {
        const current = get().user;
        if (!current) return;

        set({
          user: { ...current, role },
        });
      },
    }),
    {
      name: "officehub:auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
