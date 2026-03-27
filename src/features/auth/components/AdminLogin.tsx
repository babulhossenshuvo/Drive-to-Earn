import { Box, Paper, Typography, TextField, Button, Stack, Container, Avatar, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/app/hooks';
import { setCredentials } from '@/features/auth/slices/authSlice';

const AdminLogin = () => {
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
                bgcolor: isLight ? '#f1f5f9' : '#020617',
                backgroundImage: isLight
                    ? 'radial-gradient(circle at 50% 50%, #ffffff 0%, #f1f5f9 100%)'
                    : 'radial-gradient(circle at 50% 50%, #0f172a 0%, #020617 100%)',
                transition: 'all 0.3s ease'
            }}
        >
            <Container maxWidth="xs">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Paper
                        elevation={0}
                        sx={{
                            p: 5,
                            borderRadius: 4,
                            textAlign: 'center',
                            bgcolor: isLight ? 'background.paper' : 'rgba(15, 23, 42, 0.8)',
                            backdropFilter: 'blur(10px)',
                            border: `1px solid ${isLight ? theme.palette.divider : 'rgba(255,255,255,0.1)'}`,
                            color: 'text.primary',
                            boxShadow: isLight ? '0 10px 30px rgba(0,0,0,0.05)' : '0 20px 60px rgba(0,0,0,0.5)'
                        }}
                    >
                        <Avatar sx={{
                            mx: 'auto',
                            mb: 3,
                            width: 64,
                            height: 64,
                            bgcolor: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(16, 185, 129, 0.1)',
                            color: 'secondary.main',
                            border: `1px solid ${isLight ? theme.palette.divider : 'rgba(16, 185, 129, 0.2)'}`
                        }}>
                            <Lock size={32} />
                        </Avatar>

                        <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, letterSpacing: '-0.04em' }}>
                            {t('auth.adminTitle')}
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 5, opacity: 0.7, fontWeight: 500 }}>
                            {t('auth.adminSubtitle')}
                        </Typography>

                        <Stack spacing={3}>
                            <TextField
                                fullWidth
                                label={t('auth.adminId')}
                                variant="outlined"
                                InputProps={{ sx: { borderRadius: 3 } }}
                            />
                            <TextField
                                fullWidth
                                label={t('auth.securityKey')}
                                type="password"
                                variant="outlined"
                                InputProps={{ sx: { borderRadius: 3 } }}
                            />
                            <Button
                                variant="contained"
                                color="secondary"
                                size="large"
                                fullWidth
                                sx={{
                                    py: 2,
                                    borderRadius: 3,
                                    fontWeight: 800,
                                    fontSize: '1rem',
                                    boxShadow: '0 8px 24px rgba(16, 185, 129, 0.25)',
                                    '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 12px 32px rgba(16, 185, 129, 0.35)' }
                                }}
                                onClick={() => {
                                    dispatch(setCredentials({
                                        user: { id: '0', email: 'admin@d2earn.io', role: 'admin', status: 'active' },
                                        token: 'mock-token'
                                    }));
                                    navigate('/admin');
                                }}
                            >
                                {t('auth.accessTerminal')}
                            </Button>
                        </Stack>

                        <Box sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: 'center', opacity: 0.6 }}>
                            <ShieldCheck size={16} />
                            <Typography variant="caption" sx={{ fontWeight: 700 }}>{t('auth.mfa')}</Typography>
                        </Box>
                    </Paper>
                </motion.div>
            </Container>
        </Box>
    );
};

export default AdminLogin;
