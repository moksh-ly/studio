"use client";

import React, { createContext, useState, useEffect, useContext } from 'react';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';

const ADMIN_USER: User = { id: '25070122115', name: 'Admin User', email: 'admin@pharmafind.com' };
const REGULAR_USER: User = { id: '1234567890', name: 'Regular User', email: 'user@pharmafind.com' };

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInAsAdmin: () => void;
  signInAsUser: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('pharma-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('pharma-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSignIn = (userToSignIn: User) => {
    localStorage.setItem('pharma-user', JSON.stringify(userToSignIn));
    setUser(userToSignIn);
    if(userToSignIn.id === ADMIN_USER.id) {
      router.push('/admin');
    } else {
      router.push('/');
    }
  };

  const signInAsAdmin = () => handleSignIn(ADMIN_USER);
  const signInAsUser = () => handleSignIn(REGULAR_USER);

  const signOut = () => {
    localStorage.removeItem('pharma-user');
    setUser(null);
    router.push('/login');
  };

  const value = { user, loading, signInAsAdmin, signInAsUser, signOut };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
