import { Box, Container, Typography, Grid, Paper, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { Users, Target, Globe, Award } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const AboutPage = () => {
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isLight = theme.palette.mode === 'light';
    const isRtl = i18n.language === 'ar';

    const values = [
        { icon: <Target size={32} />, title: t('marketing.about.v1'), desc: t('marketing.about.v1Desc') },
        { icon: <Users size={32} />, title: t('marketing.about.v2'), desc: t('marketing.about.v2Desc') },
        { icon: <Globe size={32} />, title: t('marketing.about.v3'), desc: t('marketing.about.v3Desc') },
        { icon: <Award size={32} />, title: t('marketing.about.v4'), desc: t('marketing.about.v4Desc') },
    ];

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pt: 15, pb: 10, direction: isRtl ? 'rtl' : 'ltr' }}>
            <Container maxWidth="lg">
                {/* Hero Section */}
                <Box sx={{ mb: 15, textAlign: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Typography variant="h1" sx={{ fontWeight: 900, mb: 3, fontSize: { xs: '3rem', md: '5rem' } }}>
                            {t('marketing.about.title').split('OOH')[0]} <Box component="span" sx={{ color: 'secondary.main' }}>OOH</Box> {t('marketing.about.title').split('OOH')[1]}
                        </Typography>
                        <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.6 }}>
                            {t('marketing.about.subtitle')}
                        </Typography>
                    </motion.div>
                </Box>

                {/* Mission Section */}
                <Grid container spacing={8} alignItems="center" sx={{ mb: 20 }}>
                    <Grid item xs={12} md={6}>
                        <motion.div
                            initial={{ opacity: 0, x: isRtl ? 40 : -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Typography variant="h2" sx={{ fontWeight: 900, mb: 4 }}>{t('marketing.about.mission')}</Typography>
                            <Typography variant="body1" sx={{ fontSize: '1.2rem', color: 'text.secondary', mb: 4, lineHeight: 1.8 }}>
                                {t('marketing.about.missionDesc1')}
                            </Typography>
                            <Typography variant="body1" sx={{ fontSize: '1.2rem', color: 'text.secondary', lineHeight: 1.8 }}>
                                {t('marketing.about.missionDesc2')}
                            </Typography>
                        </motion.div>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Box
                            sx={{
                                height: 400,
                                borderRadius: 8,
                                bgcolor: isLight ? 'rgba(37, 99, 235, 0.05)' : 'rgba(37, 99, 235, 0.1)',
                                border: `1px solid ${theme.palette.divider}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                                position: 'relative'
                            }}
                        >
                            <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '200%', height: '200%', background: 'radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, transparent 70%)' }} />
                            <Typography variant="h4" sx={{ fontWeight: 900, color: 'secondary.main', position: 'relative' }}>AERODYNAMIC DESIGN</Typography>
                        </Box>
                    </Grid>
                </Grid>

                {/* Values Section */}
                <Typography variant="h3" align="center" sx={{ fontWeight: 900, mb: 8 }}>{t('marketing.about.values')}</Typography>
                <Grid container spacing={4}>
                    {values.map((value, i) => (
                        <Grid item xs={12} sm={6} md={3} key={i}>
                            <Paper sx={{
                                p: 5,
                                height: '100%',
                                borderRadius: 6,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                                transition: 'transform 0.3s ease',
                                '&:hover': { transform: 'translateY(-10px)', borderColor: 'secondary.main' }
                            }}>
                                <Box sx={{ color: 'secondary.main', mb: 3 }}>{value.icon}</Box>
                                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>{value.title}</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>{value.desc}</Typography>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default AboutPage;
