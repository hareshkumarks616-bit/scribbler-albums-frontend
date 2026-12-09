import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const ThemeContextProvider = ({ children }) => {
  // Read the saved mode, default to light if nothing is set
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('themeMode') === 'dark'
  );

  const toggleTheme = () => {
    const newMode = !isDarkMode ? 'dark' : 'light';
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('themeMode', newMode);
    
    // Instantly reload to apply the Mantis theme globally
    window.location.reload(); 
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => useContext(ThemeContext);