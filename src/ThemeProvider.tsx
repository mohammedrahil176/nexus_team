import React, { createContext, useContext, useEffect, useState } from 'react';

type ThemeMode = 'dark' | 'light';

interface ThemeContextType {
  mode: ThemeMode;
  toggleMode: () => void;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = 'techrxa-theme-mode';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  // Sync `.dark` class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors
    }
  }, [mode]);

  // Apply backend-configured dark palette tokens when available
  useEffect(() => {
    fetch('/api/settings/theme_colors')
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (data && data.gold) {
          const root = document.documentElement;
          root.style.setProperty('--color-gold', data.gold);
          if (data.goldHover) root.style.setProperty('--color-gold-hover', data.goldHover);
          if (data.darkBg) root.style.setProperty('--color-dark-bg', data.darkBg);
          if (data.darkSurface) root.style.setProperty('--color-dark-surface', data.darkSurface);
          if (data.darkSurface2) root.style.setProperty('--color-dark-surface-2', data.darkSurface2);
          if (data.darkBorder) root.style.setProperty('--color-dark-border', data.darkBorder);
          if (data.texture) root.style.setProperty('--color-texture', data.texture);
          if (data.textColor) root.style.setProperty('--color-text-main', data.textColor);
        }
      })
      .catch(() => {});
  }, []);

  const toggleMode = () => setModeState(prev => (prev === 'dark' ? 'light' : 'dark'));
  const setMode = (next: ThemeMode) => setModeState(next);

  return (
    <ThemeContext.Provider value={{ mode, toggleMode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
