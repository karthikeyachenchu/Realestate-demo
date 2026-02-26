import React, { ReactNode } from 'react';
import { ToastProvider } from './ToastContext';
import { FavoritesProvider } from './FavoritesContext';
import { CompareProvider } from './CompareContext';

export { useToast } from './ToastContext';
export { useFavorites } from './FavoritesContext';
export { useCompare } from './CompareContext';

interface AppProvidersProps {
  children: ReactNode;
}

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <ToastProvider>
      <FavoritesProvider>
        <CompareProvider>
          {children}
        </CompareProvider>
      </FavoritesProvider>
    </ToastProvider>
  );
};

export default AppProviders;
