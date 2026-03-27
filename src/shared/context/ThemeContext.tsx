import { createContext, useContext } from 'react';

export type ThemeMode = 'light' | 'dark';
export type Language = 'en' | 'ar';

export interface ThemeContextType {
    mode: ThemeMode;
    language: Language;
    toggleTheme: () => void;
    setLanguage: (lang: Language) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
    mode: 'light',
    language: 'en',
    toggleTheme: () => { },
    setLanguage: () => { },
});

export const useThemeContext = () => useContext(ThemeContext);
