

import { create } from "zustand";
import { persist } from "zustand/middleware";

type AppUser = {
  email: string;
  id: string;
  accessToken: string;
};

type UserState = {
  user: AppUser | null;
  setUser: (user: AppUser) => void;
  clearUser: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: "taskmatrix-user",
    }
  )
);