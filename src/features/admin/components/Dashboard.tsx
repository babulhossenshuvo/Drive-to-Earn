import { Grid, Paper, Typography, Box, Stack, Button, Chip, Avatar, useTheme, LinearProgress, Divider } from '@mui/material';
import { ShieldAlert, UserCheck, Activity, ArrowRight, Terminal, ShieldCheck, Globe, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const revenueData = [
    { month: 'Jan', amount: 45000 },
    { month: 'Feb', amount: 52000 },
    { month: 'Mar', amount: 48000 },
    { month: 'Apr', amount: 61000 },
    { month: 'May', amount: 55000 },
    { month: 'Jun', amount: 67000 },
];

const AdminDashboard = () => {
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isLight = theme.palette.mode === 'light';
    const isRtl = i18n.language === 'ar';

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <Box sx={{ direction: isRtl ? 'rtl' : 'ltr' }}>
            {/* Header Section */}
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 900, textAlign: 'start', letterSpacing: '-0.04em', mb: 1 }}>
                        {t('admin.title')}
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.5, bgcolor: 'success.light', color: 'success.contrastText', borderRadius: 2 }}>
                            <ShieldCheck size={14} />
                            <Typography variant="caption" sx={{ fontWeight: 900 }}>SYSTEM SECURE</Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                            Global Infrastructure Node: DXB-01
                        </Typography>
                    </Stack>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<Terminal size={18} />}
                        sx={{ borderRadius: 3, fontWeight: 700, px: 3 }}
                    >
                        Console
                    </Button>
                    <Button
                        variant="contained"
                        color="secondary"
                        sx={{
                            borderRadius: 3,
                            fontWeight: 800,
                            boxShadow: '0 8px 20px rgba(16, 185, 129, 0.25)',
                            px: 4,
                            py: 1.5
                        }}
                    >
                        Security Audit
                    </Button>
                </Stack>
            </Box>

            <motion.div variants={container} initial="hidden" animate="show">
                <Grid container spacing={4}>
                    {/* Critical Alerts - Command Center Style */}
                    <Grid item xs={12} lg={4}>
                        <motion.div variants={item}>
                            <Paper sx={{
                                height: '100%',
                                overflow: 'hidden',
                                borderRadius: 3,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                            }}>
                                <Box sx={{ p: 3, bgcolor: 'error.main', color: 'white' }}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <ShieldAlert size={24} />
                                            <Typography variant="h6" sx={{ fontWeight: 800 }}>{t('admin.criticalAlerts')}</Typography>
                                        </Stack>
                                        <Box sx={{ px: 1, py: 0.2, bgcolor: 'rgba(255,255,255,0.2)', borderRadius: 1, fontSize: '0.7rem', fontWeight: 900 }}>LIVE</Box>
                                    </Stack>
                                </Box>
                                <Stack spacing={0}>
                                    {[
                                        { title: t('admin.mockLocation'), user: 'Driver #4521 (Dubai Marina)', time: '2m ago', severity: 'HIGH' },
                                        { title: t('admin.paymentDispute'), user: 'Agency: Emaar Properties', time: '15m ago', severity: 'MID' },
                                        { title: t('admin.impossibleVelocity'), user: 'Driver #1209 (Abu Dhabi)', time: '1h ago', severity: 'HIGH' },
                                    ].map((alert, i) => (
                                        <Box
                                            key={i}
                                            sx={{
                                                p: 3,
                                                borderBottom: `1px solid ${theme.palette.divider}`,
                                                transition: 'all 0.2s ease',
                                                '&:hover': { bgcolor: isLight ? '#fff5f5' : 'rgba(239, 68, 68, 0.05)' },
                                                cursor: 'pointer'
                                            }}
                                        >
                                            <Stack direction="row" justifyContent="space-between" alignItems="start" sx={{ mb: 1 }}>
                                                <Typography variant="body1" sx={{ fontWeight: 800 }}>{alert.title}</Typography>
                                                <Typography variant="caption" sx={{ color: alert.severity === 'HIGH' ? 'error.main' : 'warning.main', fontWeight: 900 }}>{alert.severity}</Typography>
                                            </Stack>
                                            <Stack direction="row" justifyContent="space-between">
                                                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>{alert.user}</Typography>
                                                <Typography variant="caption" color="text.secondary">{alert.time}</Typography>
                                            </Stack>
                                        </Box>
                                    ))}
                                    <Button
                                        fullWidth
                                        sx={{ py: 3, color: 'error.main', fontWeight: 900, fontSize: '0.8rem' }}
                                        endIcon={<ArrowRight size={18} />}
                                    >
                                        ENTER INCIDENT COMMAND
                                    </Button>
                                </Stack>
                            </Paper>
                        </motion.div>
                    </Grid>

                    {/* Financial Infrastructure */}
                    <Grid item xs={12} lg={8}>
                        <motion.div variants={item}>
                            <Paper sx={{
                                p: 4,
                                height: '100%',
                                borderRadius: 3,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                <Box sx={{ position: 'absolute', top: 0, right: 0, p: 4, opacity: 0.05 }}>
                                    <Globe size={120} />
                                </Box>
                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 6 }}>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>Platform Liquidity & Revenue</Typography>
                                        <Typography variant="body2" color="text.secondary">Cross-region settlement tracking</Typography>
                                    </Box>
                                    <Stack direction="row" spacing={3}>
                                        <Box sx={{ textAlign: 'right' }}>
                                            <Typography variant="h3" sx={{ fontWeight: 900, color: 'secondary.main', letterSpacing: '-0.05em' }}>1,245.0k</Typography>
                                            <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 800 }}>+12.5% MTD GROWTH</Typography>
                                        </Box>
                                        <Divider orientation="vertical" flexItem sx={{ opacity: 0.5 }} />
                                        <Box sx={{ textAlign: 'right' }}>
                                            <Typography variant="h3" sx={{ fontWeight: 900, color: 'text.primary', letterSpacing: '-0.05em' }}>458.2k</Typography>
                                            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 800 }}>TOTAL PAYOUTS</Typography>
                                        </Box>
                                    </Stack>
                                </Stack>
                                <Box sx={{ width: '100%', height: 320 }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={revenueData}>
                                            <defs>
                                                <linearGradient id="adminRev" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor={theme.palette.secondary.main} stopOpacity={0.15} />
                                                    <stop offset="95%" stopColor={theme.palette.secondary.main} stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="8 8" vertical={false} stroke={theme.palette.divider} />
                                            <XAxis dataKey="month" stroke={theme.palette.text.secondary} fontSize={12} tickLine={false} axisLine={false} dy={15} />
                                            <YAxis stroke={theme.palette.text.secondary} fontSize={12} tickLine={false} axisLine={false} dx={-15} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: theme.palette.background.paper,
                                                    border: `1px solid ${theme.palette.divider}`,
                                                    borderRadius: 16,
                                                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                                                }}
                                            />
                                            <Area type="stepAfter" dataKey="amount" stroke={theme.palette.secondary.main} strokeWidth={4} fill="url(#adminRev)" fillOpacity={1} />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </Box>
                            </Paper>
                        </motion.div>
                    </Grid>

                    {/* User Verifications / Approvals */}
                    <Grid item xs={12} lg={6}>
                        <motion.div variants={item}>
                            <Paper sx={{
                                p: 4,
                                borderRadius: 3,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper'
                            }}>
                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>Identity Verification Queue</Typography>
                                        <Typography variant="body2" color="text.secondary">Automated & Manual Review needed</Typography>
                                    </Box>
                                    <Chip label="14 Pending" sx={{ borderRadius: 2, fontWeight: 800, bgcolor: 'rgba(245, 158, 11, 0.1)', color: 'warning.main' }} />
                                </Stack>
                                <Stack spacing={2.5}>
                                    {[
                                        { name: 'Joldisoft Advertising', type: 'Agency', region: 'Dubai (DIFC)', level: 'Gold' },
                                        { name: 'Ahmed Al-Maktoum', type: 'Driver', region: 'Abu Dhabi (Yas)', level: 'Elite' },
                                        { name: 'Falcon Logistics', type: 'Agency', region: 'Sharjah (City)', level: 'Silver' }
                                    ].map((user, i) => (
                                        <Box key={i} sx={{ p: 2.5, borderRadius: 4, border: `1px solid ${theme.palette.divider}`, '&:hover': { bgcolor: 'rgba(0,0,0,0.01)' } }}>
                                            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                                                <Stack direction="row" spacing={2} alignItems="center">
                                                    <Avatar sx={{ bgcolor: user.type === 'Agency' ? 'trust.main' : 'secondary.main', width: 50, height: 50 }}>
                                                        {user.type === 'Agency' ? <Zap size={24} /> : <UserCheck size={24} />}
                                                    </Avatar>
                                                    <Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 800 }}>{user.name}</Typography>
                                                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block' }}>{user.region} • {user.type}</Typography>
                                                    </Box>
                                                </Stack>
                                                <Stack direction="row" spacing={1}>
                                                    <Button variant="outlined" color="error" size="small" sx={{ borderRadius: 2, fontWeight: 800 }}>Decline</Button>
                                                    <Button variant="contained" color="secondary" size="small" sx={{ borderRadius: 2, fontWeight: 800 }}>Verify</Button>
                                                </Stack>
                                            </Stack>
                                        </Box>
                                    ))}
                                </Stack>
                            </Paper>
                        </motion.div>
                    </Grid>

                    {/* Infrastructure Health */}
                    <Grid item xs={12} lg={6}>
                        <motion.div variants={item}>
                            <Paper sx={{
                                p: 4,
                                borderRadius: 3,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper'
                            }}>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 800, mb: 4 }}>Infrastructure Health</Typography>
                                <Grid container spacing={4}>
                                    {[
                                        { label: 'Active GPS Feeds', value: '1,842', progress: 85, color: theme.palette.secondary.main },
                                        { label: 'Server Response Time', value: '45ms', progress: 92, color: '#10b981' },
                                        { label: 'Cloud DB Load', value: '12%', progress: 12, color: '#3b82f6' },
                                        { label: 'API Throughtput', value: '8.5k/s', progress: 65, color: '#8b5cf6' },
                                    ].map((stat, i) => (
                                        <Grid item xs={12} sm={6} key={i}>
                                            <Box sx={{ p: 2, borderRadius: 4, bgcolor: 'background.default', border: `1px solid ${theme.palette.divider}` }}>
                                                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                                    <Typography variant="caption" sx={{ fontWeight: 800, opacity: 0.6 }}>{stat.label}</Typography>
                                                    <Typography variant="body2" sx={{ fontWeight: 900, color: stat.color }}>{stat.value}</Typography>
                                                </Stack>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={stat.progress}
                                                    sx={{
                                                        height: 6,
                                                        borderRadius: 3,
                                                        bgcolor: 'rgba(0,0,0,0.05)',
                                                        '& .MuiLinearProgress-bar': { bgcolor: stat.color }
                                                    }}
                                                />
                                            </Box>
                                        </Grid>
                                    ))}
                                </Grid>
                                <Box sx={{ mt: 5, p: 3, borderRadius: 2.5, bgcolor: 'secondary.main', color: 'white' }}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Box>
                                            <Typography variant="body1" sx={{ fontWeight: 800 }}>Security Update Available</Typography>
                                            <Typography variant="caption" sx={{ opacity: 0.8 }}>New firewall rules ready for deployment</Typography>
                                        </Box>
                                        <Button variant="contained" sx={{ bgcolor: 'white', color: 'secondary.main', fontWeight: 900, '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}>Update Now</Button>
                                    </Stack>
                                </Box>
                            </Paper>
                        </motion.div>
                    </Grid>

                    {/* Quick System Logs */}
                    <Grid item xs={12}>
                        <motion.div variants={item}>
                            <Paper sx={{
                                p: 3,
                                borderRadius: 3,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                            }}>
                                <Stack direction="row" spacing={3} alignItems="center" justifyContent="space-between">
                                    <Stack direction="row" spacing={2} alignItems="center">
                                        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: isLight ? '#0f172a' : '#1e293b', color: 'white' }}>
                                            <Activity size={20} />
                                        </Box>
                                        <Box>
                                            <Typography variant="body1" sx={{ fontWeight: 800 }}>Real-time System Output</Typography>
                                            <Typography variant="caption" color="text.secondary">Monitoring 15,200 active API endpoints</Typography>
                                        </Box>
                                    </Stack>
                                    <Button variant="text" sx={{ fontWeight: 800 }} startIcon={<Terminal size={16} />}>Open Full Console</Button>
                                </Stack>
                            </Paper>
                        </motion.div>
                    </Grid>
                </Grid>
            </motion.div>
        </Box>
    );
};

export default AdminDashboard;
