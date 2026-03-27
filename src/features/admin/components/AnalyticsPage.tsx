import React from 'react';
import {
    Box,
    Grid,
    Paper,
    Typography,
    Stack,
    Button,
    useTheme,
    Chip,
    LinearProgress
} from '@mui/material';
import {
    TrendingUp,
    Download,
    Calendar,
    Users,
    Zap,
    ExternalLink,
    Activity
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
    AreaChart, Area,
    BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import { motion } from 'framer-motion';

const activityData = [
    { name: 'Mon', revenue: 4500, users: 120 },
    { name: 'Tue', revenue: 5200, users: 150 },
    { name: 'Wed', revenue: 4800, users: 140 },
    { name: 'Thu', revenue: 6100, users: 180 },
    { name: 'Fri', revenue: 7500, users: 210 },
    { name: 'Sat', revenue: 3800, users: 130 },
    { name: 'Sun', revenue: 4200, users: 145 },
];

const regionData = [
    { name: 'Dubai', value: 55 },
    { name: 'Abu Dhabi', value: 30 },
    { name: 'Sharjah', value: 10 },
    { name: 'Others', value: 5 },
];

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6'];

const AdminAnalyticsPage = () => {
    const theme = useTheme();
    const { i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const isLight = theme.palette.mode === 'light';

    return (
        <Box sx={{ direction: isRtl ? 'rtl' : 'ltr', pb: 4 }}>
            {/* Header */}
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 950, mb: 1, letterSpacing: '-0.04em' }}>Intelligence Deck</Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 0.75, bgcolor: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.05)', borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}>
                            <Activity size={14} color={theme.palette.secondary.main} />
                            <Typography variant="caption" sx={{ fontWeight: 800 }}>GLOBAL TELEMETRY</Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>Analyzing cross-region growth & platform performance</Typography>
                    </Stack>
                </Box>
                <Stack direction="row" spacing={2} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                    <Button variant="outlined" startIcon={<Calendar size={18} />} sx={{ borderRadius: 2, fontWeight: 700, px: 3 }}>Quarterly Insights</Button>
                    <Button variant="contained" color="secondary" startIcon={<Download size={18} />} sx={{ borderRadius: 2, fontWeight: 800, px: 4, py: 1.5, boxShadow: '0 8px 20px rgba(37, 99, 235, 0.2)' }}>Full Data Export</Button>
                </Stack>
            </Box>

            <Grid container spacing={4}>
                {/* Main Revenue & Growth Chart */}
                <Grid item xs={12} lg={8}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Paper sx={{ p: 4, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 6 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Box sx={{ p: 1.5, bgcolor: 'secondary.main', color: 'white', borderRadius: 2 }}>
                                        <TrendingUp size={24} />
                                    </Box>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 900 }}>Financial Velocity</Typography>
                                        <Typography variant="body2" color="text.secondary">Real-time GMV flows (Last 7 Days)</Typography>
                                    </Box>
                                </Box>
                                <Stack direction="row" spacing={1}>
                                    {['Daily', 'Weekly', 'Monthly'].map((item, idx) => (
                                        <Chip key={idx} label={item} variant={idx === 1 ? 'filled' : 'outlined'} sx={{ borderRadius: 1.5, fontWeight: idx === 1 ? 900 : 700, height: 28, fontSize: '0.7rem' }} />
                                    ))}
                                </Stack>
                            </Stack>
                            <Box sx={{ width: '100%', height: 400 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={activityData}>
                                        <defs>
                                            <linearGradient id="analGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor={theme.palette.secondary.main} stopOpacity={0.15} />
                                                <stop offset="95%" stopColor={theme.palette.secondary.main} stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="8 8" vertical={false} stroke={theme.palette.divider} />
                                        <XAxis dataKey="name" stroke={theme.palette.text.secondary} fontSize={12} tickLine={false} axisLine={false} dy={15} />
                                        <YAxis stroke={theme.palette.text.secondary} fontSize={12} tickLine={false} axisLine={false} dx={-15} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                                            itemStyle={{ fontWeight: 900 }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="revenue"
                                            stroke={theme.palette.secondary.main}
                                            fillOpacity={1}
                                            fill="url(#analGrad)"
                                            strokeWidth={4}
                                            animationDuration={1500}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </Box>
                        </Paper>
                    </motion.div>
                </Grid>

                {/* Regional Distribution */}
                <Grid item xs={12} lg={4}>
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                        <Paper sx={{ p: 4, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', height: '100%' }}>
                            <Typography variant="h6" sx={{ fontWeight: 900, mb: 1 }}>Territorial Attribution</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>Active fleet distribution by node</Typography>

                            <Box sx={{ width: '100%', height: 280, mb: 4 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={regionData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={70}
                                            outerRadius={100}
                                            paddingAngle={8}
                                            dataKey="value"
                                            animationBegin={0}
                                            animationDuration={1500}
                                        >
                                            {regionData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </Box>

                            <Stack spacing={2.5}>
                                {regionData.map((region, i) => (
                                    <Box key={i}>
                                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                            <Stack direction="row" spacing={1.5} alignItems="center">
                                                <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: COLORS[i % COLORS.length] }} />
                                                <Typography variant="body2" sx={{ fontWeight: 800 }}>{region.name}</Typography>
                                            </Stack>
                                            <Typography variant="body2" sx={{ fontWeight: 900 }}>{region.value}%</Typography>
                                        </Stack>
                                        <LinearProgress
                                            variant="determinate"
                                            value={region.value}
                                            sx={{
                                                height: 4,
                                                borderRadius: 2,
                                                bgcolor: 'rgba(0,0,0,0.05)',
                                                '& .MuiLinearProgress-bar': { bgcolor: COLORS[i % COLORS.length] }
                                            }}
                                        />
                                    </Box>
                                ))}
                            </Stack>
                        </Paper>
                    </motion.div>
                </Grid>

                {/* Secondary Metrics - Bar Chart */}
                <Grid item xs={12} lg={7}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <Paper sx={{ p: 4, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 6 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Box sx={{ p: 1.5, bgcolor: 'secondary.main', color: 'white', borderRadius: 2 }}>
                                        <Users size={24} />
                                    </Box>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 900 }}>User Scaling Map</Typography>
                                        <Typography variant="body2" color="text.secondary">Daily active drivers vs. onboarded agencies</Typography>
                                    </Box>
                                </Box>
                                <Button variant="text" endIcon={<ExternalLink size={16} />} sx={{ fontWeight: 900, color: 'secondary.main' }}>Entity Audit</Button>
                            </Stack>
                            <Box sx={{ width: '100%', height: 350 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={activityData}>
                                        <CartesianGrid strokeDasharray="8 8" vertical={false} stroke={theme.palette.divider} />
                                        <XAxis dataKey="name" stroke={theme.palette.text.secondary} fontSize={12} tickLine={false} axisLine={false} dy={10} />
                                        <YAxis stroke={theme.palette.text.secondary} fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                                        <Tooltip
                                            cursor={{ fill: 'rgba(37, 99, 235, 0.05)' }}
                                            contentStyle={{ backgroundColor: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 12 }}
                                            itemStyle={{ fontWeight: 900 }}
                                        />
                                        <Bar dataKey="users" fill={theme.palette.secondary.main} radius={[4, 4, 0, 0]} barSize={40} animationDuration={1500} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </Box>
                        </Paper>
                    </motion.div>
                </Grid>

                {/* Efficiency Insights */}
                <Grid item xs={12} lg={5}>
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                        <Paper sx={{ p: 4, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', height: '100%' }}>
                            <Typography variant="h6" sx={{ fontWeight: 900, mb: 4 }}>System Efficiency</Typography>
                            <Stack spacing={3}>
                                {[
                                    { label: 'Ad Delivery Fidelity', value: '99.2%', change: '+0.5%', color: 'success.main' },
                                    { label: 'Settlement Velocity', value: '1.2 Days', change: '-15%', color: 'secondary.main' },
                                    { label: 'Network Integrity', value: '28ms', change: '-12%', color: 'trust.main' },
                                    { label: 'Node Utilization', value: '45.8%', change: '+5.2%', color: 'accent.main' },
                                ].map((item, i) => (
                                    <Box key={i} sx={{ p: 3, borderRadius: 2.5, bgcolor: isLight ? '#f8fafc' : 'rgba(255,255,255,0.02)', border: `1px solid ${theme.palette.divider}`, transition: 'all 0.2s ease', '&:hover': { transform: 'translateX(6px)', borderColor: 'secondary.main' } }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                                            <Box>
                                                <Typography variant="caption" sx={{ fontWeight: 800, opacity: 0.6, display: 'block', textTransform: 'uppercase' }}>{item.label}</Typography>
                                                <Typography variant="h5" sx={{ fontWeight: 950, mt: 0.5 }}>{item.value}</Typography>
                                            </Box>
                                            <Chip
                                                label={item.change}
                                                size="small"
                                                sx={{
                                                    fontWeight: 900,
                                                    borderRadius: 1,
                                                    bgcolor: item.change.includes('+') ? 'success.light' : 'secondary.light',
                                                    color: item.change.includes('+') ? 'success.contrastText' : 'secondary.contrastText',
                                                    fontSize: '0.7rem'
                                                }}
                                            />
                                        </Stack>
                                    </Box>
                                ))}
                            </Stack>
                            <Box sx={{ mt: 5, p: 3, borderRadius: 2.5, bgcolor: 'secondary.main', color: 'white', position: 'relative', overflow: 'hidden' }}>
                                <Box sx={{ position: 'absolute', top: -10, right: -10, opacity: 0.1 }}><Zap size={100} /></Box>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <Zap size={24} />
                                    <Box>
                                        <Typography variant="body1" sx={{ fontWeight: 900 }}>Platform Optimization</Typography>
                                        <Typography variant="caption" sx={{ opacity: 0.9, fontWeight: 500 }}>Global nodes are performing 15% above target SLAs.</Typography>
                                    </Box>
                                </Stack>
                            </Box>
                        </Paper>
                    </motion.div>
                </Grid>
            </Grid>
        </Box>
    );
};

export default AdminAnalyticsPage;
