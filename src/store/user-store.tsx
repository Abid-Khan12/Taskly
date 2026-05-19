import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type ImageKey } from "@/constant/data";

type User = {
  name: string;
  avatar: ImageKey | string; // ImageKey for project images, string for external URLs
};

type UserStore = {
  user: User;
  setUser: (user: User) => void;
  updateUser: (updates: Partial<User>) => void;
  clearUser: () => void;
};

const DEFAULT_USER: User = {
  name: "Friend",
  avatar: "https://github.com/shabanhr.png",
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: DEFAULT_USER,

      setUser: (user) => set({ user }),

      updateUser: (updates) =>
        set((state) => ({
          user: { ...state.user, ...updates },
        })),

      clearUser: () => set({ user: DEFAULT_USER }),
    }),
    { name: "user-store" },
  ),
);
