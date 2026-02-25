import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { CompareProperty } from '../types';
import { useLocalStorage } from '../hooks';

interface CompareContextType {
  compareList: CompareProperty[];
  addToCompare: (property: CompareProperty) => void;
  removeFromCompare: (propertyId: number) => void;
  clearCompare: () => void;
  isInCompare: (propertyId: number) => boolean;
  canAddMore: boolean;
  compareCount: number;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export const useCompare = (): CompareContextType => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};

interface CompareProviderProps {
  children: ReactNode;
  maxItems?: number;
}

const COMPARE_STORAGE_KEY = 'estatehub_compare';
const DEFAULT_MAX_ITEMS = 4;

export const CompareProvider: React.FC<CompareProviderProps> = ({ 
  children,
  maxItems = DEFAULT_MAX_ITEMS 
}) => {
  const [storedCompare, setStoredCompare] = useLocalStorage<CompareProperty[]>(COMPARE_STORAGE_KEY, []);
  const [compareList, setCompareList] = useState<CompareProperty[]>(storedCompare);

  const addToCompare = useCallback((property: CompareProperty) => {
    setStoredCompare(prev => {
      if (prev.length >= maxItems) return prev;
      if (prev.some(p => p.id === property.id)) return prev;
      return [...prev, property];
    });
  }, [maxItems, setStoredCompare]);

  const removeFromCompare = useCallback((propertyId: number) => {
    setStoredCompare(prev => prev.filter(p => p.id !== propertyId));
  }, [setStoredCompare]);

  const clearCompare = useCallback(() => {
    setStoredCompare([]);
  }, [setStoredCompare]);

  const isInCompare = useCallback((propertyId: number) => {
    return compareList.some(p => p.id === propertyId);
  }, [compareList]);

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        canAddMore: compareList.length < maxItems,
        compareCount: compareList.length,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export default CompareProvider;
