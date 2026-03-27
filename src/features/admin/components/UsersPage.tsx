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
    IconButton,
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Tabs,
    Tab,
    Drawer,
    Divider,
    LinearProgress
} from '@mui/material';
import {
    Search,
    Filter,
    MoreVertical,
    UserPlus,
    ShieldCheck,
    Ban,
    Mail,
    Download,
    CheckCircle2,
    Clock,
    UserCheck,
    Users,
    Car,
    Fingerprint,
    MapPin,
    X,
    FileText,
    ExternalLink
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const AdminUsersPage = () => {
    const theme = useTheme();
    const { i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const isLight = theme.palette.mode === 'light';

    const [tabValue, setTabValue] = useState(0);
    const [selectedUser, setSelectedUser] = useState<any>(null);

    const users = [
        {
            name: 'Emaar Properties',
            type: 'Agency',
            email: 'ads@emaar.ae',
            status: 'Active',
            joined: 'Jan 12, 2024',
            role: 'Premium',
            avatar: 'E'
        },
        {
            name: 'Ahmed Hassan',
            type: 'Driver',
            email: 'ahmed77@gmail.com',
            status: 'Pending',
            joined: 'Feb 02, 2024',
            role: 'Solo',
            avatar: 'A',
            details: {
                carModel: 'Tesla Model 3 (2024)',
                plate: 'D 12345',
                license: 'DXB-998-210',
                licenseExpiry: 'Dec 2028',
                drivingArea: ['Dubai Marina', 'JLT', 'SZR Corridor'],
                verifiedDocuments: ['License Front', 'License Back', 'Vehicle Reg'],
                idScore: 88
            }
        },
        {
            name: 'Emirates Group',
            type: 'Agency',
            email: 'marketing@emirates.com',
            status: 'Active',
            joined: 'Dec 05, 2023',
            role: 'Enterprise',
            avatar: 'E'
        },
        {
            name: 'Sajid Mohamed',
            type: 'Driver',
            email: 'sajid.m@outlook.com',
            status: 'Active',
            joined: 'Jan 28, 2024',
            role: 'Tier 1',
            avatar: 'S',
            details: {
                carModel: 'Toyota Camry Hybrid',
                plate: 'A 67890',
                license: 'AD-445-112',
                licenseExpiry: 'Jan 2030',
                drivingArea: ['Downtown', 'Business Bay'],
                verifiedDocuments: ['License Front', 'License Back', 'Vehicle Reg'],
                idScore: 99
            }
        },
        {
            name: 'Falcon Logistics',
            type: 'Agency',
            email: 'ops@falcon.ae',
            status: 'Suspended',
            joined: 'Nov 15, 2023',
            role: 'Business',
            avatar: 'F'
        },
        {
            name: 'Sara Khalil',
            type: 'Driver',
            email: 'sara.k@gmail.com',
            status: 'Active',
            joined: 'Feb 04, 2024',
            role: 'Solo',
            avatar: 'S',
            details: {
                carModel: 'Mercedes E-Class',
                plate: 'K 99821',
                license: 'SHJ-882-991',
                licenseExpiry: 'Aug 2027',
                drivingArea: ['Palm Jumeirah', 'Dubai Marina'],
                verifiedDocuments: ['License Front', 'License Back', 'Vehicle Reg'],
                idScore: 95
            }
        },
    ];

    const filteredUsers = tabValue === 0
        ? users
        : tabValue === 1
            ? users.filter(u => u.type === 'Agency')
            : users.filter(u => u.type === 'Driver');

    return (
        <Box sx={{ direction: isRtl ? 'rtl' : 'ltr' }}>
            {/* Header */}
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, letterSpacing: '-0.04em' }}>User Management</Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>Control access and permissions for all platform entities</Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button variant="outlined" startIcon={<Download size={18} />} sx={{ borderRadius: 3, fontWeight: 700 }}>Export CSV</Button>
                    <Button variant="contained" color="secondary" startIcon={<UserPlus size={18} />} sx={{ borderRadius: 3, fontWeight: 800, px: 3 }}>Onboard New User</Button>
                </Stack>
            </Box>

            {/* Quick Stats */}
            <Grid container spacing={4} sx={{ mb: 6 }}>
                {[
                    { label: 'Total Accounts', value: '4,520', icon: <Users size={20} />, color: theme.palette.secondary.main },
                    { label: 'Pending Verification', value: '14', icon: <Clock size={20} />, color: '#f59e0b' },
                    { label: 'Verified Partners', value: '1,280', icon: <ShieldCheck size={20} />, color: '#10b981' },
                    { label: 'Banned Enitities', value: '2', icon: <Ban size={20} />, color: theme.palette.error.main },
                ].map((stat, i) => (
                    <Grid item xs={12} sm={6} md={3} key={i}>
                        <Paper sx={{ p: 3, borderRadius: 5, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                            <Stack direction="row" spacing={2} alignItems="center">
                                <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: `${stat.color}15`, color: stat.color }}>{stat.icon}</Box>
                                <Box>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>{stat.label}</Typography>
                                    <Typography variant="h5" sx={{ fontWeight: 900 }}>{stat.value}</Typography>
                                </Box>
                            </Stack>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            {/* Main Content Area */}
            <Paper sx={{ borderRadius: 8, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', overflow: 'hidden' }}>
                <Box sx={{ p: 1, borderBottom: `1px solid ${theme.palette.divider}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                    <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{
                        '& .MuiTab-root': { fontWeight: 800, minWidth: 120, borderRadius: 2, m: 1 },
                        '& .Mui-selected': { color: 'secondary.main' }
                    }}>
                        <Tab label="All Entities" />
                        <Tab label="Agencies" />
                        <Tab label="Drivers" />
                    </Tabs>
                    <Box sx={{ px: 2, py: 1, display: 'flex', gap: 2 }}>
                        <TextField
                            placeholder="Find by name or email..."
                            size="small"
                            InputProps={{
                                startAdornment: <Search size={16} style={{ marginRight: 8, opacity: 0.5 }} />,
                                sx: { borderRadius: 3, width: { xs: '100%', sm: 300 } }
                            }}
                        />
                        <Button variant="outlined" startIcon={<Filter size={16} />} sx={{ borderRadius: 3, fontWeight: 700, fontSize: '0.8rem' }}>Filters</Button>
                    </Box>
                </Box>

                <TableContainer>
                    <Table>
                        <TableHead sx={{ bgcolor: isLight ? '#f8fafc' : 'rgba(255,255,255,0.02)' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 900, py: 3 }}>USER / TITLE</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>ENTITY TYPE</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>ACCOUNT LEVEL</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>JOINED DATE</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>STATUS</TableCell>
                                <TableCell sx={{ fontWeight: 900 }} align="right">OPERATIONS</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredUsers.map((user, i) => (
                                <TableRow
                                    key={i}
                                    sx={{ '&:hover': { bgcolor: 'rgba(37, 99, 235, 0.02)', cursor: 'pointer' } }}
                                    onClick={() => user.type === 'Driver' && setSelectedUser(user)}
                                >
                                    <TableCell>
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <Avatar sx={{ bgcolor: user.type === 'Agency' ? 'trust.main' : 'secondary.main', fontWeight: 900, fontSize: '0.9rem' }}>
                                                {user.name.charAt(0)}
                                            </Avatar>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 800 }}>{user.name}</Typography>
                                                <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={user.type}
                                            size="small"
                                            sx={{
                                                fontWeight: 800,
                                                borderRadius: 1.5,
                                                bgcolor: 'background.default',
                                                border: `1px solid ${theme.palette.divider}`,
                                                fontSize: '0.7rem'
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 700 }}>{user.role}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="caption" sx={{ fontWeight: 600 }}>{user.joined}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            icon={<CheckCircle2 size={14} />}
                                            label={user.status}
                                            size="small"
                                            sx={{
                                                fontWeight: 900,
                                                borderRadius: 1.5,
                                                bgcolor: user.status === 'Active' ? 'success.light' : user.status === 'Pending' ? 'warning.light' : 'error.light',
                                                color: user.status === 'Active' ? 'success.contrastText' : user.status === 'Pending' ? 'warning.contrastText' : 'error.contrastText',
                                                fontSize: '0.65rem'
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                                            <IconButton size="small"><Mail size={18} /></IconButton>
                                            <IconButton size="small"><UserCheck size={18} /></IconButton>
                                            <IconButton size="small" onClick={() => setSelectedUser(user)}><MoreVertical size={18} /></IconButton>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <Box sx={{ p: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${theme.palette.divider}` }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>Showing 6 of 4,520 accounts</Typography>
                    <Stack direction="row" spacing={1}>
                        <Button disabled size="small">Previous</Button>
                        <Button variant="contained" color="secondary" size="small" sx={{ borderRadius: 1.5, minWidth: 32 }}>1</Button>
                        <Button size="small" sx={{ minWidth: 32 }}>2</Button>
                        <Button size="small" sx={{ minWidth: 32 }}>3</Button>
                        <Button size="small">Next</Button>
                    </Stack>
                </Box>
            </Paper>

            {/* Verification & Detail Drawer */}
            <Drawer
                anchor={isRtl ? 'left' : 'right'}
                open={!!selectedUser}
                onClose={() => setSelectedUser(null)}
                PaperProps={{
                    sx: { width: { xs: '100%', sm: 500 }, borderLeft: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }
                }}
            >
                {selectedUser && (
                    <Box sx={{ p: 4 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                            <Typography variant="h5" sx={{ fontWeight: 900 }}>User Intelligence</Typography>
                            <IconButton onClick={() => setSelectedUser(null)}><X size={24} /></IconButton>
                        </Box>

                        <Stack spacing={4}>
                            {/* Profile Header */}
                            <Box sx={{ textAlign: 'center', p: 4, bgcolor: 'background.default', borderRadius: 6, border: `1px solid ${theme.palette.divider}` }}>
                                <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: 'secondary.main', fontSize: '2rem', fontWeight: 900 }}>{selectedUser.avatar}</Avatar>
                                <Typography variant="h6" sx={{ fontWeight: 900 }}>{selectedUser.name}</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{selectedUser.email}</Typography>
                                <Chip label={selectedUser.status} color={selectedUser.status === 'Active' ? 'success' : 'warning'} sx={{ fontWeight: 900, borderRadius: 1.5 }} />
                            </Box>

                            {selectedUser.type === 'Driver' && selectedUser.details && (
                                <>
                                    {/* Car Details */}
                                    <Box>
                                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                            <Car size={18} color={theme.palette.secondary.main} />
                                            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Vehicle Registration</Typography>
                                        </Stack>
                                        <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
                                            <Grid container spacing={2}>
                                                <Grid item xs={6}>
                                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Model</Typography>
                                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{selectedUser.details.carModel}</Typography>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Plate</Typography>
                                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{selectedUser.details.plate}</Typography>
                                                </Grid>
                                            </Grid>
                                        </Paper>
                                    </Box>

                                    {/* License Details */}
                                    <Box>
                                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                            <Fingerprint size={18} color={theme.palette.secondary.main} />
                                            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Driving Credentials</Typography>
                                        </Stack>
                                        <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
                                            <Grid container spacing={2}>
                                                <Grid item xs={6}>
                                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>License #</Typography>
                                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{selectedUser.details.license}</Typography>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Expiry</Typography>
                                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{selectedUser.details.licenseExpiry}</Typography>
                                                </Grid>
                                            </Grid>
                                        </Paper>
                                    </Box>

                                    {/* Driving Territory */}
                                    <Box>
                                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                            <MapPin size={18} color={theme.palette.secondary.main} />
                                            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Primary Driving Territory</Typography>
                                        </Stack>
                                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                            {selectedUser.details.drivingArea.map((area: string) => (
                                                <Chip key={area} label={area} size="small" variant="outlined" sx={{ borderRadius: 1.5, fontWeight: 700 }} />
                                            ))}
                                        </Box>
                                    </Box>

                                    {/* Documents */}
                                    <Box>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 2 }}>Submitted Documents</Typography>
                                        <Stack spacing={1}>
                                            {selectedUser.details.verifiedDocuments.map((doc: string) => (
                                                <Paper key={doc} variant="outlined" sx={{ p: 1.5, borderRadius: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <Stack direction="row" spacing={2} alignItems="center">
                                                        <FileText size={16} />
                                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{doc}.pdf</Typography>
                                                    </Stack>
                                                    <IconButton size="small"><ExternalLink size={14} /></IconButton>
                                                </Paper>
                                            ))}
                                        </Stack>
                                    </Box>

                                    {/* ID Verification Score */}
                                    <Box sx={{ p: 3, borderRadius: 4, bgcolor: 'background.default', border: `1px solid ${theme.palette.divider}` }}>
                                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                            <Typography variant="caption" sx={{ fontWeight: 800 }}>ID-Trust Index</Typography>
                                            <Typography variant="caption" sx={{ fontWeight: 900, color: 'success.main' }}>{selectedUser.details.idScore}% Confidence</Typography>
                                        </Stack>
                                        <LinearProgress variant="determinate" value={selectedUser.details.idScore} sx={{ height: 6, borderRadius: 3, bgcolor: 'rgba(0,0,0,0.05)', '& .MuiLinearProgress-bar': { bgcolor: 'success.main' } }} />
                                    </Box>

                                    <Divider />

                                    {/* Actions */}
                                    {selectedUser.status === 'Pending' ? (
                                        <Grid container spacing={2}>
                                            <Grid item xs={6}>
                                                <Button fullWidth variant="outlined" color="error" sx={{ borderRadius: 3, fontWeight: 800 }}>Reject</Button>
                                            </Grid>
                                            <Grid item xs={6}>
                                                <Button fullWidth variant="contained" color="success" sx={{ borderRadius: 3, fontWeight: 900 }}>Approve</Button>
                                            </Grid>
                                        </Grid>
                                    ) : (
                                        <Button fullWidth variant="outlined" sx={{ borderRadius: 3, fontWeight: 800 }}>Suspend Account</Button>
                                    )}
                                </>
                            )}
                        </Stack>
                    </Box>
                )}
            </Drawer>
        </Box>
    );
};

export default AdminUsersPage;
