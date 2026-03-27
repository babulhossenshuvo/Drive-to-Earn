import { Grid, Paper, Typography, Box, Stack, Button, LinearProgress, Chip, useTheme, Avatar, IconButton } from '@mui/material';
import { Plus, BarChart3, Users, Clock, ArrowUpRight, Calendar, Filter, MoreVertical, Download } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const data = [
    { name: 'Mon', mileage: 2400 },
    { name: 'Tue', mileage: 1398 },
    { name: 'Wed', mileage: 9800 },
    { name: 'Thu', mileage: 3908 },
    { name: 'Fri', mileage: 4800 },
    { name: 'Sat', mileage: 3800 },
    { name: 'Sun', mileage: 4300 },
];

const AgencyDashboard = () => {
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isLight = theme.palette.mode === 'light';
    const isRtl = i18n.language === 'ar';

    const metrics = [
        { label: t('agency.totalFleet'), value: '1,240', change: '+12%', icon: <Users size={24} />, color: theme.palette.secondary.main },
        { label: t('agency.impressions'), value: '4.2M', change: '+25%', icon: <BarChart3 size={24} />, color: '#6366f1' },
        { label: t('agency.activeHours'), value: '12,450', change: '+8%', icon: <Clock size={24} />, color: '#8b5cf6' },
        { label: t('agency.estRoi'), value: '3.4x', change: '+15%', icon: <ArrowUpRight size={24} />, color: '#f59e0b' },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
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
                        {t('agency.title')}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Calendar size={16} style={{ opacity: 0.6 }} />
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                            {new Date().toLocaleDateString('en-AE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </Typography>
                    </Stack>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<Download size={18} />}
                        sx={{ borderRadius: 3, fontWeight: 700, px: 3 }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="contained"
                        color="secondary"
                        size="large"
                        startIcon={<Plus size={20} />}
                        sx={{
                            borderRadius: 3,
                            fontWeight: 800,
                            px: 4,
                            py: 1.5,
                            boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
                            '&:hover': {
                                transform: 'translateY(-2px)',
                                boxShadow: '0 12px 24px rgba(37, 99, 235, 0.4)'
                            }
                        }}
                    >
                        {t('agency.createCampaign')}
                    </Button>
                </Stack>
            </Box>

            <motion.div variants={container} initial="hidden" animate="show">
                <Grid container spacing={4}>
                    {/* Metric Cards */}
                    {metrics.map((metric, i) => (
                        <Grid item xs={12} sm={6} md={3} key={i}>
                            <motion.div variants={item}>
                                <Paper sx={{
                                    p: 3,
                                    borderRadius: 6,
                                    border: `1px solid ${theme.palette.divider}`,
                                    bgcolor: 'background.paper',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    '&:hover': {
                                        transform: 'translateY(-5px)',
                                        borderColor: theme.palette.secondary.main,
                                        boxShadow: isLight ? '0 10px 30px rgba(0,0,0,0.05)' : '0 10px 30px rgba(37, 99, 235, 0.1)'
                                    }
                                }}>
                                    <Box sx={{
                                        position: 'absolute',
                                        top: -10,
                                        right: -10,
                                        width: 80,
                                        height: 80,
                                        background: `radial-gradient(circle, ${metric.color}15 0%, transparent 70%)`,
                                        borderRadius: '50%'
                                    }} />
                                    <Stack direction="row" spacing={2.5} alignItems="center">
                                        <Box sx={{
                                            p: 2,
                                            borderRadius: 4,
                                            bgcolor: `${metric.color}10`,
                                            color: metric.color,
                                            display: 'flex'
                                        }}>
                                            {metric.icon}
                                        </Box>
                                        <Box>
                                            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 0.5 }}>{metric.label}</Typography>
                                            <Stack direction="row" alignItems="center" spacing={1}>
                                                <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: '-0.02em' }}>{metric.value}</Typography>
                                                <Chip
                                                    label={metric.change}
                                                    size="small"
                                                    sx={{
                                                        height: 20,
                                                        fontSize: '0.65rem',
                                                        fontWeight: 900,
                                                        bgcolor: 'success.light',
                                                        color: 'success.contrastText'
                                                    }}
                                                />
                                            </Stack>
                                        </Box>
                                    </Stack>
                                </Paper>
                            </motion.div>
                        </Grid>
                    ))}

                    {/* Chart Section */}
                    <Grid item xs={12} lg={8}>
                        <motion.div variants={item}>
                            <Paper sx={{
                                p: 4,
                                borderRadius: 6,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                                height: '100%'
                            }}>
                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>{t('agency.mileageTrends')}</Typography>
                                        <Typography variant="body2" color="text.secondary">Real-time GPS distance accumulation</Typography>
                                    </Box>
                                    <Stack direction="row" spacing={1}>
                                        <IconButton size="small"><Filter size={18} /></IconButton>
                                        <Chip label="Last 7 Days" size="small" variant="outlined" sx={{ borderRadius: 1.5, fontWeight: 700 }} />
                                    </Stack>
                                </Stack>
                                <Box sx={{ width: '100%', height: 350 }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={data}>
                                            <defs>
                                                <linearGradient id="colorMileage" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor={theme.palette.secondary.main} stopOpacity={0.1} />
                                                    <stop offset="95%" stopColor={theme.palette.secondary.main} stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="6 6" vertical={false} stroke={theme.palette.divider} />
                                            <XAxis
                                                dataKey="name"
                                                stroke={theme.palette.text.secondary}
                                                fontSize={12}
                                                tickLine={false}
                                                axisLine={false}
                                                dy={15}
                                                reversed={isRtl}
                                            />
                                            <YAxis
                                                stroke={theme.palette.text.secondary}
                                                fontSize={12}
                                                tickLine={false}
                                                axisLine={false}
                                                dx={-15}
                                                orientation={isRtl ? 'right' : 'left'}
                                            />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: theme.palette.background.paper,
                                                    border: `1px solid ${theme.palette.divider}`,
                                                    borderRadius: 16,
                                                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                                                    padding: '12px'
                                                }}
                                                itemStyle={{ color: theme.palette.secondary.main, fontWeight: 800 }}
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="mileage"
                                                stroke={theme.palette.secondary.main}
                                                strokeWidth={4}
                                                fillOpacity={1}
                                                fill="url(#colorMileage)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </Box>
                            </Paper>
                        </motion.div>
                    </Grid>

                    {/* Active Campaigns Side Panel */}
                    <Grid item xs={12} lg={4}>
                        <motion.div variants={item}>
                            <Paper sx={{
                                p: 4,
                                borderRadius: 6,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                                height: '100%'
                            }}>
                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 800 }}>{t('agency.activeCampaigns')}</Typography>
                                    <IconButton size="small"><MoreVertical size={18} /></IconButton>
                                </Stack>
                                <Stack spacing={4}>
                                    {[
                                        { name: 'Emaar Signature Homes', progress: 75, status: t('agency.statusActive'), color: theme.palette.secondary.main, budget: '45k AED' },
                                        { name: 'Emirates NBD - Expo', progress: 40, status: t('agency.statusActive'), color: '#6366f1', budget: '120k AED' },
                                        { name: 'Dubai Fitness Challenge', progress: 95, status: t('agency.statusEnding'), color: '#f43f5e', budget: '30k AED' },
                                        { name: 'Abu Dhabi Mall Sale', progress: 20, status: t('agency.statusActive'), color: '#8b5cf6', budget: '85k AED' },
                                    ].map((campaign, i) => (
                                        <Box key={i}>
                                            <Stack direction="row" justifyContent="space-between" alignItems="start" sx={{ mb: 1.5 }}>
                                                <Box>
                                                    <Typography variant="body1" sx={{ fontWeight: 800 }}>{campaign.name}</Typography>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Budget: {campaign.budget}</Typography>
                                                </Box>
                                                <Chip
                                                    label={campaign.status}
                                                    size="small"
                                                    sx={{
                                                        bgcolor: `${campaign.color}15`,
                                                        color: campaign.color,
                                                        fontWeight: 900,
                                                        fontSize: '0.6rem',
                                                        borderRadius: 1.5
                                                    }}
                                                />
                                            </Stack>
                                            <Box sx={{ width: '100%', position: 'relative', pt: 0.5 }}>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={campaign.progress}
                                                    sx={{
                                                        height: 8,
                                                        borderRadius: 4,
                                                        bgcolor: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)',
                                                        '& .MuiLinearProgress-bar': {
                                                            borderRadius: 4,
                                                            bgcolor: campaign.color
                                                        }
                                                    }}
                                                />
                                                <Typography variant="caption" sx={{ position: 'absolute', right: 0, top: -20, fontWeight: 800, opacity: 0.6 }}>
                                                    {campaign.progress}%
                                                </Typography>
                                            </Box>
                                        </Box>
                                    ))}
                                </Stack>
                                <Button
                                    fullWidth
                                    sx={{
                                        mt: 5,
                                        py: 2,
                                        borderRadius: 3,
                                        border: `1px dashed ${theme.palette.divider}`,
                                        color: 'text.secondary',
                                        fontWeight: 700,
                                        '&:hover': { bgcolor: 'rgba(0,0,0,0.02)', borderColor: theme.palette.secondary.main }
                                    }}
                                >
                                    View All Campaigns
                                </Button>
                            </Paper>
                        </motion.div>
                    </Grid>

                    {/* Bottom Row: Recent Notifications or Team */}
                    <Grid item xs={12}>
                        <motion.div variants={item}>
                            <Paper sx={{
                                p: 3,
                                borderRadius: 6,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between'
                            }}>
                                <Stack direction="row" spacing={3} alignItems="center">
                                    <Avatar sx={{ bgcolor: 'secondary.light', color: 'secondary.main' }}>
                                        <BarChart3 size={20} />
                                    </Avatar>
                                    <Box>
                                        <Typography variant="body1" sx={{ fontWeight: 800 }}>Weekly Performance Report</Typography>
                                        <Typography variant="body2" color="text.secondary">Your campaigns generated 1.2M impressions this week. 15% increase from last week.</Typography>
                                    </Box>
                                </Stack>
                                <Button variant="text" color="secondary" sx={{ fontWeight: 800 }}>View Report</Button>
                            </Paper>
                        </motion.div>
                    </Grid>
                </Grid>
            </motion.div>
        </Box>
    );
};

export default AgencyDashboard;
