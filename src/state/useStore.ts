import { create } from 'zustand';

interface AuthState {
  token: string | null;
  onboardingDone: boolean;
  setToken: (token: string | null) => void;
  setOnboardingDone: (onboardingDone: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  onboardingDone: false,
  setToken: (token) => set({ token }),
  setOnboardingDone: (onboardingDone) => set({ onboardingDone }),
}));