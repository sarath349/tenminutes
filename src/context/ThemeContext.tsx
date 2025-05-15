import React, { createContext, useState, useContext } from 'react';

// Define default theme colors
const lightTheme = {
  background: '#FFFFFF',
  text: '#000000',
  secondaryBackground: '#f9f9f9',
  border: '#eee',
  cardBackground: '#f9f9f9',
};

const darkTheme = {
  background: '#121212',
  text: '#FFFFFF',
  secondaryBackground: '#1E1E1E',
  border: '#333333',
  cardBackground: '#1E1E1E',
};

// Create the Theme Context
const ThemeContext = createContext();

// Theme Provider component
export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('Light');
  const [themeColors, setThemeColors] = useState(lightTheme);

  // Function to change theme
  const changeTheme = (themeName) => {
    if (themeName === 'Dark') {
      setThemeColors(darkTheme);
    } else {
      setThemeColors(lightTheme);
    }
    setCurrentTheme(themeName);
  };

  return (
    <ThemeContext.Provider value={{ themeColors, currentTheme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use the theme context
export const useTheme = () => useContext(ThemeContext);

export default ThemeContext;