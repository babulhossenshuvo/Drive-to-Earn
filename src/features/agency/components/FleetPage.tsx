import React from 'react';
import {
    Box,
    Grid,
    Paper,
    Typography,
    Stack,
    Button,
    useTheme,
    Avatar,
    IconButton,
    InputBase,
    LinearProgress,
    Chip,
    Divider
} from '@mui/material';
import {
    Search,
    MoreHorizontal,
    MapPin,
    Navigation,
    Zap,
    Battery,
    Wifi,
    BarChart
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const AgencyFleetPage = () => {
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    const fleet = [
        { name: 'Tesla Model 3', plate: 'D 12345', driver: 'Ahmed H.', status: 'On Trip', zone: 'Dubai Marina', impact: 85, battery: 92, img: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80' },
        { name: 'Toyota Camry Hybrid', plate: 'A 67890', driver: 'Sajid M.', status: 'Online', zone: 'JLT', impact: 45, battery: 65, img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80' },
        { name: 'Tesla Model Y', plate: 'L 55432', driver: 'Emily S.', status: 'Charging', zone: 'Downtown', impact: 22, battery: 12, img: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80' },
        { name: 'Mercedes E-Class', plate: 'K 99821', driver: 'Zaid K.', status: 'On Trip', zone: 'Business Bay', impact: 92, battery: 88, img: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80' },
        { name: 'Lexus ES300h', plate: 'F 44521', driver: 'Omar F.', status: 'Online', zone: 'DIFC', impact: 78, battery: 100, img: 'https://images.unsplash.com/photo-1617469767053-d3b508a0d82d?auto=format&fit=crop&q=80' },
        { name: 'Tesla Model S Plaid', plate: 'Y 77812', driver: 'Sara T.', status: 'Offline', zone: 'Palm Jumeirah', impact: 0, battery: 5, img: 'https://images.unsplash.com/photo-1617469767053-d3b508a0d82d?auto=format&fit=crop&q=80' },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        show: { opacity: 1, scale: 1, y: 0 }
    };

    return (
        <Box sx={{ direction: isRtl ? 'rtl' : 'ltr' }}>
            {/* Page Header */}
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, letterSpacing: '-0.04em' }}>{t('agency.fleet')}</Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>Global monitoring of {fleet.length} registered advertising assets</Typography>
                </Box>
                <Stack direction="row" spacing={2} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        bgcolor: 'background.paper',
                        px: 2.5,
                        py: 1,
                        borderRadius: 3,
                        border: `1px solid ${theme.palette.divider}`,
                        width: { xs: '100%', sm: 350 },
                        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                    }}>
                        <Search size={20} style={{ opacity: 0.4 }} />
                        <InputBase placeholder="Search plate, driver, or zone..." sx={{ ml: 2, fontSize: '0.95rem', width: '100%', fontWeight: 500 }} />
                    </Box>
                    <Button variant="contained" color="secondary" startIcon={<Navigation size={18} />} sx={{ borderRadius: 3, px: 3, fontWeight: 900, boxShadow: '0 8px 20px rgba(37, 99, 235, 0.2)' }}>Track Master</Button>
                </Stack>
            </Box>

            <motion.div variants={container} initial="hidden" animate="show">
                <Grid container spacing={4}>
                    {fleet.map((vehicle, idx) => (
                        <Grid item xs={12} sm={6} lg={4} key={idx}>
                            <motion.div variants={item}>
                                <Paper sx={{
                                    borderRadius: 8,
                                    overflow: 'hidden',
                                    border: `1px solid ${theme.palette.divider}`,
                                    bgcolor: 'background.paper',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                    position: 'relative',
                                    '&:hover': {
                                        transform: 'translateY(-12px)',
                                        borderColor: 'secondary.main',
                                        boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
                                        '& .car-image': { transform: 'scale(1.1)' }
                                    }
                                }}>
                                    {/* Car Image Section */}
                                    <Box sx={{ height: 220, position: 'relative', overflow: 'hidden' }}>
                                        <Box
                                            component="img"
                                            src={vehicle.img}
                                            className="car-image"
                                            sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }}
                                        />
                                        <Box sx={{ position: 'absolute', top: 15, left: 15, right: 15, display: 'flex', justifyContent: 'space-between' }}>
                                            <Chip
                                                label={vehicle.status}
                                                size="small"
                                                sx={{
                                                    px: 1,
                                                    bgcolor: vehicle.status === 'On Trip' ? 'success.main' : vehicle.status === 'Charging' ? 'warning.main' : 'background.paper',
                                                    color: vehicle.status === 'On Trip' || vehicle.status === 'Charging' ? 'white' : 'text.primary',
                                                    fontWeight: 900,
                                                    fontSize: '0.65rem',
                                                    backdropFilter: 'blur(8px)',
                                                    border: `1px solid rgba(255,255,255,0.2)`
                                                }}
                                            />
                                            <IconButton size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: 'white' }}>
                                                <MoreHorizontal size={18} />
                                            </IconButton>
                                        </Box>
                                        <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, p: 2, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                                            <Stack direction="row" spacing={2} alignItems="center">
                                                <Stack direction="row" spacing={1} sx={{ color: 'white' }}>
                                                    <Battery size={16} color={vehicle.battery < 20 ? theme.palette.error.main : 'inherit'} />
                                                    <Typography variant="caption" sx={{ fontWeight: 800 }}>{vehicle.battery}%</Typography>
                                                </Stack>
                                                <Stack direction="row" spacing={1} sx={{ color: 'white' }}>
                                                    <Wifi size={16} />
                                                    <Typography variant="caption" sx={{ fontWeight: 800 }}>5G Connected</Typography>
                                                </Stack>
                                            </Stack>
                                        </Box>
                                    </Box>

                                    {/* Info Section */}
                                    <Box sx={{ p: 4 }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                                            <Box>
                                                <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: '-0.02em', color: 'text.primary' }}>{vehicle.name}</Typography>
                                                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>{vehicle.plate}</Typography>
                                            </Box>
                                            <Avatar sx={{ width: 48, height: 48, border: `2px solid ${theme.palette.secondary.main}`, p: 0.5, bgcolor: 'transparent' }}>
                                                <Avatar src={`https://i.pravatar.cc/150?u=${vehicle.driver}`} sx={{ width: '100%', height: '100%' }} />
                                            </Avatar>
                                        </Stack>

                                        <Stack spacing={3}>
                                            <Stack direction="row" spacing={2} alignItems="center">
                                                <Box sx={{ p: 1, bgcolor: 'background.default', borderRadius: 2 }}>
                                                    <MapPin size={18} color={theme.palette.secondary.main} />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 700 }}>Current Zone</Typography>
                                                    <Typography variant="body2" sx={{ fontWeight: 800 }}>{vehicle.zone}</Typography>
                                                </Box>
                                            </Stack>

                                            <Box>
                                                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <BarChart size={16} color={theme.palette.secondary.main} />
                                                        <Typography variant="caption" sx={{ fontWeight: 800 }}>Campaign Impact</Typography>
                                                    </Stack>
                                                    <Typography variant="caption" sx={{ fontWeight: 900, color: 'secondary.main' }}>{vehicle.impact}%</Typography>
                                                </Stack>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={vehicle.impact}
                                                    sx={{
                                                        height: 8,
                                                        borderRadius: 4,
                                                        bgcolor: 'rgba(0,0,0,0.05)',
                                                        '& .MuiLinearProgress-bar': { bgcolor: 'secondary.main' }
                                                    }}
                                                />
                                            </Box>

                                            <Divider sx={{ opacity: 0.5 }} />

                                            <Grid container spacing={2}>
                                                <Grid item xs={6}>
                                                    <Button fullWidth variant="outlined" sx={{ borderRadius: 3, fontWeight: 800, textTransform: 'none', borderStyle: 'dashed' }}>
                                                        View Logs
                                                    </Button>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <Button fullWidth variant="contained" color="secondary" sx={{ borderRadius: 3, fontWeight: 900, textTransform: 'none' }}>
                                                        Live Track
                                                    </Button>
                                                </Grid>
                                            </Grid>
                                        </Stack>
                                    </Box>
                                </Paper>
                            </motion.div>
                        </Grid>
                    ))}

                    {/* Add New Vehicle Static Card */}
                    <Grid item xs={12} sm={6} lg={4}>
                        <motion.div variants={item}>
                            <Box sx={{
                                height: '100%',
                                minHeight: 500,
                                borderRadius: 8,
                                border: `2px dashed ${theme.palette.divider}`,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                p: 4,
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    bgcolor: 'rgba(37, 99, 235, 0.02)',
                                    borderColor: 'secondary.main',
                                    '& .add-icon': { transform: 'scale(1.1) rotate(90deg)' }
                                }
                            }}>
                                <Box className="add-icon" sx={{ p: 3, borderRadius: '50%', bgcolor: 'secondary.main', color: 'white', mb: 3, transition: 'all 0.5s ease' }}>
                                    <Zap size={32} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 900 }}>Register New Asset</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 1, fontWeight: 500 }}>Expand your advertising network by adding a new vehicle to the fleet.</Typography>
                            </Box>
                        </motion.div>
                    </Grid>
                </Grid>
            </motion.div>
        </Box>
    );
};

export default AgencyFleetPage;
