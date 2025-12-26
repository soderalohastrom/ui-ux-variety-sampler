import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { themes, defaultTheme, type Theme } from '../themes';

const THEME_KEY = 'theme-tester-theme';
const MODE_KEY = 'theme-tester-mode';

type Mode = 'light' | 'dark';

interface ThemeContextType {
  themes: Theme[];
  currentTheme: Theme;
  themeId: string;
  mode: Mode;
  selectTheme: (id: string) => void;
  toggleMode: () => void;
  canToggleMode: boolean;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<string>(() => {
    return localStorage.getItem(THEME_KEY) || defaultTheme;
  });

  const [mode, setMode] = useState<Mode>(() => {
    const saved = localStorage.getItem(MODE_KEY) as Mode | null;
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const currentTheme = themes.find(t => t.id === themeId) || themes[0];

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem(THEME_KEY, themeId);
  }, [themeId]);

  // Apply mode to document
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    localStorage.setItem(MODE_KEY, mode);
  }, [mode]);

  const selectTheme = useCallback((id: string) => {
    const theme = themes.find(t => t.id === id);
    if (theme) {
      setThemeId(id);
      // If current mode isn't supported, switch to one that is
      if (mode === 'dark' && !theme.supportsDark) {
        setMode('light');
      } else if (mode === 'light' && !theme.supportsLight) {
        setMode('dark');
      }
    }
  }, [mode]);

  const toggleMode = useCallback(() => {
    setMode(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      // Check if current theme supports the new mode
      if (next === 'dark' && !currentTheme.supportsDark) return prev;
      if (next === 'light' && !currentTheme.supportsLight) return prev;
      return next;
    });
  }, [currentTheme]);

  const canToggleMode = currentTheme.supportsDark && currentTheme.supportsLight;

  return (
    <ThemeContext.Provider value={{
      themes,
      currentTheme,
      themeId,
      mode,
      selectTheme,
      toggleMode,
      canToggleMode,
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
