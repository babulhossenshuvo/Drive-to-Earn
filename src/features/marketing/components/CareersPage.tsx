import { Box, Container, Typography, Grid, Paper, Stack, Button, Chip, useTheme } from '@mui/material';
import { MapPin, Zap, Rocket } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const CareersPage = () => {
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isLight = theme.palette.mode === 'light';
    const isRtl = i18n.language === 'ar';

    const jobs = [
        { title: "Senior Backend Engineer", dept: "Engineering", location: "Dubai, Remote", type: "Full-time" },
        { title: "Growth Marketing Manager", dept: "Marketing", location: "Dubai, Hybrid", type: "Full-time" },
        { title: "Hardware Operations lead", dept: "Robotics", location: "Dubai", type: "Full-time" },
        { title: "Brand Partnerships Executive", dept: "Sales", location: "Abu Dhabi", type: "Full-time" },
    ];

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pt: 15, pb: 10, direction: isRtl ? 'rtl' : 'ltr' }}>
            <Container maxWidth="lg">
                <Box sx={{ mb: 10, textAlign: 'center' }}>
                    <Typography variant="h1" sx={{ fontWeight: 900, mb: 3 }}>
                        {t('marketing.careers.title')}
                    </Typography>
                    <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
                        {t('marketing.careers.subtitle')}
                    </Typography>
                </Box>

                <Grid container spacing={4} sx={{ mb: 15 }}>
                    {[
                        { icon: <Zap />, title: t('marketing.careers.fastPaced'), desc: t('marketing.careers.fastPacedDesc') },
                        { icon: <Rocket />, title: t('marketing.careers.innovation'), desc: t('marketing.careers.innovationDesc') },
                    ].map((item, i) => (
                        <Grid item xs={12} md={6} key={i}>
                            <Paper sx={{ p: 4, borderRadius: 6, display: 'flex', gap: 3, alignItems: 'center', border: `1px solid ${theme.palette.divider}` }}>
                                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(37, 99, 235, 0.1)', color: 'secondary.main' }}>{item.icon}</Box>
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 800 }}>{item.title}</Typography>
                                    <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                                </Box>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>

                <Typography variant="h4" sx={{ fontWeight: 900, mb: 5 }}>{t('marketing.careers.openPositions')}</Typography>
                <Stack spacing={3}>
                    {jobs.map((job, i) => (
                        <Paper key={i} sx={{
                            p: 4,
                            borderRadius: 6,
                            border: `1px solid ${theme.palette.divider}`,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 3,
                            transition: 'all 0.3s ease',
                            '&:hover': { bgcolor: isLight ? '#f8fafc' : 'rgba(255,255,255,0.02)', borderColor: 'secondary.main' }
                        }}>
                            <Box>
                                <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>{job.title}</Typography>
                                <Stack direction="row" spacing={2}>
                                    <Chip label={job.dept} size="small" variant="outlined" sx={{ borderRadius: 1.5 }} />
                                    <Stack direction="row" spacing={0.5} alignItems="center">
                                        <MapPin size={14} />
                                        <Typography variant="caption">{job.location}</Typography>
                                    </Stack>
                                </Stack>
                            </Box>
                            <Button variant="contained" color="secondary" sx={{ borderRadius: 3, fontWeight: 800 }}>{t('marketing.careers.apply')}</Button>
                        </Paper>
                    ))}
                </Stack>
            </Container>
        </Box>
    );
};

export default CareersPage;
