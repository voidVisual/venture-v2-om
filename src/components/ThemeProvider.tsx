'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';
export type DemoPalette = 'blueprint' | 'architectural';

interface ThemeContextValue {
  theme: ThemeMode;
  palette: DemoPalette;
  toggleTheme: () => void;
  setPalette: (palette: DemoPalette) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  palette: 'blueprint',
  toggleTheme: () => {},
  setPalette: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [palette, setPaletteState] = useState<DemoPalette>('blueprint');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('venture_theme');
    const initialTheme: ThemeMode = savedTheme === 'dark' ? 'dark' : 'light';
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);

    const params = new URLSearchParams(window.location.search);
    const urlDemo = params.get('demo');
    const savedPalette = window.localStorage.getItem('venture_palette');

    const initialPalette: DemoPalette =
      urlDemo === '2' || urlDemo === 'steel' || savedPalette === 'architectural'
        ? 'architectural'
        : 'blueprint';

    if (urlDemo === '1' || urlDemo === 'navy') {
      setPaletteState('blueprint');
      document.documentElement.setAttribute('data-palette', 'blueprint');
      window.localStorage.setItem('venture_palette', 'blueprint');
    } else {
      setPaletteState(initialPalette);
      document.documentElement.setAttribute('data-palette', initialPalette);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      window.localStorage.setItem('venture_theme', next);
      return next;
    });
  };

  const setPalette = (nextPalette: DemoPalette) => {
    setPaletteState(nextPalette);
    document.documentElement.setAttribute('data-palette', nextPalette);
    window.localStorage.setItem('venture_palette', nextPalette);
  };

  return (
    <ThemeContext.Provider value={{ theme, palette, toggleTheme, setPalette }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
