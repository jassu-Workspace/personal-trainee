import { create } from 'zustand';

interface UserState {
  user: any | null;
  setUser: (user: any | null) => void;
  weightLog: { date: string; weight: number }[];
  addWeightLog: (log: { date: string; weight: number }) => void;
  subscriptionHistory?: { date: string; description: string; amount: string }[];
}

export const useStore = create<UserState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  weightLog: [],
  addWeightLog: (log) => set((state) => ({ weightLog: [...state.weightLog, log] })),
}));
