import { defineStore } from 'pinia';

import { getCurrentUser, login as loginRequest, register as registerRequest } from '../services/auth.service';

const TOKEN_KEY = 'affiliate-radar-token';
const USER_KEY = 'affiliate-radar-user';

const readStoredUser = () => {
  const storedUser = localStorage.getItem(USER_KEY);

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
};

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY),
    user: readStoredUser(),
    isBootstrapping: false,
    hasBootstrapped: false
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
    isAdmin: (state) => state.user?.role === 'admin'
  },
  actions: {
    persistSession(token, user) {
      this.token = token;
      this.user = user;
      this.hasBootstrapped = true;
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    },
    clearSession() {
      this.token = null;
      this.user = null;
      this.hasBootstrapped = false;
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    },
    async login(credentials) {
      const { token, user } = await loginRequest(credentials);
      this.persistSession(token, user);
      return user;
    },
    async register(payload) {
      const { token, user } = await registerRequest(payload);
      this.persistSession(token, user);
      return user;
    },
    async bootstrap() {
      if (this.hasBootstrapped) {
        return;
      }

      if (!this.token) {
        this.clearSession();
        this.hasBootstrapped = true;
        return;
      }

      this.isBootstrapping = true;

      try {
        const user = await getCurrentUser();
        this.user = user;
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        this.hasBootstrapped = true;
      } catch {
        this.clearSession();
      } finally {
        this.isBootstrapping = false;
      }
    },
    logout() {
      this.clearSession();
    }
  }
});
