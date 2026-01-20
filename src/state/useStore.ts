import {create} from 'zustand';

interface AuthState {
  token: string | null;
  userId: string | null;
  onboardingDone: boolean;
  setToken: (token: string | null) => void;
  setUserId: (userId: string | null) => void;
  setOnboardingDone: (onboardingDone: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  userId: null,
  onboardingDone: false,
  setToken: (token) => set({ token }),
  setUserId: (userId) => set({ userId }),
  setOnboardingDone: (onboardingDone) => set({ onboardingDone }),
}));

interface UIState {
  isLoading: boolean;
  theme: 'light' | 'dark';
  language: 'en' | 'hi';
  setLoading: (isLoading: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (language: 'en' | 'hi') => void;
}

export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  theme: 'light',
  language: 'en',
  setLoading: (isLoading) => set({ isLoading }),
  setTheme: (theme) => set({ theme }),
  setLanguage: (language) => set({ language }),
}));