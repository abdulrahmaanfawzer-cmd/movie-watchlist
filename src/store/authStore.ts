import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  username: string | null;
  login: (username: string) => void;
  logout: () => void;
}

const STORAGE_KEY = "watchlist_auth_token";

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: Boolean(sessionStorage.getItem(STORAGE_KEY)),
  token: sessionStorage.getItem(STORAGE_KEY),
  username: sessionStorage.getItem("watchlist_username"),

  login: (username: string) => {
    // Simulated token — NOT a real JWT or secure credential.
    // In a real app this would come from a backend after verifying a password.
    const fakeToken = `fake-token-${Date.now()}`;
    sessionStorage.setItem(STORAGE_KEY, fakeToken);
    sessionStorage.setItem("watchlist_username", username);
    set({ isAuthenticated: true, token: fakeToken, username });
  },

  logout: () => {
    sessionStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem("watchlist_username");
    set({ isAuthenticated: false, token: null, username: null });
  },
}));