import { Box, Paper, Typography, TextField, Button, Stack, Container, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/app/hooks';
import { setCredentials } from '@/features/auth/slices/authSlice';
import SocialAuth from './SocialAuth';

const DriverLogin = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const theme = useTheme();
    const { t } = useTranslation();
    const isLight = theme.palette.mode === 'light';

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isLight
                    ? 'linear-gradient(180deg, #2563eb 0%, #1d4ed8 100%)'
                    : 'linear-gradient(180deg, #020617 0%, #1e3a8a 100%)',
                px: 2,
                transition: 'background 0.3s ease'
            }}
        >
            <Container maxWidth="xs">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Paper
                        elevation={24}
                        sx={{
                            p: 4,
                            borderRadius: 6,
                            textAlign: 'center',
                            bgcolor: 'background.paper',
                            border: `1px solid ${theme.palette.divider}`,
                            boxShadow: isLight ? '0 20px 40px rgba(0,0,0,0.1)' : '0 20px 60px rgba(0,0,0,0.5)'
                        }}
                    >
                        <Box sx={{
                            mb: 3,
                            display: 'inline-flex',
                            p: 2,
                            bgcolor: isLight ? 'secondary.light' : 'rgba(37, 99, 235, 0.1)',
                            borderRadius: '50%',
                            color: 'secondary.main'
                        }}>
                            <Car size={40} />
                        </Box>
                        <Typography variant="h4" gutterBottom sx={{ fontWeight: 900, color: 'text.primary' }}>
                            {t('auth.driverTitle')}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>
                            {t('auth.driverSubtitle')}
                        </Typography>

                        <Stack spacing={2.5}>
                            <TextField
                                fullWidth
                                label={t('auth.phone')}
                                variant="filled"
                                placeholder="+971 00 000 0000"
                                InputProps={{ disableUnderline: true, sx: { borderRadius: 3, bgcolor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)' } }}
                            />
                            <TextField
                                fullWidth
                                label={t('auth.accessCode')}
                                type="password"
                                variant="filled"
                                InputProps={{ disableUnderline: true, sx: { borderRadius: 3, bgcolor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)' } }}
                            />
                            <Button
                                variant="contained"
                                color="secondary"
                                size="large"
                                fullWidth
                                sx={{
                                    py: 2,
                                    borderRadius: 3,
                                    fontSize: '1.1rem',
                                    fontWeight: 800,
                                    boxShadow: '0 8px 16px rgba(37, 99, 235, 0.3)',
                                    '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 12px 24px rgba(37, 99, 235, 0.4)' }
                                }}
                                onClick={() => {
                                    dispatch(setCredentials({
                                        user: { id: '2', email: 'driver@d2earn.ae', role: 'driver', status: 'active' },
                                        token: 'mock-token'
                                    }));
                                    navigate('/driver');
                                }}
                            >
                                {t('auth.signIn')}
                            </Button>
                        </Stack>

                        <SocialAuth />

                        <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
                            {t('auth.joinFleet')} <Box component="span" sx={{ color: 'secondary.main', fontWeight: 800, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>{t('auth.applyHere')}</Box>
                        </Typography>
                    </Paper>
                </motion.div>
            </Container>
        </Box>
    );
};

export default DriverLogin;
