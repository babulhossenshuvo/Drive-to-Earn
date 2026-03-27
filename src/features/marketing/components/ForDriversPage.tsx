import { Box, Container, Typography, Grid, Paper, Stack, Button, useTheme } from '@mui/material';
import { DollarSign, ShieldCheck, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const ForDriversPage = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    const benefits = [
        { icon: <DollarSign />, title: t('marketing.forDrivers.benefit1'), desc: t('marketing.forDrivers.benefit1Desc') },
        { icon: <ShieldCheck />, title: t('marketing.forDrivers.benefit2'), desc: t('marketing.forDrivers.benefit2Desc') },
        { icon: <Clock />, title: t('marketing.forDrivers.benefit3'), desc: t('marketing.forDrivers.benefit3Desc') },
    ];

    const steps = t('marketing.forDrivers.steps', { returnObjects: true }) as string[];

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pt: 15, pb: 10, direction: isRtl ? 'rtl' : 'ltr' }}>
            <Container maxWidth="lg">
                <Grid container spacing={10} alignItems="center" sx={{ mb: 15 }}>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h1" sx={{ fontWeight: 900, mb: 4, lineHeight: 1.1 }}>
                            {t('marketing.forDrivers.title')}
                        </Typography>
                        <Typography variant="h6" color="text.secondary" sx={{ mb: 6, fontWeight: 400, lineHeight: 1.6 }}>
                            {t('marketing.forDrivers.subtitle')}
                        </Typography>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            onClick={() => navigate('/login/driver')}
                            sx={{ py: 2, px: 6, borderRadius: 4, fontWeight: 900, fontSize: '1.2rem' }}
                        >
                            {t('marketing.forDrivers.becomeDriver')}
                        </Button>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Box
                            sx={{
                                width: '100%',
                                height: 450,
                                borderRadius: 10,
                                bgcolor: 'primary.main',
                                overflow: 'hidden',
                                boxShadow: '0 32px 64px rgba(0,0,0,0.3)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <Typography variant="h2" sx={{ fontWeight: 900, color: 'white', opacity: 0.1 }}>PREMIUM WRAPS</Typography>
                        </Box>
                    </Grid>
                </Grid>

                <Grid container spacing={4} sx={{ mb: 20 }}>
                    {benefits.map((benefit, i) => (
                        <Grid item xs={12} md={4} key={i}>
                            <Paper sx={{ p: 5, borderRadius: 6, height: '100%', border: `1px solid ${theme.palette.divider}` }}>
                                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(37, 99, 235, 0.1)', color: 'secondary.main', mb: 3, display: 'inline-flex' }}>{benefit.icon}</Box>
                                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>{benefit.title}</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>{benefit.desc}</Typography>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>

                <Box sx={{ p: 8, borderRadius: 8, bgcolor: 'primary.main', color: 'white', textAlign: 'center' }}>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 4 }}>{t('marketing.forDrivers.howItWorks')}</Typography>
                    <Grid container spacing={4}>
                        {steps.map((step, i) => (
                            <Grid item xs={12} sm={3} key={i}>
                                <Stack alignItems="center" spacing={2}>
                                    <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: 'secondary.main', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.5rem' }}>{i + 1}</Box>
                                    <Typography variant="h6" sx={{ fontWeight: 800 }}>{step}</Typography>
                                </Stack>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
};

export default ForDriversPage;
