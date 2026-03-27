import { createTheme, ThemeOptions, Direction } from '@mui/material/styles';

declare module '@mui/material/styles' {
    interface Palette {
        accent: Palette['primary'];
        glass: {
            main: string;
            light: string;
            dark: string;
            border: string;
        };
        trust: Palette['primary'];
        premium: Palette['primary'];
    }
    interface PaletteOptions {
        accent?: PaletteOptions['primary'];
        glass?: {
            main?: string;
            light?: string;
            dark?: string;
            border?: string;
        };
        trust?: PaletteOptions['primary'];
        premium?: PaletteOptions['primary'];
    }
}

export const getTheme = (mode: 'light' | 'dark', direction: Direction = 'ltr') => {
    const isLight = mode === 'light';

    const themeOptions: ThemeOptions = {
        direction,
        palette: {
            mode,
            primary: {
                main: isLight ? '#0f172a' : '#f8fafc',
                light: isLight ? '#1e293b' : '#ffffff',
                dark: isLight ? '#020617' : '#94a3b8',
            },
            secondary: {
                main: '#2563eb', // Royal Blue
                light: '#60a5fa',
                dark: '#1d4ed8',
                contrastText: '#ffffff'
            },
            accent: {
                main: '#d4af37', // Refined UAE Gold
            },
            trust: {
                main: '#3b82f6', // Bright Trust Blue
            },
            premium: {
                main: '#c2a35d', // UAE Gold
                light: '#d4af37',
                dark: '#996515',
            },
            glass: {
                main: isLight ? 'rgba(255, 255, 255, 0.7)' : 'rgba(2, 6, 23, 0.7)',
                light: isLight ? 'rgba(248, 250, 252, 0.4)' : 'rgba(15, 23, 42, 0.4)',
                dark: isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.9)',
                border: isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.05)',
            },
            background: {
                default: isLight ? '#f3f4f6' : '#020617',
                paper: isLight ? '#ffffff' : '#0a0a0f',
            },
            text: {
                primary: isLight ? '#0f172a' : '#f8fafc',
                secondary: isLight ? '#64748b' : '#94a3b8',
            },
            divider: isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)',
        },
        typography: {
            fontFamily: '"Outfit", "Inter", "system-ui", sans-serif',
            h1: { fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.1 },
            h2: { fontSize: '2.75rem', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.2 },
            h3: { fontSize: '2.25rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2 },
            h4: { fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em' },
            h5: { fontSize: '1.25rem', fontWeight: 700 },
            h6: { fontSize: '1rem', fontWeight: 700 },
            subtitle1: { fontWeight: 500, lineHeight: 1.5 },
            body1: { fontSize: '1rem', lineHeight: 1.6 },
            body2: { fontSize: '0.875rem', lineHeight: 1.6 },
            button: { textTransform: 'none', fontWeight: 800, letterSpacing: '0.01em' },
        },
        shape: {
            borderRadius: 8,
        },
        shadows: [
            'none',
            '0 2px 4px rgba(0,0,0,0.02)',
            '0 4px 6px rgba(0,0,0,0.02)',
            '0 4px 12px rgba(0,0,0,0.03)',
            '0 4px 20px rgba(0,0,0,0.04)',
            '0 10px 30px rgba(0,0,0,0.05)',
            '0 12px 40px rgba(0,0,0,0.06)',
            '0 15px 50px rgba(0,0,0,0.07)',
            ...Array(17).fill('none'), // Fill missing ones
        ] as any,
        components: {
            MuiCssBaseline: {
                styleOverrides: {
                    body: {
                        scrollbarWidth: 'thin',
                        '&::-webkit-scrollbar': {
                            width: '8px',
                            height: '8px',
                        },
                        '&::-webkit-scrollbar-thumb': {
                            backgroundColor: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)',
                            borderRadius: '10px',
                        },
                    },
                },
            },
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 14,
                        padding: '12px 28px',
                        fontSize: '0.95rem',
                        boxShadow: 'none',
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: isLight ? '0 10px 25px rgba(37, 99, 235, 0.15)' : '0 10px 25px rgba(0,0,0,0.5)',
                        },
                        '&:active': {
                            transform: 'translateY(0)',
                        },
                    },
                    containedSecondary: {
                        background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                        }
                    }
                },
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: 'none',
                        border: isLight ? '1px solid #f1f5f9' : '1px solid rgba(255,255,255,0.05)',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&.MuiPaper-outlined': {
                            borderColor: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.05)',
                        }
                    },
                    elevation1: {
                        boxShadow: isLight ? '0 10px 30px rgba(0, 0, 0, 0.02)' : '0 10px 40px rgba(0, 0, 0, 0.3)',
                    }
                },
            },
            MuiCard: {
                styleOverrides: {
                    root: {
                        borderRadius: 24,
                        overflow: 'visible'
                    }
                }
            },
            MuiAppBar: {
                styleOverrides: {
                    root: {
                        backgroundColor: isLight ? 'rgba(255,255,255,0.8)' : 'rgba(2, 6, 23, 0.8)',
                        backdropFilter: 'blur(12px)',
                        color: isLight ? '#0f172a' : '#f8fafc',
                        borderBottom: `1px solid ${isLight ? '#f1f5f9' : 'rgba(255,255,255,0.05)'}`,
                        backgroundImage: 'none',
                    }
                }
            },
            MuiTextField: {
                styleOverrides: {
                    root: {
                        '& .MuiOutlinedInput-root': {
                            borderRadius: 16,
                            transition: 'all 0.2s ease',
                            backgroundColor: isLight ? '#ffffff' : 'rgba(255,255,255,0.02)',
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: mode === 'light' ? '#2563eb' : '#60a5fa',
                            },
                        },
                    },
                },
            },
            MuiDrawer: {
                styleOverrides: {
                    paper: {
                        border: 'none',
                        backgroundColor: isLight ? '#ffffff' : '#0a0a0f',
                        backgroundImage: 'none',
                    }
                }
            },
            MuiTableCell: {
                styleOverrides: {
                    root: {
                        borderBottom: `1px solid ${isLight ? '#f1f5f9' : 'rgba(255,255,255,0.05)'}`,
                        padding: '20px 16px',
                    },
                    head: {
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        fontSize: '0.75rem',
                        letterSpacing: '0.05em',
                        color: isLight ? '#64748b' : '#94a3b8',
                    }
                }
            },
            MuiChip: {
                styleOverrides: {
                    root: {
                        borderRadius: 10,
                        fontWeight: 800,
                        fontSize: '0.75rem',
                    },
                    filledSecondary: {
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        color: '#2563eb',
                        '&:hover': {
                            backgroundColor: 'rgba(37, 99, 235, 0.2)',
                        }
                    }
                }
            }
        },
    };

    return createTheme(themeOptions);
};

export default getTheme('light');
