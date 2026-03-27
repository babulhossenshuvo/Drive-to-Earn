import React from 'react';
import { Box, Button, Divider, Stack, Typography, useTheme } from '@mui/material';
import { Facebook, Apple } from 'lucide-react';

const GoogleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.85 0-5.27-1.92-6.13-4.51H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.87 14.13c-.22-.67-.35-1.39-.35-2.13s.13-1.46.35-2.13V7.03H2.18c-.77 1.58-1.21 3.35-1.21 5.22s.44 3.64 1.21 5.22l3.69-2.84z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.03l3.69 2.84c.86-2.59 3.28-4.51 6.13-4.51z" fill="#EA4335" />
    </svg>
);

const SocialAuth = () => {
    const theme = useTheme();
    const isLight = theme.palette.mode === 'light';

    return (
        <Box sx={{ mt: 4 }}>
            <Divider sx={{ mb: 3 }}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Or continue with
                </Typography>
            </Divider>

            <Stack direction="row" spacing={2}>
                <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<GoogleIcon />}
                    sx={{
                        borderRadius: 3,
                        py: 1.5,
                        borderColor: theme.palette.divider,
                        color: 'text.primary',
                        fontWeight: 700,
                        '&:hover': {
                            bgcolor: isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)',
                            borderColor: theme.palette.secondary.main
                        }
                    }}
                >
                    Google
                </Button>
                <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Facebook size={20} color="#1877F2" />}
                    sx={{
                        borderRadius: 3,
                        py: 1.5,
                        borderColor: theme.palette.divider,
                        color: 'text.primary',
                        fontWeight: 700,
                        '&:hover': {
                            bgcolor: isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)',
                            borderColor: theme.palette.secondary.main
                        }
                    }}
                >
                    Facebook
                </Button>
            </Stack>

            <Button
                fullWidth
                variant="contained"
                startIcon={<Apple size={20} />}
                sx={{
                    mt: 2,
                    borderRadius: 3,
                    py: 1.5,
                    bgcolor: isLight ? '#000000' : '#ffffff',
                    color: isLight ? '#ffffff' : '#000000',
                    fontWeight: 700,
                    '&:hover': {
                        bgcolor: isLight ? '#1a1a1a' : '#f8fafc',
                        transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.2s ease'
                }}
            >
                Continue with Apple
            </Button>
        </Box>
    );
};

export default SocialAuth;
