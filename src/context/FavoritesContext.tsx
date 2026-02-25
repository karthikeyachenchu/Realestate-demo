import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { Property } from '../types';
import { useLocalStorage } from '../hooks';

interface FavoritesContextType {
  favorites: number[];
  favoriteProperties: Property[];
  addFavorite: (propertyId: number) => void;
  removeFavorite: (propertyId: number) => void;
  toggleFavorite: (propertyId: number) => void;
  isFavorite: (propertyId: number) => boolean;
  clearFavorites: () => void;
  favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

interface FavoritesProviderProps {
  children: ReactNode;
}

const FAVORITES_STORAGE_KEY = 'estatehub_favorites';

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({ children }) => {
  const [storedFavorites, setStoredFavorites] = useLocalStorage<number[]>(FAVORITES_STORAGE_KEY, []);
  const [favorites, setFavorites] = useState<number[]>(storedFavorites);

  useEffect(() => {
    setFavorites(storedFavorites);
  }, [storedFavorites]);

  const addFavorite = useCallback((propertyId: number) => {
    setStoredFavorites(prev => {
      if (prev.includes(propertyId)) return prev;
      return [...prev, propertyId];
    });
  }, [setStoredFavorites]);

  const removeFavorite = useCallback((propertyId: number) => {
    setStoredFavorites(prev => prev.filter(id => id !== propertyId));
  }, [setStoredFavorites]);

  const toggleFavorite = useCallback((propertyId: number) => {
    setStoredFavorites(prev => {
      if (prev.includes(propertyId)) {
        return prev.filter(id => id !== propertyId);
      }
      return [...prev, propertyId];
    });
  }, [setStoredFavorites]);

  const isFavorite = useCallback((propertyId: number) => {
    return favorites.includes(propertyId);
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setStoredFavorites([]);
  }, [setStoredFavorites]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoriteProperties: [], // This would be populated from actual property data
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
        clearFavorites,
        favoritesCount: favorites.length,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export default FavoritesProvider;
