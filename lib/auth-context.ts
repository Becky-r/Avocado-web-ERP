import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from './types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Auth methods
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  setUser: (user: User | null) => void;
  checkAuth: () => void;
}

// Mock users database - replace with real API
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'admin@avocado.com': {
    password: 'admin123',
    user: {
      id: '1',
      name: 'Admin User',
      email: 'admin@avocado.com',
      role: 'admin',
      department: 'Management',
      createdAt: new Date(),
    },
  },
  'manager@avocado.com': {
    password: 'manager123',
    user: {
      id: '2',
      name: 'Manager User',
      email: 'manager@avocado.com',
      role: 'manager',
      department: 'Operations',
      createdAt: new Date(),
    },
  },
  'operator@avocado.com': {
    password: 'operator123',
    user: {
      id: '3',
      name: 'Operator User',
      email: 'operator@avocado.com',
      role: 'operator',
      department: 'Inventory',
      createdAt: new Date(),
    },
  },
  'viewer@avocado.com': {
    password: 'viewer123',
    user: {
      id: '4',
      name: 'Viewer User',
      email: 'viewer@avocado.com',
      role: 'viewer',
      department: 'Reports',
      createdAt: new Date(),
    },
  },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const credentials = MOCK_USERS[email];
        
        if (credentials && credentials.password === password) {
          set({
            user: credentials.user,
            isAuthenticated: true,
            isLoading: false,
          });
          return true;
        }

        set({ isLoading: false });
        return false;
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      setUser: (user: User | null) => {
        set({
          user,
          isAuthenticated: !!user,
        });
      },

      checkAuth: () => {
        const { user } = get();
        set({ isAuthenticated: !!user });
      },
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
