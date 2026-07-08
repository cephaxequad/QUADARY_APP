import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

// Define the structure of our context data
interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: (value: boolean) => Promise<void>;
  themeStyles: typeof lightTheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Define dark and light style color values
export const lightTheme = {
  background: "#F5F7FA",
  primaryBackground: "#2563EB", // Blue for home headers
  cardBackground: "#FFFFFF",
  text: "#111827",
  subText: "#6B7280",
  heading: "#111827",
  border: "#E5E7EB",
};

export const darkTheme = {
  background: "#111827",
  primaryBackground: "#1E3A8A", // Darker blue for headers
  cardBackground: "#1F2937",
  text: "#F9FAFB",
  subText: "#9CA3AF",
  heading: "#FFFFFF",
  border: "#374151",
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load user preference when the app starts up
  useEffect(() => {
    async function loadTheme() {
      try {
        const storedTheme = await AsyncStorage.getItem("@quadary_dark_mode");
        if (storedTheme !== null) {
          setIsDarkMode(JSON.parse(storedTheme));
        }
      } catch (error) {
        console.error("Failed to load theme preference", error);
      }
    }
    loadTheme();
  }, []);

  // Function to switch theme state globally and store it
  const toggleTheme = async (value: boolean) => {
    setIsDarkMode(value);
    try {
      await AsyncStorage.setItem("@quadary_dark_mode", JSON.stringify(value));
    } catch (error) {
      console.error("Failed to save theme preference", error);
    }
  };

  const themeStyles = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, themeStyles }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook to consume the theme configurations easily in any screen
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
