import React, { useState } from 'react';
import {
    Box,
    Grid,
    Paper,
    Typography,
    Stack,
    Button,
    useTheme,
    Avatar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    LinearProgress,
    TextField,
    InputAdornment,
    Tooltip as MuiTooltip,
    Tabs,
    Tab
} from '@mui/material';
import {
    TrendingUp,
    Target,
    Filter,
    Download,
    Mail,
    Phone,
    ArrowUpRight,
    ArrowDownRight,
    Search,
    MessageSquare,
    ExternalLink,
    Zap,
    LayoutDashboard,
    BarChart
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const leadData = [
    { day: 'Sun', leads: 45, ads: 30 },
    { day: 'Mon', leads: 52, ads: 35 },
    { day: 'Tue', leads: 61, ads: 42 },
    { day: 'Wed', leads: 58, ads: 40 },
    { day: 'Thu', leads: 72, ads: 55 },
    { day: 'Fri', leads: 85, ads: 65 },
    { day: 'Sat', leads: 40, ads: 25 },
];

const AgencyLeadsPage = () => {
    const theme = useTheme();
    const { i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const isLight = theme.palette.mode === 'light';

    const [activeTab, setActiveTab] = useState(0);

    const performanceCards = [
        { label: 'Total Ad Leads', value: '2,840', change: '+18.5%', icon: <Zap size={24} />, color: theme.palette.secondary.main, up: true },
        { label: 'Ad Conversion', value: '14.2%', change: '+2.1%', icon: <Target size={24} />, color: '#10b981', up: true },
        { label: 'CPC Efficiency', value: '$0.42', change: '-5.2%', icon: <TrendingUp size={24} />, color: '#f59e0b', up: false },
    ];

    const adPlatformPerformance = [
        { name: 'Vehicle Wraps', leads: 1240, roi: '4.5x', color: theme.palette.secondary.main },
        { name: 'NFC Side Tags', leads: 850, roi: '3.8x', color: '#10b981' },
        { name: 'Robot Screens', leads: 450, roi: '2.9x', color: '#8b5cf6' },
        { name: 'Smart Glass', leads: 300, roi: '2.1x', color: '#f59e0b' },
    ];

    const recentLeads = [
        { name: 'Sarah Ahmed', source: 'Dynamic Wrap Ad', zone: 'Dubai Marina', status: 'Hot Lead', time: '10m ago', avatar: 'S', value: '$2,400' },
        { name: 'John Doe', source: 'Truck Side QR', zone: 'SZR Corridor', status: 'Booked', time: '1h ago', avatar: 'J', value: '$1,850' },
        { name: 'Fatima Khalid', source: 'Robotic Scan', zone: 'JLT Hub', status: 'New', time: '2h ago', avatar: 'F', value: '$450' },
        { name: 'Robert Wilson', source: 'NFC Side Ad', zone: 'Downtown', status: 'Contacted', time: '5h ago', avatar: 'R', value: '$3,200' },
        { name: 'Layla Mansour', source: 'Wrapped Tesla', zone: 'Business Bay', status: 'Qualified', time: '8h ago', avatar: 'L', value: '$1,100' },
    ];

    return (
        <Box sx={{ direction: isRtl ? 'rtl' : 'ltr', pb: 4 }}>
            {/* Professional Header Section */}
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 950, mb: 1, letterSpacing: '-0.04em' }}>Conversion Intelligence</Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 0.75, bgcolor: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.05)', borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}>
                            <LayoutDashboard size={14} color={theme.palette.secondary.main} />
                            <Typography variant="caption" sx={{ fontWeight: 800 }}>MASTER FUNNEL</Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>Analyzing attribution for 12,400+ ad impressions today</Typography>
                    </Stack>
                </Box>
                <Stack direction="row" spacing={2} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                    <Button variant="outlined" startIcon={<Filter size={18} />} sx={{ borderRadius: 2, fontWeight: 700, px: 3 }}>Segment Audience</Button>
                    <Button variant="contained" color="secondary" startIcon={<Download size={18} />} sx={{ borderRadius: 2, fontWeight: 800, px: 4, py: 1.5, boxShadow: '0 8px 20px rgba(37, 99, 235, 0.2)' }}>Download CRM Data</Button>
                </Stack>
            </Box>

            <Grid container spacing={4}>
                {/* Metric Summary Section */}
                {performanceCards.map((card, i) => (
                    <Grid item xs={12} md={4} key={i}>
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                            <Paper sx={{
                                p: 4,
                                borderRadius: 3,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                                transition: 'all 0.3s ease',
                                '&:hover': { transform: 'translateY(-4px)', borderColor: card.color, boxShadow: `0 10px 30px ${card.color}10` }
                            }}>
                                <Stack direction="row" justifyContent="space-between" alignItems="start" sx={{ mb: 3 }}>
                                    <Box sx={{ p: 2, borderRadius: 2.5, bgcolor: `${card.color}15`, color: card.color, display: 'flex' }}>
                                        {card.icon}
                                    </Box>
                                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ p: 0.5, px: 1, borderRadius: 1.5, bgcolor: card.up ? 'success.light' : 'error.light', color: card.up ? 'success.contrastText' : 'error.contrastText' }}>
                                        {card.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                        <Typography variant="caption" sx={{ fontWeight: 900 }}>{card.change}</Typography>
                                    </Stack>
                                </Stack>
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{card.label}</Typography>
                                <Typography variant="h3" sx={{ fontWeight: 950, letterSpacing: '-0.02em', mt: 1 }}>{card.value}</Typography>
                            </Paper>
                        </motion.div>
                    </Grid>
                ))}

                {/* Main Visualizer: Leads from Ads Performance */}
                <Grid item xs={12} lg={8}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <Paper sx={{ p: 4, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 6 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Box sx={{ p: 1.5, bgcolor: 'secondary.main', color: 'white', borderRadius: 2 }}>
                                        <BarChart size={24} />
                                    </Box>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 900 }}>Ad Performance Attribution</Typography>
                                        <Typography variant="body2" color="text.secondary">Leads generated via physical advertising assets</Typography>
                                    </Box>
                                </Box>
                                <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)} sx={{ minHeight: 0, '& .MuiTab-root': { py: 1, px: 2, minHeight: 0, fontWeight: 800, fontSize: '0.75rem', borderRadius: 1.5 } }}>
                                    <Tab label="Leads" />
                                    <Tab label="Conv %" />
                                    <Tab label="Cost" />
                                </Tabs>
                            </Stack>
                            <Box sx={{ width: '100%', height: 400 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={leadData}>
                                        <defs>
                                            <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor={theme.palette.secondary.main} stopOpacity={0.15} />
                                                <stop offset="95%" stopColor={theme.palette.secondary.main} stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="8 8" vertical={false} stroke={theme.palette.divider} />
                                        <XAxis dataKey="day" stroke={theme.palette.text.secondary} fontSize={12} tickLine={false} axisLine={false} dy={15} />
                                        <YAxis stroke={theme.palette.text.secondary} fontSize={12} tickLine={false} axisLine={false} dx={-15} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                                            itemStyle={{ fontWeight: 900 }}
                                        />
                                        <Area type="monotone" dataKey="leads" stroke={theme.palette.secondary.main} fillOpacity={1} fill="url(#leadGrad)" strokeWidth={4} />
                                        <Area type="monotone" dataKey="ads" stroke="#10b981" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </Box>
                        </Paper>
                    </motion.div>
                </Grid>

                {/* Top Performing Ads Breakdown */}
                <Grid item xs={12} lg={4}>
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
                        <Paper sx={{ p: 4, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', height: '100%' }}>
                            <Typography variant="h6" sx={{ fontWeight: 800, mb: 4 }}>Top Asset Types</Typography>
                            <Stack spacing={4}>
                                {adPlatformPerformance.map((ad, i) => (
                                    <Box key={i}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                                            <Typography variant="body2" sx={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: ad.color }} />
                                                {ad.name}
                                            </Typography>
                                            <Typography variant="caption" sx={{ fontWeight: 900, color: 'success.main', bgcolor: 'success.light', px: 1, py: 0.2, borderRadius: 1 }}>
                                                {ad.roi} ROI
                                            </Typography>
                                        </Stack>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <LinearProgress
                                                variant="determinate"
                                                value={(ad.leads / 1500) * 100}
                                                sx={{ flexGrow: 1, height: 8, borderRadius: 4, bgcolor: `${ad.color}15`, '& .MuiLinearProgress-bar': { bgcolor: ad.color } }}
                                            />
                                            <Typography variant="caption" sx={{ fontWeight: 900, minWidth: 40 }}>{ad.leads}</Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Stack>
                            <Box sx={{ mt: 5, p: 3, borderRadius: 2.5, bgcolor: isLight ? '#f8fafc' : 'rgba(255,255,255,0.02)', border: `1px solid ${theme.palette.divider}` }}>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <MessageSquare size={20} color={theme.palette.secondary.main} />
                                    <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem' }}>AI Insight: <b>Vehicle Wraps</b> in Marina are currently outperforming digital ads by 3.2x CTR.</Typography>
                                </Stack>
                            </Box>
                        </Paper>
                    </motion.div>
                </Grid>

                {/* Enhanced Lead Management Table */}
                <Grid item xs={12}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                        <Paper sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', overflow: 'hidden' }}>
                            <Box sx={{ p: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${theme.palette.divider}` }}>
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 900 }}>Master Lead Queue</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>End-to-end attribution from physical ad scanning</Typography>
                                </Box>
                                <TextField
                                    placeholder="Search by prospect or ad source..."
                                    size="small"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Search size={18} style={{ opacity: 0.5 }} />
                                            </InputAdornment>
                                        ),
                                        sx: { borderRadius: 2, width: 350, bgcolor: isLight ? '#f8fafc' : 'transparent' }
                                    }}
                                />
                            </Box>
                            <TableContainer>
                                <Table>
                                    <TableHead sx={{ bgcolor: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.02)' }}>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 900, py: 2.5, pl: 4 }}>PROSPECT PROFILE</TableCell>
                                            <TableCell sx={{ fontWeight: 900 }}>AD ATTRIBUTION</TableCell>
                                            <TableCell sx={{ fontWeight: 900 }}>ZONE / RADIUS</TableCell>
                                            <TableCell sx={{ fontWeight: 900 }}>FUNNEL STATE</TableCell>
                                            <TableCell sx={{ fontWeight: 900 }}>POTENTIAL</TableCell>
                                            <TableCell sx={{ fontWeight: 900 }} align="right">PIPELINE ACTION</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {recentLeads.map((lead, i) => (
                                            <TableRow key={i} sx={{ '&:hover': { bgcolor: 'rgba(37, 99, 235, 0.03)' }, transition: 'all 0.2s ease' }}>
                                                <TableCell sx={{ pl: 4 }}>
                                                    <Stack direction="row" spacing={2} alignItems="center">
                                                        <Avatar sx={{ width: 42, height: 42, bgcolor: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.05)', color: theme.palette.secondary.main, fontWeight: 900, fontSize: '1rem', border: `1px solid ${theme.palette.divider}` }}>{lead.avatar}</Avatar>
                                                        <Box>
                                                            <Typography variant="body2" sx={{ fontWeight: 800 }}>{lead.name}</Typography>
                                                            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{lead.time}</Typography>
                                                        </Box>
                                                    </Stack>
                                                </TableCell>
                                                <TableCell>
                                                    <Chip label={lead.source} size="small" sx={{ fontWeight: 800, borderRadius: 1.5, bgcolor: isLight ? '#fff' : 'rgba(255,255,255,0.05)', border: `1px solid ${theme.palette.divider}`, fontSize: '0.7rem' }} />
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2" sx={{ fontWeight: 800, fontSize: '0.85rem' }}>{lead.zone}</Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Chip
                                                        label={lead.status}
                                                        size="small"
                                                        sx={{
                                                            fontWeight: 900,
                                                            borderRadius: 1.5,
                                                            bgcolor: lead.status === 'Hot Lead' || lead.status === 'Booked' ? 'success.main' : 'background.default',
                                                            color: lead.status === 'Hot Lead' || lead.status === 'Booked' ? 'white' : 'text.primary',
                                                            fontSize: '0.65rem',
                                                            px: 1
                                                        }}
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2" sx={{ fontWeight: 900, color: 'text.primary' }}>{lead.value}</Typography>
                                                </TableCell>
                                                <TableCell align="right" sx={{ pr: 4 }}>
                                                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                                                        <MuiTooltip title="Initiate Outreach"><IconButton size="small" sx={{ color: 'secondary.main', bgcolor: 'secondary.light', '&:hover': { bgcolor: 'secondary.main', color: 'white' } }}><Phone size={18} /></IconButton></MuiTooltip>
                                                        <MuiTooltip title="Email Summary"><IconButton size="small" sx={{ color: 'secondary.main', border: `1px solid ${theme.palette.divider}` }}><Mail size={18} /></IconButton></MuiTooltip>
                                                        <IconButton size="small"><ExternalLink size={18} /></IconButton>
                                                    </Stack>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <Box sx={{ p: 3, textAlign: 'center', bgcolor: isLight ? '#f8fafc' : 'rgba(255,255,255,0.01)' }}>
                                <Button variant="text" sx={{ fontWeight: 900, color: 'secondary.main', px: 4 }}>Initialize Advanced Queue Search</Button>
                            </Box>
                        </Paper>
                    </motion.div>
                </Grid>
            </Grid>
        </Box>
    );
};

export default AgencyLeadsPage;
