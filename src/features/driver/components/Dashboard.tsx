import React from 'react';
import {
    Grid,
    Paper,
    Typography,
    Box,
    Stack,
    Button,
    Chip,
    useTheme,
    Avatar,
    Divider,
    LinearProgress
} from '@mui/material';
import {
    DollarSign,
    Navigation,
    Award,
    Settings,
    Zap,
    TrendingUp,
    ShieldCheck,
    Clock,
    ChevronRight,
    Map,
    AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import { useNavigate } from 'react-router-dom';

const DriverDashboard = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isLight = theme.palette.mode === 'light';
    const isRtl = i18n.language === 'ar';

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <Box sx={{ direction: isRtl ? 'rtl' : 'ltr' }}>
            {/* Verification Alert */}
            <Paper sx={{ mb: 4, p: 2, bgcolor: 'warning.light', color: 'warning.contrastText', borderRadius: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <AlertCircle size={20} />
                    <Typography variant="body2" sx={{ fontWeight: 800 }}>Your account is not yet verified. Complete your profile to unlock premium campaigns.</Typography>
                </Stack>
                <Button size="small" variant="contained" color="secondary" onClick={() => navigate('/driver/profile')} sx={{ borderRadius: 2, fontWeight: 900 }}>Verify Now</Button>
            </Paper>

            {/* Header with Driver Profile Summary */}
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, letterSpacing: '-0.04em' }}>
                        {t('common.welcome')}, <Box component="span" sx={{ color: 'secondary.main' }}>Ahmed</Box>
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Chip
                            icon={<Zap size={14} />}
                            label="System Ready"
                            size="small"
                            sx={{ bgcolor: 'success.main', color: 'white', fontWeight: 900 }}
                        />
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>ID: #DXB-9982</Typography>
                    </Stack>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button variant="outlined" startIcon={<Settings size={18} />} sx={{ borderRadius: 2, fontWeight: 700 }} onClick={() => navigate('/driver/profile')}>{t('common.settings')}</Button>
                    <Button variant="contained" color="secondary" startIcon={<Navigation size={18} />} sx={{ borderRadius: 2, px: 3, fontWeight: 900, boxShadow: '0 8px 20px rgba(37, 99, 235, 0.2)' }}>{t('driver.startTrip')}</Button>
                </Stack>
            </Box>

            <motion.div variants={container} initial="hidden" animate="show">
                <Grid container spacing={4}>
                    {/* Real-time Tracking Panel */}
                    <Grid item xs={12} lg={8}>
                        <motion.div variants={item}>
                            <Paper sx={{
                                p: 0,
                                overflow: 'hidden',
                                height: { xs: 500, lg: 650 },
                                position: 'relative',
                                borderRadius: 4,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: isLight ? '#f1f5f9' : '#020617',
                                backgroundImage: `url("https://images.unsplash.com/photo-1582470653947-3fc063d78214?auto=format&fit=crop&q=80")`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    inset: 0,
                                    bgcolor: isLight ? 'rgba(255,255,255,0.7)' : 'rgba(2, 6, 23, 0.8)',
                                    backdropFilter: 'blur(4px)'
                                }
                            }}>
                                <Box sx={{ position: 'relative', zIndex: 1, height: '100%', p: 4 }}>
                                    {/* Glassmorphism Header Overlay */}
                                    <Box sx={{
                                        p: 3,
                                        borderRadius: 3,
                                        bgcolor: isLight ? 'rgba(255,255,255,0.8)' : 'rgba(15, 23, 42, 0.8)',
                                        backdropFilter: 'blur(20px)',
                                        border: `1px solid ${theme.palette.divider}`,
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                                    }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                                            <Box>
                                                <Typography variant="caption" sx={{ fontWeight: 800, opacity: 0.6, display: 'block' }}>CURRENT CAMPAIGN</Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 900 }}>Emirates Airlines Global Expo</Typography>
                                            </Box>
                                            <Chip label="ONLINE" sx={{ bgcolor: 'secondary.main', color: 'white', fontWeight: 900, borderRadius: 1.5 }} />
                                        </Stack>
                                    </Box>

                                    {/* Tracking Center Visual */}
                                    <Box sx={{ height: '70%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Stack alignItems="center" spacing={2}>
                                            <Box sx={{ position: 'relative' }}>
                                                <motion.div
                                                    animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                                                    transition={{ duration: 3, repeat: Infinity }}
                                                    style={{ position: 'absolute', top: -30, left: -30, width: 124, height: 124, borderRadius: '50%', background: theme.palette.secondary.main }}
                                                />
                                                <Avatar sx={{ width: 64, height: 64, bgcolor: 'secondary.main', border: '4px solid white', boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}>
                                                    <Navigation size={32} />
                                                </Avatar>
                                            </Box>
                                            <Typography variant="h6" sx={{ fontWeight: 800 }}>Dubai Marina Corridor</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>Active Heatmap: Downtown, SZR, JLT</Typography>
                                        </Stack>
                                    </Box>

                                    {/* Bottom Metrics Bar */}
                                    <Box sx={{ position: 'absolute', bottom: 30, left: 30, right: 30 }}>
                                        <Stack direction="row" spacing={3}>
                                            <Paper sx={{ flex: 1, p: 2, borderRadius: 2, bgcolor: 'background.paper', border: `1px solid ${theme.palette.divider}` }}>
                                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block' }}>Trip Income</Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 900 }}>45.00 AED</Typography>
                                            </Paper>
                                            <Paper sx={{ flex: 1, p: 2, borderRadius: 2, bgcolor: 'background.paper', border: `1px solid ${theme.palette.divider}` }}>
                                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block' }}>Impr. Count</Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 900 }}>1,240</Typography>
                                            </Paper>
                                            <Paper sx={{ flex: 1, p: 2, borderRadius: 2, bgcolor: 'background.paper', border: `1px solid ${theme.palette.divider}` }}>
                                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block' }}>Accuracy</Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 900, color: 'success.main' }}>98%</Typography>
                                            </Paper>
                                        </Stack>
                                    </Box>
                                </Box>
                            </Paper>
                        </motion.div>
                    </Grid>

                    {/* Earnings & Performance Side Panel */}
                    <Grid item xs={12} lg={4}>
                        <Stack spacing={4}>
                            <motion.div variants={item}>
                                <Paper sx={{
                                    p: 4,
                                    borderRadius: 4,
                                    bgcolor: 'secondary.main',
                                    color: 'white',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    <Box sx={{ position: 'absolute', top: -30, right: -30, opacity: 0.1 }}><DollarSign size={180} /></Box>
                                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
                                        <Box sx={{ p: 1.5, bgcolor: 'rgba(255,255,255,0.2)', borderRadius: 3 }}><TrendingUp size={24} /></Box>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>Platform Earnings</Typography>
                                    </Stack>
                                    <Typography variant="h2" sx={{ fontWeight: 900, mb: 1, letterSpacing: '-0.02em' }}>12,840.00</Typography>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <Chip label="+AED 1,200 this week" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 900, borderRadius: 1.5 }} />
                                    </Stack>
                                    <Divider sx={{ my: 4, opacity: 0.2 }} />
                                    <Button fullWidth endIcon={<ChevronRight size={18} />} sx={{ color: 'white', fontWeight: 800, justifyContent: 'space-between', p: 0 }}>Payout Details</Button>
                                </Paper>
                            </motion.div>

                            <motion.div variants={item}>
                                <Paper sx={{ p: 4, borderRadius: 4, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>Fleet Standing</Typography>
                                        <Award color={theme.palette.accent?.main || '#f59e0b'} size={28} />
                                    </Stack>

                                    <Stack spacing={3}>
                                        <Box>
                                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1.5 }}>
                                                <Typography variant="body2" sx={{ fontWeight: 700 }}>Driver Performance Score</Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 900, color: 'secondary.main' }}>9.4/10</Typography>
                                            </Stack>
                                            <LinearProgress
                                                variant="determinate"
                                                value={94}
                                                sx={{ height: 10, borderRadius: 5, bgcolor: 'rgba(0,0,0,0.05)', '& .MuiLinearProgress-bar': { bgcolor: 'secondary.main' } }}
                                            />
                                        </Box>

                                        <Box sx={{ p: 3, borderRadius: 4, bgcolor: 'background.default', border: `1px solid ${theme.palette.divider}` }}>
                                            <Stack direction="row" spacing={2} alignItems="center">
                                                <ShieldCheck size={20} color={theme.palette.success.main} />
                                                <Box>
                                                    <Typography variant="body2" sx={{ fontWeight: 800 }}>Elite Tier Status</Typography>
                                                    <Typography variant="caption" color="text.secondary">You are in the top 5% of monthly earners.</Typography>
                                                </Box>
                                            </Stack>
                                        </Box>

                                        <Stack direction="row" spacing={2}>
                                            <Paper elevation={0} sx={{ flex: 1, p: 2.5, borderRadius: 4, border: `1px solid ${theme.palette.divider}`, textAlign: 'center' }}>
                                                <Clock size={20} style={{ margin: '0 auto 8px', opacity: 0.5 }} />
                                                <Typography variant="h6" sx={{ fontWeight: 900 }}>142</Typography>
                                                <Typography variant="caption" color="text.secondary">Active Hours</Typography>
                                            </Paper>
                                            <Paper elevation={0} sx={{ flex: 1, p: 2.5, borderRadius: 4, border: `1px solid ${theme.palette.divider}`, textAlign: 'center' }}>
                                                <Map size={20} style={{ margin: '0 auto 8px', opacity: 0.5 }} />
                                                <Typography variant="h6" sx={{ fontWeight: 900 }}>2.4k</Typography>
                                                <Typography variant="caption" color="text.secondary">Miles Driven</Typography>
                                            </Paper>
                                        </Stack>
                                    </Stack>
                                </Paper>
                            </motion.div>
                        </Stack>
                    </Grid>
                </Grid>
            </motion.div>
        </Box>
    );
};

export default DriverDashboard;
