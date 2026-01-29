"use client";

import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';

interface AppContextType {
  // Bookmarks
  bookmarkedMedicines: string[];
  addBookmark: (medicineId: string) => void;
  removeBookmark: (medicineId: string) => void;

  // Recent Searches
  recentSearches: string[];
  addRecentSearch: (searchTerm: string) => void;
  clearRecentSearches: () => void;

  // Emergency Mode
  isEmergency: boolean;
  setEmergency: (isEmergency: boolean) => void;

  // Accessibility Mode
  isAccessible: boolean;
  setAccessible: (isAccessible: boolean) => void;

  // Analytics
  searchCounts: Record<string, number>;
  incrementSearchCount: (medicineId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [bookmarkedMedicines, setBookmarkedMedicines] = useLocalStorage<string[]>('pharma-bookmarks', []);
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>('pharma-recent-searches', []);
  const [isEmergency, setEmergency] = useLocalStorage<boolean>('pharma-emergency-mode', false);
  const [isAccessible, setAccessible] = useLocalStorage<boolean>('pharma-accessible-mode', false);
  const [searchCounts, setSearchCounts] = useLocalStorage<Record<string, number>>('pharma-search-counts', {});

  // Bookmarks
  const addBookmark = (medicineId: string) => {
    setBookmarkedMedicines(prev => [...new Set([...prev, medicineId])]);
  };
  const removeBookmark = (medicineId: string) => {
    setBookmarkedMedicines(prev => prev.filter(id => id !== medicineId));
  };

  // Recent Searches
  const addRecentSearch = (searchTerm: string) => {
    setRecentSearches(prev => {
      const newSearches = [searchTerm, ...prev.filter(s => s !== searchTerm)];
      return newSearches.slice(0, 5); // Keep last 5
    });
  };
  const clearRecentSearches = () => setRecentSearches([]);

  // Analytics
  const incrementSearchCount = (medicineId: string) => {
    setSearchCounts(prev => ({
      ...prev,
      [medicineId]: (prev[medicineId] || 0) + 1,
    }));
  };

  useEffect(() => {
    if(isAccessible) {
      document.body.classList.add('accessible');
    } else {
      document.body.classList.remove('accessible');
    }
  }, [isAccessible]);

  const value = {
    bookmarkedMedicines,
    addBookmark,
    removeBookmark,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    isEmergency,
    setEmergency,
    isAccessible,
    setAccessible,
    searchCounts,
    incrementSearchCount,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
