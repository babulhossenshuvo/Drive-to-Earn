import { useState, useMemo, ReactNode, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { getTheme } from '@/styles/theme';
import { useTranslation } from 'react-i18next';
import rtlPlugin from 'stylis-plugin-rtl';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import { ThemeContext, ThemeMode, Language } from './ThemeContext';

// Create emotion cache for RTL
const cacheRtl = createCache({
    key: 'muirtl',
    stylisPlugins: [prefixer, rtlPlugin],
});

const cacheLtr = createCache({
    key: 'muiltr',
});

export const AppThemeProvider = ({ children }: { children: ReactNode }) => {
    const { i18n } = useTranslation();

    const [mode, setMode] = useState<ThemeMode>(() => {
        const savedMode = localStorage.getItem('themeMode');
        return (savedMode as ThemeMode) || 'light';
    });

    const [language, setLanguageState] = useState<Language>(() => {
        return (localStorage.getItem('language') as Language) || (i18n.language as Language) || 'en';
    });

    useEffect(() => {
        const dir = language === 'ar' ? 'rtl' : 'ltr';
        document.dir = dir;
        document.documentElement.lang = language;
    }, [language]);

    const toggleTheme = () => {
        setMode((prevMode) => {
            const newMode = prevMode === 'light' ? 'dark' : 'light';
            localStorage.setItem('themeMode', newMode);
            return newMode;
        });
    };

    const setLanguage = (lang: Language) => {
        i18n.changeLanguage(lang);
        setLanguageState(lang);
        localStorage.setItem('language', lang);
    };

    const theme = useMemo(() => getTheme(mode, language === 'ar' ? 'rtl' : 'ltr'), [mode, language]);

    return (
        <ThemeContext.Provider value={{ mode, language, toggleTheme, setLanguage }}>
            <CacheProvider value={language === 'ar' ? cacheRtl : cacheLtr}>
                <MuiThemeProvider theme={theme}>
                    <CssBaseline />
                    {children}
                </MuiThemeProvider>
            </CacheProvider>
        </ThemeContext.Provider>
    );
};
