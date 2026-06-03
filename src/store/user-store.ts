import { create } from "zustand";
import { persist } from "zustand/middleware";
import { apiFetch } from "@/lib/proxy";

type UserInfo = {
  name?: string | null;
  email?: string | null;
  type?: "admin" | "user";
};

type UserState = {
  user: UserInfo | null;
  isLoading: boolean;
  error: string | null;
  lastFetchedAt: number | null;
  setUser: (user: UserInfo | null) => void;
  fetchUser: (options?: { force?: boolean }) => Promise<void>;
  clearUser: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,
      lastFetchedAt: null,
      setUser: (user) => set({ user }),
      fetchUser: async (options) => {
        const current = useUserStore.getState();
        if (current.isLoading) {
          return;
        }
        if (!options?.force && current.user) {
          return;
        }
        if (!options?.force && current.lastFetchedAt && !current.user) {
          return;
        }

        set({ isLoading: true, error: null });
        try {
          const result = await apiFetch<UserInfo>("/api/auth/me", {
            allowUnauthorized: true,
          });
          if (!result.ok) {
            set({ user: null, isLoading: false, lastFetchedAt: Date.now() });
            return;
          }

          set({ user: result.data ?? null, isLoading: false, lastFetchedAt: Date.now() });
        } catch (error) {
          set({ error: error instanceof Error ? error.message : "Failed to load user.", isLoading: false });
        }
      },
      clearUser: () => set({ user: null, lastFetchedAt: null, error: null }),
    }),
    {
      name: "user-storage",
      partialize: (state) => ({ user: state.user, lastFetchedAt: state.lastFetchedAt }),
    }
  )
);
