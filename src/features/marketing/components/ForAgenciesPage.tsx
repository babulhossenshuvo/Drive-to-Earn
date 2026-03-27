import { Box, Container, Typography, Grid, Paper, Stack, Button, useTheme } from '@mui/material';
import { BarChart3, Target, MousePointer2, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const ForAgenciesPage = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    const solutions = [
        { icon: <BarChart3 />, title: t('marketing.forAgencies.s1'), desc: t('marketing.forAgencies.s1Desc') },
        { icon: <Target />, title: t('marketing.forAgencies.s2'), desc: t('marketing.forAgencies.s2Desc') },
        { icon: <MousePointer2 />, title: t('marketing.forAgencies.s3'), desc: t('marketing.forAgencies.s3Desc') },
        { icon: <ShieldCheck />, title: t('marketing.forAgencies.s4'), desc: t('marketing.forAgencies.s4Desc') },
    ];

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pt: 15, pb: 10, direction: isRtl ? 'rtl' : 'ltr' }}>
            <Container maxWidth="lg">
                <Box sx={{ mb: 15, textAlign: 'center' }}>
                    <Typography variant="h1" sx={{ fontWeight: 900, mb: 4 }}>
                        {t('marketing.forAgencies.title')}
                    </Typography>
                    <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 900, mx: 'auto', mb: 6 }}>
                        {t('marketing.forAgencies.subtitle')}
                    </Typography>
                    <Button
                        variant="contained"
                        color="secondary"
                        size="large"
                        onClick={() => navigate('/login/agency')}
                        sx={{ py: 2, px: 8, borderRadius: 4, fontWeight: 900, fontSize: '1.2rem' }}
                    >
                        {t('marketing.forAgencies.demo')}
                    </Button>
                </Box>

                <Grid container spacing={4} sx={{ mb: 20 }}>
                    {solutions.map((item, i) => (
                        <Grid item xs={12} sm={6} key={i}>
                            <Paper sx={{ p: 6, borderRadius: 8, height: '100%', border: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper' }}>
                                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(37, 99, 235, 0.1)', color: 'secondary.main', mb: 4, display: 'inline-flex' }}>{item.icon}</Box>
                                <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>{item.title}</Typography>
                                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '1.1rem' }}>{item.desc}</Typography>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>

                <Box sx={{ bgcolor: 'primary.main', borderRadius: 10, p: { xs: 6, md: 12 }, textAlign: 'center', color: 'white' }}>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 4 }}>{t('marketing.forAgencies.ready')}</Typography>
                    <Typography variant="h6" sx={{ mb: 8, opacity: 0.8 }}>{t('marketing.forAgencies.integrate')}</Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center">
                        <Button variant="contained" color="secondary" size="large" sx={{ py: 2, px: 6, borderRadius: 3, fontWeight: 900 }}>{t('marketing.forAgencies.getAccess')}</Button>
                        <Button variant="outlined" color="inherit" size="large" sx={{ py: 2, px: 6, borderRadius: 3, fontWeight: 700 }}>{t('marketing.forAgencies.viewInventory')}</Button>
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
};

export default ForAgenciesPage;
