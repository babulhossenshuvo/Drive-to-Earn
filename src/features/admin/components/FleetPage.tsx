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
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    LinearProgress,
    TextField
} from '@mui/material';
import {
    Car,
    MapPin,
    ShieldCheck,
    MoreHorizontal,
    Activity,
    Globe,
    Search
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const AdminFleetPage = () => {
    const theme = useTheme();
    const { i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const isLight = theme.palette.mode === 'light';

    const fleetStats = [
        { label: 'Total Managed Vehicles', value: '1,842', change: '+124', color: theme.palette.secondary.main },
        { label: 'Active on Network', value: '1,520', change: '82%', color: '#10b981' },
        { label: 'Cloud-Sync Active', value: '1,840', change: '99.8%', color: '#3b82f6' },
        { label: 'System Incidents', value: '0', change: 'All Green', color: '#f59e0b' },
    ];

    const globalVehicles = [
        { plate: 'D 12345', type: 'Premium', agency: 'Emaar Properties', driver: 'Ahmed H.', status: 'Active', region: 'Dubai Marina', power: 92 },
        { plate: 'A 67890', type: 'Hybrid', agency: 'Emirates Group', driver: 'Sajid M.', status: 'Active', region: 'JLT', power: 65 },
        { plate: 'L 55432', type: 'SUV Luxury', agency: 'Falcon Logistics', driver: 'Emily S.', status: 'Active', region: 'Downtown', power: 22 },
        { plate: 'K 99821', type: 'Electric', agency: 'Damac Hills', driver: 'Zaid K.', status: 'Active', region: 'Business Bay', power: 88 },
        { plate: 'F 44521', type: 'Enterprise', agency: 'Meraas', driver: 'Omar F.', status: 'Service', region: 'DIFC', power: 100 },
    ];

    return (
        <Box sx={{ direction: isRtl ? 'rtl' : 'ltr' }}>
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, letterSpacing: '-0.04em' }}>Global Fleet Infrastructure</Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>Global monitoring and management of all registered advertising assets</Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button variant="outlined" startIcon={<Globe size={18} />} sx={{ borderRadius: 3, fontWeight: 700 }}>Map Overview</Button>
                    <Button variant="contained" color="secondary" sx={{ borderRadius: 3, fontWeight: 800, px: 3 }}>System Audit</Button>
                </Stack>
            </Box>

            <Grid container spacing={4} sx={{ mb: 6 }}>
                {fleetStats.map((stat, i) => (
                    <Grid item xs={12} sm={6} md={3} key={i}>
                        <Paper sx={{ p: 4, borderRadius: 6, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 800, textTransform: 'uppercase', mb: 1.5, display: 'block' }}>{stat.label}</Typography>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography variant="h4" sx={{ fontWeight: 900 }}>{stat.value}</Typography>
                                <Chip label={stat.change} size="small" sx={{ bgcolor: `${stat.color}15`, color: stat.color, fontWeight: 900, borderRadius: 1.5 }} />
                            </Stack>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            <Paper sx={{ borderRadius: 8, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', overflow: 'hidden' }}>
                <Box sx={{ p: 4, bgcolor: isLight ? '#f8fafc' : 'rgba(255,255,255,0.02)', borderBottom: `1px solid ${theme.palette.divider}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>Master Network Registry</Typography>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <TextField size="small" placeholder="Find by plate or agency..." InputProps={{ startAdornment: <Search size={16} style={{ marginRight: 8, opacity: 0.5 }} />, sx: { borderRadius: 3, width: 300 } }} />
                    </Box>
                </Box>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 900, py: 3 }}>VEHICLE / PLATE</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>MANAGING AGENCY</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>OPERATOR</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>REGION</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>HW STATUS</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>CONNECTIVITY</TableCell>
                                <TableCell sx={{ fontWeight: 900 }} align="right">ACTIONS</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {globalVehicles.map((v, i) => (
                                <TableRow key={i} sx={{ '&:hover': { bgcolor: 'rgba(37,99,235,0.02)' } }}>
                                    <TableCell>
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <Avatar sx={{ bgcolor: 'background.default', border: `1px solid ${theme.palette.divider}`, color: 'text.primary' }}>
                                                <Car size={18} />
                                            </Avatar>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 800 }}>{v.plate}</Typography>
                                                <Typography variant="caption" color="text.secondary">{v.type}</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 700 }}>{v.agency}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{v.driver}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <MapPin size={14} color={theme.palette.secondary.main} />
                                            <Typography variant="body2" sx={{ fontWeight: 700 }}>{v.region}</Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Box sx={{ width: 100 }}>
                                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                                                <Typography variant="caption" sx={{ fontWeight: 800 }}>{v.power}%</Typography>
                                            </Stack>
                                            <LinearProgress variant="determinate" value={v.power} sx={{ height: 4, borderRadius: 2, bgcolor: 'rgba(0,0,0,0.05)', '& .MuiLinearProgress-bar': { bgcolor: v.power < 25 ? 'error.main' : 'secondary.main' } }} />
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Chip label="5G-Encrypted" size="small" icon={<ShieldCheck size={14} />} sx={{ fontWeight: 900, fontSize: '0.65rem', borderRadius: 1.5, bgcolor: 'success.light', color: 'success.contrastText' }} />
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton size="small"><Activity size={18} /></IconButton>
                                        <IconButton size="small"><MoreHorizontal size={18} /></IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Box>
    );
};

export default AdminFleetPage;
