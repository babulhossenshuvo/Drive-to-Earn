import React, { useState } from 'react';
import {
    Box,
    Grid,
    Paper,
    Typography,
    Stack,
    Button,
    TextField,
    MenuItem,
    Chip,
    useTheme
} from '@mui/material';
import {
    Car,
    Fingerprint,
    MapPin,
    ShieldCheck,
    Upload,
    CheckCircle2,
    Clock,
    AlertCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const DriverProfilePage = () => {
    const theme = useTheme();
    const { i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    const [status, setStatus] = useState<'not_submitted' | 'pending' | 'verified'>('not_submitted');

    const zones = ['Dubai Marina', 'Downtown Dubai', 'JLT', 'Business Bay', 'DIFC', 'Palm Jumeirah', 'Abu Dhabi City'];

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
            {/* Header */}
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, letterSpacing: '-0.04em' }}>Vehicle & Identity</Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>Submit your details for platform verification and campaign eligibility</Typography>
                </Box>
                {status === 'pending' && (
                    <Chip
                        icon={<Clock size={16} />}
                        label="Verification Pending Review"
                        sx={{ bgcolor: 'warning.light', color: 'warning.contrastText', fontWeight: 900, px: 2, py: 2.5, borderRadius: 3 }}
                    />
                )}
                {status === 'verified' && (
                    <Chip
                        icon={<ShieldCheck size={16} />}
                        label="Account Verified"
                        sx={{ bgcolor: 'success.main', color: 'white', fontWeight: 900, px: 2, py: 2.5, borderRadius: 3 }}
                    />
                )}
            </Box>

            <motion.div variants={container} initial="hidden" animate="show">
                <Grid container spacing={4}>
                    {/* Left Column: Forms */}
                    <Grid item xs={12} lg={8}>
                        <Stack spacing={4}>
                            {/* Car Details */}
                            <motion.div variants={item}>
                                <Paper sx={{ p: 4, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
                                        <Box sx={{ p: 1.5, bgcolor: 'secondary.main', color: 'white', borderRadius: 3 }}><Car size={24} /></Box>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>Vehicle Information</Typography>
                                    </Stack>
                                    <Grid container spacing={3}>
                                        <Grid item xs={12} md={6}>
                                            <TextField fullWidth label="Car Make & Model" placeholder="e.g. Tesla Model 3" variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} />
                                        </Grid>
                                        <Grid item xs={12} md={3}>
                                            <TextField fullWidth label="Year" placeholder="2024" variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} />
                                        </Grid>
                                        <Grid item xs={12} md={3}>
                                            <TextField fullWidth label="Color" placeholder="Pearl White" variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} />
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <TextField fullWidth label="Plate Number" placeholder="D 12345" variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} />
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <TextField fullWidth select label="Emirate" defaultValue="Dubai" variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}>
                                                {['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'UAQ', 'Fujairah', 'RAK'].map(e => <MenuItem key={e} value={e}>{e}</MenuItem>)}
                                            </TextField>
                                        </Grid>
                                    </Grid>
                                </Paper>
                            </motion.div>

                            {/* License Details */}
                            <motion.div variants={item}>
                                <Paper sx={{ p: 4, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
                                        <Box sx={{ p: 1.5, bgcolor: 'secondary.main', color: 'white', borderRadius: 3 }}><Fingerprint size={24} /></Box>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>Driving License & Documents</Typography>
                                    </Stack>
                                    <Grid container spacing={3}>
                                        <Grid item xs={12} md={6}>
                                            <TextField fullWidth label="License Number" variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} />
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <TextField fullWidth label="Expiry Date" type="date" InputLabelProps={{ shrink: true }} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} />
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <Box sx={{
                                                p: 3,
                                                border: `2px dashed ${theme.palette.divider}`,
                                                borderRadius: 4,
                                                textAlign: 'center',
                                                cursor: 'pointer',
                                                '&:hover': { bgcolor: 'rgba(37, 99, 235, 0.02)', borderColor: 'secondary.main' }
                                            }}>
                                                <Upload size={24} style={{ marginBottom: 8, opacity: 0.5 }} />
                                                <Typography variant="body2" sx={{ fontWeight: 700 }}>Upload License (Front)</Typography>
                                            </Box>
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <Box sx={{
                                                p: 3,
                                                border: `2px dashed ${theme.palette.divider}`,
                                                borderRadius: 4,
                                                textAlign: 'center',
                                                cursor: 'pointer',
                                                '&:hover': { bgcolor: 'rgba(37, 99, 235, 0.02)', borderColor: 'secondary.main' }
                                            }}>
                                                <Upload size={24} style={{ marginBottom: 8, opacity: 0.5 }} />
                                                <Typography variant="body2" sx={{ fontWeight: 700 }}>Upload License (Back)</Typography>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </Paper>
                            </motion.div>

                            {/* Driving Area */}
                            <motion.div variants={item}>
                                <Paper sx={{ p: 4, borderRadius: 3, border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
                                        <Box sx={{ p: 1.5, bgcolor: 'secondary.main', color: 'white', borderRadius: 3 }}><MapPin size={24} /></Box>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>Primary Driving Territory</Typography>
                                    </Stack>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontWeight: 500 }}>Tell us where you drive most often to match with the best campaigns.</Typography>
                                    <Grid container spacing={2}>
                                        {zones.map(zone => (
                                            <Grid item key={zone}>
                                                <Chip
                                                    label={zone}
                                                    onClick={() => { }}
                                                    variant="outlined"
                                                    sx={{
                                                        borderRadius: 2,
                                                        fontWeight: 700,
                                                        px: 1,
                                                        '&:hover': { bgcolor: 'secondary.main', color: 'white', borderColor: 'secondary.main' }
                                                    }}
                                                />
                                            </Grid>
                                        ))}
                                    </Grid>
                                    <Box sx={{ mt: 4, height: 200, borderRadius: 4, bgcolor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${theme.palette.divider}` }}>
                                        <Stack alignItems="center" spacing={1} sx={{ opacity: 0.4 }}>
                                            <MapPin size={32} />
                                            <Typography variant="caption">Interactive Heatmap Selection Coming Soon</Typography>
                                        </Stack>
                                    </Box>
                                </Paper>
                            </motion.div>

                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                                <Button variant="outlined" sx={{ borderRadius: 3, px: 4, fontWeight: 700 }}>Discard</Button>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    onClick={() => setStatus('pending')}
                                    sx={{ borderRadius: 3, px: 6, py: 1.5, fontWeight: 900, boxShadow: '0 8px 20px rgba(37, 99, 235, 0.2)' }}
                                >
                                    Submit for Verification
                                </Button>
                            </Box>
                        </Stack>
                    </Grid>

                    {/* Right Column: Status & Tips */}
                    <Grid item xs={12} lg={4}>
                        <Stack spacing={4}>
                            <motion.div variants={item}>
                                <Paper sx={{ p: 4, borderRadius: 4, bgcolor: 'background.default', border: `1px solid ${theme.palette.divider}` }}>
                                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Verification Path</Typography>
                                    <Stack spacing={3}>
                                        {[
                                            { label: 'Basic Info', done: true },
                                            { label: 'Vehicle Details', done: true },
                                            { label: 'License Documents', done: false },
                                            { label: 'Area Intent', done: false },
                                            { label: 'Admin Approval', done: false },
                                        ].map((step, i) => (
                                            <Stack key={i} direction="row" spacing={2} alignItems="center">
                                                <Box sx={{
                                                    width: 24,
                                                    height: 24,
                                                    borderRadius: '50%',
                                                    bgcolor: step.done ? 'success.main' : 'transparent',
                                                    border: `2px solid ${step.done ? 'success.main' : theme.palette.divider}`,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'white'
                                                }}>
                                                    {step.done ? <CheckCircle2 size={14} /> : <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 900 }}>{i + 1}</Typography>}
                                                </Box>
                                                <Typography variant="body2" sx={{ fontWeight: 800, opacity: step.done ? 1 : 0.5 }}>{step.label}</Typography>
                                            </Stack>
                                        ))}
                                    </Stack>
                                </Paper>
                            </motion.div>

                            <motion.div variants={item}>
                                <Paper sx={{ p: 4, borderRadius: 4, bgcolor: 'secondary.main', color: 'white' }}>
                                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                                        <AlertCircle size={24} />
                                        <Typography variant="h6" sx={{ fontWeight: 900 }}>Why verify?</Typography>
                                    </Stack>
                                    <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1.6, fontWeight: 500, mb: 3 }}>
                                        Verified drivers get priority access to premium wraps (wrapped cars earn 2.5x more) and exclusive campaigns in high-value zones like Downtown Dubai.
                                    </Typography>
                                    <Button fullWidth variant="contained" sx={{ bgcolor: 'white', color: 'secondary.main', fontWeight: 900, borderRadius: 3 }}>
                                        Read Benefits
                                    </Button>
                                </Paper>
                            </motion.div>
                        </Stack>
                    </Grid>
                </Grid>
            </motion.div>
        </Box>
    );
};

export default DriverProfilePage;
