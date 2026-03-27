import { Box, Container, Typography, Grid, Paper, Button, Chip, useTheme } from '@mui/material';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const CaseStudiesPage = () => {
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    const cases = [
        {
            brand: "Emirates NBD",
            title: isRtl ? "زيادة اعتماد الخدمات المصرفية الرقمية في وسط مدينة دبي" : "Driving Digital Banking Adoption in Downtown Dubai",
            metric: isRtl ? "زيادة 45%" : "45% Increase",
            metricLabel: isRtl ? "زيارات متجر التطبيقات" : "App Store Visits",
            img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80"
        },
        {
            brand: "Emaar Properties",
            title: isRtl ? "إطلاق موسم العطلات لمساكن وسط المدينة" : "Holiday Season Launch for Downtown Residences",
            metric: isRtl ? "12 مليون+" : "12M+",
            metricLabel: isRtl ? "انطباعات أسبوعية" : "Weekly Impressions",
            img: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?auto=format&fit=crop&q=80"
        }
    ];

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pt: 15, pb: 10, direction: isRtl ? 'rtl' : 'ltr' }}>
            <Container maxWidth="lg">
                <Box sx={{ mb: 10 }}>
                    <Typography variant="h1" sx={{ fontWeight: 900, mb: 3 }}>
                        {t('marketing.caseStudies.title')}
                    </Typography>
                    <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 800 }}>
                        {t('marketing.caseStudies.subtitle')}
                    </Typography>
                </Box>

                <Grid container spacing={6}>
                    {cases.map((item, i) => (
                        <Grid item xs={12} key={i}>
                            <Paper sx={{
                                overflow: 'hidden',
                                borderRadius: 8,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                                transition: 'transform 0.3s ease',
                                '&:hover': { transform: 'translateY(-8px)', borderColor: 'secondary.main' }
                            }}>
                                <Grid container direction={isRtl ? 'row-reverse' : 'row'}>
                                    <Grid item xs={12} md={5}>
                                        <Box sx={{ height: { xs: 300, md: '100%' }, backgroundImage: `url(${item.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                                    </Grid>
                                    <Grid item xs={12} md={7}>
                                        <Box sx={{ p: { xs: 4, md: 8 }, textAlign: 'start' }}>
                                            <Chip label={item.brand} size="small" variant="filled" sx={{ bgcolor: 'secondary.main', color: 'white', fontWeight: 900, mb: 3 }} />
                                            <Typography variant="h3" sx={{ fontWeight: 900, mb: 4, lineHeight: 1.2 }}>{item.title}</Typography>

                                            <Grid container spacing={4} sx={{ mb: 5 }}>
                                                <Grid item xs={6}>
                                                    <Typography variant="h4" sx={{ color: 'secondary.main', fontWeight: 900, display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        {item.metric} <TrendingUp size={24} style={{ transform: isRtl ? 'scaleX(-1)' : 'none' }} />
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>{item.metricLabel}</Typography>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <Typography variant="h4" sx={{ fontWeight: 900 }}>{t('marketing.caseStudies.verified')}</Typography>
                                                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>{t('marketing.caseStudies.dataAccuracy')}</Typography>
                                                </Grid>
                                            </Grid>

                                            <Button endIcon={<ArrowUpRight size={18} style={{ transform: isRtl ? 'scaleX(-1)' : 'none' }} />} sx={{ fontWeight: 800, fontSize: '1.1rem' }}>{t('marketing.caseStudies.readFull')}</Button>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default CaseStudiesPage;
