
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import { authService } from '../services/auth.service';

import {
  Customer,
  LoginPayload,
  SignupPayload,
} from '../types/auth.types';

interface AuthContextType {
  user: Customer | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  signup: (payload: SignupPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<Customer | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch logged-in customer profile
  const refreshProfile = useCallback(async () => {
    const response = await authService.getProfile();

    if (!response.success || !response.user) {
      throw new Error('Unable to fetch customer profile.');
    }

    setUser(response.user);
  }, []);

  // Restore session when app opens
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = await authService.getToken();

        if (token) {
          await refreshProfile();
        } else {
          setUser(null);
        }
      } catch (error) {
        console.log('Session restore error:', error);

        await authService.clearToken();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, [refreshProfile]);

  // Login
  const login = async (payload: LoginPayload) => {
    const response = await authService.login(payload);

    if (!response.success || !response.user) {
      throw new Error(response.message || 'Login failed.');
    }

    // Login successful: authService saves the token.
    setUser(response.user);
  };

  // Signup
  const signup = async (payload: SignupPayload) => {
    const response = await authService.signup(payload);

    if (!response.success) {
      throw new Error(
        response.message || 'Registration failed.',
      );
    }

    // IMPORTANT:
    // Do not setUser here.
    // Do not save signup token.
    // User must login after registration.
    return;
  };

  // Logout
  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.log('Logout API error:', error);
    } finally {
      await authService.clearToken();
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider',
    );
  }

  return context;
}
