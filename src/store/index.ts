import { create } from 'zustand';

interface UserState {
  user: any | null;
  setUser: (user: any | null) => void;
  weightLog: { date: string; weight: number }[];
  addWeightLog: (log: { date: string; weight: number }) => void;
}

export const useStore = create<UserState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  weightLog: Array.from({ length: 60 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (60 - i));
    // Simulate a downward trend (losing ~3kg over 60 days) with natural daily water weight noise (+/- 0.6kg)
    const trendWeight = 85.0 - (i * 0.05);
    const noise = (Math.random() * 1.2) - 0.6;
    return {
      date: d.toISOString().split('T')[0],
      weight: parseFloat((trendWeight + noise).toFixed(1))
    };
  }),
  addWeightLog: (log) => set((state) => ({ weightLog: [...state.weightLog, log] })),
}));
