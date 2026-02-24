import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AppContextType {
  isExpertMode: boolean;
  toggleExpertMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isExpertMode, setIsExpertMode] = useState(false);

  const toggleExpertMode = () => setIsExpertMode(prev => !prev);

  return (
    <AppContext.Provider value={{ isExpertMode, toggleExpertMode }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
