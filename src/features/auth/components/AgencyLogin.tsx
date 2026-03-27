import { Box, Paper, Typography, TextField, Button, Stack, Container, Grid, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BarChart3, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/app/hooks';
import { setCredentials } from '@/features/auth/slices/authSlice';

const AgencyLogin = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isLight = theme.palette.mode === 'light';
    const isRtl = i18n.language === 'ar';

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default', direction: isRtl ? 'rtl' : 'ltr' }}>
            {/* Left Side: Brand/Visual */}
            <Grid container>
                <Grid item xs={12} md={6} sx={{
                    display: { xs: 'none', md: 'flex' },
                    bgcolor: 'trust.main', // Use new trust blue
                    background: theme.palette.trust ? `linear-gradient(135deg, ${theme.palette.trust.main} 0%, ${theme.palette.trust.dark} 100%)` : 'primary.main',
                    color: 'white',
                    p: 8,
                    flexDirection: 'column',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRight: 'none',
                    borderInlineEnd: isLight ? 'none' : `1px solid ${theme.palette.divider}`,
                    transition: 'background-color 0.3s ease'
                }}>
                    {/* Glowing Orbs */}
                    <Box sx={{ position: 'absolute', top: -100, left: -100, width: 400, height: 400, bgcolor: 'premium.main', filter: 'blur(120px)', opacity: 0.2 }} />
                    <Box sx={{ position: 'absolute', bottom: -50, right: -50, width: 300, height: 300, bgcolor: 'secondary.main', filter: 'blur(100px)', opacity: 0.2 }} />

                    <motion.div
                        initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <BarChart3 size={64} style={{ marginBottom: 32, color: theme.palette.premium ? theme.palette.premium.main : '#fbbf24' }} />
                        <Typography variant="h2" sx={{ fontWeight: 900, mb: 3, lineHeight: 1.1, textAlign: 'start' }}>
                            {t('auth.agencyTitle')}
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 400, opacity: 0.8, maxWidth: 500, lineHeight: 1.6, textAlign: 'start' }}>
                            {t('auth.agencySubtitle')}
                        </Typography>

                        <Stack direction="row" spacing={4} sx={{ mt: 8 }}>
                            <Box>
                                <Typography variant="h4" sx={{ fontWeight: 900, color: 'premium.main', textAlign: 'start' }}>1.2M+</Typography>
                                <Typography variant="body2" sx={{ opacity: 0.8, fontWeight: 600, textAlign: 'start' }}>{t('auth.dailyImpressions')}</Typography>
                            </Box>
                            <Box>
                                <Typography variant="h4" sx={{ fontWeight: 900, color: 'premium.main', textAlign: 'start' }}>98%</Typography>
                                <Typography variant="body2" sx={{ opacity: 0.8, fontWeight: 600, textAlign: 'start' }}>{t('auth.campaignAccuracy')}</Typography>
                            </Box>
                        </Stack>
                    </motion.div>
                </Grid>

                {/* Right Side: Login Form */}
                <Grid item xs={12} md={6} sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'background.default'
                }}>
                    <Container maxWidth="xs">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Box sx={{ mb: 4, display: { xs: 'block', md: 'none' }, textAlign: 'center' }}>
                                <Typography variant="h4" sx={{ fontWeight: 900, color: 'text.primary' }}>
                                    Agency<Box component="span" sx={{ color: 'secondary.main' }}>Portal</Box>
                                </Typography>
                            </Box>

                            <Paper sx={{
                                p: 5,
                                borderRadius: 6,
                                bgcolor: 'background.paper',
                                border: `1px solid ${theme.palette.divider}`,
                                boxShadow: isLight ? '0 4px 24px rgba(0,0,0,0.04)' : '0 20px 60px rgba(0,0,0,0.3)',
                                textAlign: 'center'
                            }}>
                                <Typography variant="h4" gutterBottom sx={{ fontWeight: 900 }}>{t('auth.businessSignIn')}</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>
                                    {t('auth.agencyLoginDesc')}
                                </Typography>

                                <Stack spacing={3}>
                                    <TextField
                                        fullWidth
                                        label={t('auth.corporateEmail')}
                                        variant="outlined"
                                        placeholder="analytics@agency.com"
                                        InputProps={{ sx: { borderRadius: 3 } }}
                                    />
                                    <TextField
                                        fullWidth
                                        label={t('auth.password')}
                                        type="password"
                                        variant="outlined"
                                        InputProps={{ sx: { borderRadius: 3 } }}
                                    />
                                    <Button
                                        variant="contained"
                                        size="large"
                                        fullWidth
                                        sx={{
                                            py: 2,
                                            borderRadius: 3,
                                            fontWeight: 800,
                                            fontSize: '1.1rem',
                                            bgcolor: 'trust.main', // Trust blue button
                                            color: 'white',
                                            boxShadow: isLight ? '0 10px 20px rgba(37, 99, 235, 0.2)' : '0 10px 30px rgba(37, 99, 235, 0.4)',
                                            '&:hover': { bgcolor: 'trust.dark', transform: 'translateY(-2px)', boxShadow: '0 15px 30px rgba(37, 99, 235, 0.3)' }
                                        }}
                                        onClick={() => {
                                            dispatch(setCredentials({
                                                user: { id: '1', email: 'analytics@agency.com', role: 'agency', status: 'active' },
                                                token: 'mock-token'
                                            }));
                                            navigate('/agency');
                                        }}
                                    >
                                        {t('auth.authorizeAccess')}
                                    </Button>
                                </Stack>

                                <Box sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: 'center' }}>
                                    <ShieldCheck size={18} style={{ color: '#3b82f6' }} />
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        {t('auth.securityEnabled')}
                                    </Typography>
                                </Box>
                            </Paper>
                        </motion.div>
                    </Container>
                </Grid>
            </Grid>
        </Box>
    );
};

export default AgencyLogin;
