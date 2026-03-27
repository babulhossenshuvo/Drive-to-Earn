import React, { useState, useEffect } from 'react';
import {
    Box,
    Grid,
    Paper,
    Typography,
    Stack,
    Button,
    useTheme,
    Divider,
    Avatar,
    Badge
} from '@mui/material';
import {
    MapPin,
    Layers,
    Users,
    Activity,
    Radio,
    Target
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Custom Driver Icon
const createDriverIcon = (color: string) => L.divIcon({
    className: 'custom-driver-icon',
    html: `<div style="background-color: ${color}; width: 12px; height: 12px; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 10px ${color}"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6]
});

// Map View Controller to handle smooth flying
const MapController = ({ center }: { center: [number, number] }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, 14, { duration: 1.5 });
    }, [center, map]);
    return null;
};

const AgencyMapPage = () => {
    const theme = useTheme();
    const { i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const isLight = theme.palette.mode === 'light';

    const [selectedZone, setSelectedZone] = useState('Dubai Marina');
    const [drivers, setDrivers] = useState([
        { id: 1, name: 'Ahmed H.', lat: 25.0819, lng: 55.1367, speed: 45, status: 'Active', leads: 12 },
        { id: 2, name: 'Sajid M.', lat: 25.0780, lng: 55.1400, speed: 38, status: 'Active', leads: 8 },
        { id: 3, name: 'Emily S.', lat: 25.0750, lng: 55.1300, speed: 0, status: 'Parked', leads: 5 },
        { id: 4, name: 'Zaid K.', lat: 25.0850, lng: 55.1450, speed: 62, status: 'On Highway', leads: 15 },
    ]);

    const zones = [
        { name: 'Dubai Marina', lat: 25.0819, lng: 55.1367, cars: 120, leads: 450, growth: '+15%', status: 'High Traffic', color: '#3b82f6' },
        { name: 'Downtown Dubai', lat: 25.1972, lng: 55.2744, cars: 85, leads: 320, growth: '+12%', status: 'Prime Area', color: '#6366f1' },
        { name: 'JLT', lat: 25.0772, lng: 55.1438, cars: 65, leads: 180, growth: '+8%', status: 'Business Hub', color: '#8b5cf6' },
        { name: 'Business Bay', lat: 25.1844, lng: 55.2750, cars: 95, leads: 280, growth: '+20%', status: 'Trending', color: '#10b981' }
    ];

    const activeZone = zones.find(z => z.name === selectedZone) || zones[0];

    // Simulate "Live" movement
    useEffect(() => {
        const interval = setInterval(() => {
            setDrivers(prev => prev.map(d => {
                if (d.status === 'Parked') return d;
                return {
                    ...d,
                    lat: d.lat + (Math.random() - 0.5) * 0.0005,
                    lng: d.lng + (Math.random() - 0.5) * 0.0005,
                };
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const recentLeadsFromAds = [
        { id: 1, name: 'Sarah A.', adType: 'Dynamic Wrap', time: '2m ago', avatar: 'S' },
        { id: 2, name: 'John D.', adType: 'NFC Side', time: '5m ago', avatar: 'J' },
        { id: 3, name: 'Fatima K.', adType: 'QR Scan', time: '12m ago', avatar: 'F' },
    ];

    return (
        <Box sx={{ direction: isRtl ? 'rtl' : 'ltr', pb: 4 }}>
            {/* Professional Header */}
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, letterSpacing: '-0.04em' }}>Live Intelligence Map</Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.5, bgcolor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: 2 }}>
                            <Radio size={14} className="pulse-animation" />
                            <Typography variant="caption" sx={{ fontWeight: 900 }}>LIVE FEED</Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>Tracking {zones.length} zones & 265 active assets</Typography>
                    </Stack>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button variant="outlined" startIcon={<Layers size={18} />} sx={{ borderRadius: 2, fontWeight: 700 }}>Toggle Heatmap</Button>
                    <Button variant="contained" color="secondary" startIcon={<Activity size={18} />} sx={{ borderRadius: 2, fontWeight: 800, px: 3, boxShadow: '0 8px 20px rgba(37, 99, 235, 0.2)' }}>Full Telemetry</Button>
                </Stack>
            </Box>

            <Grid container spacing={4}>
                {/* Real Map Interface */}
                <Grid item xs={12} lg={9}>
                    <Paper sx={{
                        height: { xs: 500, lg: 800 },
                        borderRadius: 3,
                        overflow: 'hidden',
                        position: 'relative',
                        border: `1px solid ${theme.palette.divider}`,
                        zIndex: 1,
                        boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
                    }}>
                        <MapContainer
                            center={[activeZone.lat, activeZone.lng]}
                            zoom={14}
                            scrollWheelZoom={true}
                            style={{ height: '100%', width: '100%' }}
                        >
                            <TileLayer
                                url={isLight
                                    ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                                    : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'}
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            />

                            <MapController center={[activeZone.lat, activeZone.lng]} />

                            {drivers.map((driver) => (
                                <Marker
                                    key={driver.id}
                                    position={[driver.lat, driver.lng]}
                                    icon={createDriverIcon(driver.speed > 0 ? '#10b981' : '#f59e0b')}
                                >
                                    <Popup className="custom-popup">
                                        <Box sx={{ p: 1 }}>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 900 }}>{driver.name}</Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Speed: {driver.speed}km/h</Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Total Leads: {driver.leads}</Typography>
                                            <Divider sx={{ my: 1 }} />
                                            <Button size="small" variant="contained" color="secondary" fullWidth sx={{ borderRadius: 1.5, fontSize: '0.65rem' }}>Live View</Button>
                                        </Box>
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>

                        {/* Top Floating Controls */}
                        <Box sx={{ position: 'absolute', top: 20, left: 20, zIndex: 1000, display: 'flex', gap: 2 }}>
                            <Paper sx={{ p: 1, borderRadius: 2, display: 'flex', gap: 1, bgcolor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)' }}>
                                {['Satellite', 'Street', 'Hybrid'].map(m => (
                                    <Button key={m} size="small" variant={m === 'Street' ? 'contained' : 'text'} sx={{ borderRadius: 1.5, fontSize: '0.65rem', fontWeight: 900, px: 2 }}>{m}</Button>
                                ))}
                            </Paper>
                        </Box>

                        {/* Leads Feed Overlay (Top Right) */}
                        <Box sx={{ position: 'absolute', top: 20, right: 20, zIndex: 1000, width: 280 }}>
                            <Paper sx={{
                                p: 2,
                                borderRadius: 3,
                                bgcolor: 'rgba(15, 23, 42, 0.9)',
                                color: 'white',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                                    <Typography variant="caption" sx={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recent Ad Leads</Typography>
                                    <Badge variant="dot" color="error"><Users size={16} /></Badge>
                                </Stack>
                                <Stack spacing={1.5}>
                                    {recentLeadsFromAds.map(lead => (
                                        <Box key={lead.id} sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 1, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.05)' }}>
                                            <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main', fontSize: '0.8rem', fontWeight: 900 }}>{lead.avatar}</Avatar>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 800, fontSize: '0.8rem' }}>{lead.name}</Typography>
                                                <Typography variant="caption" sx={{ opacity: 0.6, fontSize: '0.7rem' }}>{lead.adType} • {lead.time}</Typography>
                                            </Box>
                                        </Box>
                                    ))}
                                </Stack>
                            </Paper>
                        </Box>

                        {/* Zone Metrics Overlay (Bottom) */}
                        <Box sx={{ position: 'absolute', bottom: 30, left: 30, right: 30, zIndex: 1000 }}>
                            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                                <Paper sx={{
                                    p: 3,
                                    borderRadius: 3,
                                    bgcolor: isLight ? 'rgba(255,255,255,0.9)' : 'rgba(15, 23, 42, 0.9)',
                                    backdropFilter: 'blur(10px)',
                                    border: `1px solid ${theme.palette.divider}`,
                                    boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
                                }}>
                                    <Grid container spacing={3} alignItems="center">
                                        <Grid item xs={12} md={4}>
                                            <Stack direction="row" spacing={2} alignItems="center">
                                                <Box sx={{ p: 1.5, bgcolor: 'secondary.main', color: 'white', borderRadius: 2 }}>
                                                    <MapPin size={24} />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" sx={{ fontWeight: 800, opacity: 0.6, display: 'block' }}>SELECTED CORRIDOR</Typography>
                                                    <Typography variant="h5" sx={{ fontWeight: 900, letterSpacing: '-0.02em' }}>{selectedZone}</Typography>
                                                </Box>
                                            </Stack>
                                        </Grid>
                                        <Grid item xs={12} md={5}>
                                            <Stack direction="row" spacing={4}>
                                                <Box>
                                                    <Typography variant="caption" sx={{ fontWeight: 700, opacity: 0.6, display: 'block' }}>WEEKLY LEADS</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 900 }}>{activeZone.leads}</Typography>
                                                </Box>
                                                <Divider orientation="vertical" flexItem sx={{ opacity: 0.2 }} />
                                                <Box>
                                                    <Typography variant="caption" sx={{ fontWeight: 700, opacity: 0.6, display: 'block' }}>MOM GROWTH</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 900, color: 'success.main' }}>{activeZone.growth}</Typography>
                                                </Box>
                                                <Divider orientation="vertical" flexItem sx={{ opacity: 0.2 }} />
                                                <Box>
                                                    <Typography variant="caption" sx={{ fontWeight: 700, opacity: 0.6, display: 'block' }}>TRAFFIC IMPACT</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 900 }}>9.4/10</Typography>
                                                </Box>
                                            </Stack>
                                        </Grid>
                                        <Grid item xs={12} md={3}>
                                            <Button fullWidth variant="contained" color="secondary" sx={{ py: 1.5, borderRadius: 2, fontWeight: 900 }}>
                                                Generate Area Report
                                            </Button>
                                        </Grid>
                                    </Grid>
                                </Paper>
                            </motion.div>
                        </Box>
                    </Paper>
                </Grid>

                {/* Right Panel: Advanced Zone Selector */}
                <Grid item xs={12} lg={3}>
                    <Stack spacing={4}>
                        <Paper sx={{ p: 3, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                            <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Corridor Selection</Typography>
                            <Stack spacing={2}>
                                {zones.map((zone, idx) => (
                                    <Box
                                        key={idx}
                                        onClick={() => setSelectedZone(zone.name)}
                                        sx={{
                                            p: 2.5,
                                            borderRadius: 2.5,
                                            cursor: 'pointer',
                                            bgcolor: selectedZone === zone.name ? `${zone.color}10` : 'background.default',
                                            border: selectedZone === zone.name ? `2px solid ${zone.color}` : `1px solid ${theme.palette.divider}`,
                                            transition: 'all 0.2s ease',
                                            '&:hover': { borderColor: zone.color, transform: 'translateX(4px)' }
                                        }}
                                    >
                                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                                            <Box>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 900 }}>{zone.name}</Typography>
                                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>{zone.status}</Typography>
                                            </Box>
                                            <Box sx={{ textAlign: 'right' }}>
                                                <Typography variant="body2" sx={{ fontWeight: 900 }}>{zone.cars}</Typography>
                                                <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 800 }}>{zone.growth}</Typography>
                                            </Box>
                                        </Stack>
                                    </Box>
                                ))}
                            </Stack>
                        </Paper>

                        {/* Professional Ad Performance Card */}
                        <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'secondary.main', color: 'white', position: 'relative', overflow: 'hidden' }}>
                            <Box sx={{ position: 'absolute', top: -20, right: -20, opacity: 0.1 }}><Target size={120} /></Box>
                            <Typography variant="body2" sx={{ fontWeight: 900, mb: 2, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.8 }}>Campaign AI</Typography>
                            <Typography variant="h6" sx={{ fontWeight: 900, mb: 2 }}>High ROI Zone Detected</Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1.6, mb: 3 }}>
                                <b>{selectedZone}</b> is currently seeing 4.2x higher than average QR conversion. Deploying 5 more Fleet Assets here could yield <b>250+ additional leads</b>.
                            </Typography>
                            <Button fullWidth variant="contained" sx={{
                                bgcolor: 'white',
                                color: 'secondary.main',
                                fontWeight: 900,
                                py: 1.5,
                                borderRadius: 2,
                                '&:hover': { bgcolor: '#f8fafc' }
                            }}>
                                Deploy Assets
                            </Button>
                        </Paper>
                    </Stack>
                </Grid>
            </Grid>
        </Box>
    );
};

export default AgencyMapPage;
