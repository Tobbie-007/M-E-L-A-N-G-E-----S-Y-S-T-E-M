'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Settings {
  lowStockThreshold: number;
  kraPin: string;
  businessName: string;
  businessPhone: string;
  businessEmail: string;
  taxRate: number;
  currency: string;
}

interface SettingsContextType {
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => void;
  resetSettings: () => void;
}

const defaultSettings: Settings = {
  lowStockThreshold: 5,
  kraPin: 'P051234567P',
  businessName: 'Kariokor Auto Spares',
  businessPhone: '+254 712 345 678',
  businessEmail: 'info@kariokorautospares.co.ke',
  taxRate: 16,
  currency: 'Ksh'
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

interface SettingsProviderProps {
  children: ReactNode;
}

export const SettingsProvider: React.FC<SettingsProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('kariokor-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings({ ...defaultSettings, ...parsed });
      } catch (error) {
        console.error('Error loading settings from localStorage:', error);
      }
    }
  }, []);

  const updateSettings = (newSettings: Partial<Settings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    
    // Save to localStorage
    try {
      localStorage.setItem('kariokor-settings', JSON.stringify(updatedSettings));
    } catch (error) {
      console.error('Error saving settings to localStorage:', error);
    }
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    try {
      localStorage.removeItem('kariokor-settings');
    } catch (error) {
      console.error('Error removing settings from localStorage:', error);
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};
