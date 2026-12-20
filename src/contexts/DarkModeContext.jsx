'use client';
import React, { createContext, useState } from 'react';

export const DarkModeContext = createContext();

export const DarkModeProvider = ({ children }) => {
  // Default to false for SSR, update after mount
  const [darkMode, setDarkMode] = useState(false);
  const hasMountedRef = React.useRef(false);

  // On mount, check localStorage and system preference without clobbering pre-paint theme
  React.useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme');
    const isDark = savedTheme
      ? savedTheme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(isDark);
    hasMountedRef.current = true;
  }, []);

  // Update localStorage and document class only after initial hydration sync
  React.useEffect(() => {
    if (!hasMountedRef.current) return;
    if (darkMode) {
      document.documentElement.classList.add('dark');
      window.localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      window.localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const value = {
    darkMode,
    toggleDarkMode,
  };

  return (
    <DarkModeContext.Provider value={value}>
      {children}
    </DarkModeContext.Provider>
  );
};