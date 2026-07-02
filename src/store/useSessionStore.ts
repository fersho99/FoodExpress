import { create } from "zustand";
import { persist } from "zustand/middleware";

const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

export interface SessionUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

interface SessionState {
  user: SessionUser | null;
  expiresAt: number | null;
  login: (user: SessionUser) => void;
  logout: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      expiresAt: null,
      login: (user) => set({ user, expiresAt: Date.now() + SESSION_TTL_MS }),
      logout: () => set({ user: null, expiresAt: null }),
    }),
    {
      name: "app-session",
      onRehydrateStorage: () => (state) => {
        if (state?.expiresAt && Date.now() > state.expiresAt) {
          state.logout();
        }
      },
    }
  )
);
