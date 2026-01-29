"use client";

import React, { createContext, useContext } from 'react';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useLocalStorage } from '@/hooks/use-local-storage';

const SUPER_ADMIN_USER: User = { id: '25070122115', name: 'Super Admin', email: 'super@pharmafind.com', role: 'Super Admin' };
const PHARMACY_ADMIN_USER: User = { id: '9876543210', name: 'Pharmacy Admin', email: 'pharmadmin@pharmafind.com', role: 'Pharmacy Admin' };
const VIEWER_USER: User = { id: '0123456789', name: 'Viewer User', email: 'viewer@pharmafind.com', role: 'Viewer' };
const REGULAR_USER: User = { id: '1234567890', name: 'Regular User', email: 'user@pharmafind.com', role: 'Viewer' };


interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInAsSuperAdmin: () => void;
  signInAsPharmacyAdmin: () => void;
  signInAsViewer: () => void;
  signInAsUser: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser, loading] = useLocalStorage<User | null>('pharma-user', null);
  const router = useRouter();

  const handleSignIn = (userToSignIn: User) => {
    setUser(userToSignIn);
    if(userToSignIn.role.includes('Admin') || userToSignIn.role.includes('Viewer')) {
      router.push('/admin');
    } else {
      router.push('/');
    }
  };

  const signInAsSuperAdmin = () => handleSignIn(SUPER_ADMIN_USER);
  const signInAsPharmacyAdmin = () => handleSignIn(PHARMACY_ADMIN_USER);
  const signInAsViewer = () => handleSignIn(VIEWER_USER);
  const signInAsUser = () => handleSignIn(REGULAR_USER);

  const signOut = () => {
    setUser(null);
    router.push('/login');
  };

  const value = { user, loading, signInAsSuperAdmin, signInAsPharmacyAdmin, signInAsViewer, signInAsUser, signOut };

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
