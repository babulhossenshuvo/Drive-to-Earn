import { Box, Container, Typography, Button, Grid, Paper, Stack, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Assets
import videoBg from '@/assets/video.mp4';
import carWrapImg from '@/assets/car-wrap.png';
import robotImg from '@/assets/67c69a2a736617d0ce5b7d9e_1-p-2000.png';
import truckImg from '@/assets/67c6681bea8cd27624c6729c_TRUCK ADS HEADER BANNER-p-1080.png';
import analyticsImg from '@/assets/69834bce8ed77f5039851609_analytics-dashboard.jpg';

const LandingPage = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isLight = theme.palette.mode === 'light';
    const isRtl = i18n.language === 'ar';

    const mediums = [
        { image: carWrapImg, title: t('landing.rideshare'), desc: t('landing.rideshareDesc') },
        { image: robotImg, title: t('landing.robotic'), desc: t('landing.roboticDesc') },
        { image: truckImg, title: t('landing.truckside'), desc: t('landing.trucksideDesc') },
        { image: carWrapImg, title: t('landing.dooh'), desc: t('landing.doohDesc') },
    ];

    return (
        <Box sx={{
            bgcolor: 'background.default',
            minHeight: '100vh',
            overflowX: 'hidden',
            color: 'text.primary',
            transition: 'background-color 0.3s ease, color 0.3s ease',
            direction: isRtl ? 'rtl' : 'ltr'
        }}>

            {/* Hero Section */}
            <Box sx={{
                position: 'relative',
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                bgcolor: '#000'
            }}>
                {/* Visual Background with Strong Dark Overlay */}
                <Box sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: 0
                }}>
                    <Box
                        component="video"
                        src={videoBg}
                        autoPlay
                        loop
                        muted
                        playsInline
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            opacity: isLight ? 0.3 : 0.5,
                            transform: isRtl ? 'scaleX(-1)' : 'none'
                        }}
                    />
                    {/* Multi-stage Gradient Overlay for visibility */}
                    <Box sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: isRtl
                            ? 'linear-gradient(to left, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.7) 50%, rgba(15, 23, 42, 0.2) 100%)'
                            : 'linear-gradient(to right, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.7) 50%, rgba(15, 23, 42, 0.2) 100%)',
                        zIndex: 1
                    }} />

                    {/* Bottom fade to content */}
                    <Box sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '30%',
                        background: 'linear-gradient(to top, #0f172a 0%, transparent 100%)',
                        zIndex: 2
                    }} />
                </Box>

                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <Box sx={{ maxWidth: 850, textAlign: 'start' }}>
                            <Typography
                                variant="h1"
                                sx={{
                                    color: 'white',
                                    fontWeight: 900,
                                    fontSize: { xs: '3rem', sm: '4rem', md: '5.5rem' },
                                    lineHeight: 1,
                                    letterSpacing: '-0.04em',
                                    mb: 3,
                                    textShadow: '0 4px 20px rgba(0,0,0,0.5)'
                                }}
                            >
                                {t('landing.heroTitle1')} <br />
                                <Box component="span" sx={{
                                    color: 'trust.main',
                                    background: 'linear-gradient(45deg, #3b82f6, #60a5fa)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}>
                                    {t('landing.heroTitle2')}
                                </Box>
                            </Typography>
                            <Typography
                                variant="h5"
                                sx={{
                                    color: 'rgba(255,255,255,0.7)',
                                    mb: 6,
                                    fontWeight: 400,
                                    maxWidth: 650,
                                    lineHeight: 1.6,
                                    fontSize: { xs: '1.1rem', md: '1.4rem' }
                                }}
                            >
                                {t('landing.heroSubtitle')}
                            </Typography>
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    size="large"
                                    onClick={() => navigate('/login/agency')}
                                    endIcon={!isRtl && <ArrowRight />}
                                    startIcon={isRtl && <ArrowRight style={{ transform: 'rotate(180deg)' }} />}
                                    sx={{
                                        py: 2.5,
                                        px: 6,
                                        borderRadius: 2,
                                        fontWeight: 800,
                                        fontSize: '1.1rem',
                                        boxShadow: '0 12px 40px rgba(37, 99, 235, 0.4)',
                                        '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 15px 50px rgba(37, 99, 235, 0.5)' }
                                    }}
                                >
                                    {t('landing.ctaGetStarted')}
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    onClick={() => navigate('/login/driver')}
                                    startIcon={<Play size={20} fill="currentColor" />}
                                    sx={{
                                        py: 2.5,
                                        px: 6,
                                        borderRadius: 2,
                                        fontWeight: 700,
                                        color: 'white',
                                        borderColor: 'rgba(255,255,255,0.3)',
                                        bgcolor: 'rgba(255,255,255,0.05)',
                                        backdropFilter: 'blur(10px)',
                                        '&:hover': {
                                            borderColor: 'white',
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                            transform: 'translateY(-2px)'
                                        }
                                    }}
                                >
                                    {t('landing.learnMore')}
                                </Button>
                            </Stack>
                        </Box>
                    </motion.div>
                </Container>
            </Box>

            {/* Trust Section */}
            <Box sx={{ py: 8, bgcolor: isLight ? '#f8fafc' : '#020617', borderBottom: `1px solid ${theme.palette.divider}` }}>
                <Container maxWidth="lg">
                    <Typography variant="body2" align="center" sx={{ color: 'text.secondary', opacity: 0.6, mb: 6, letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 700 }}>
                        {t('landing.trustedBy')}
                    </Typography>
                    <Stack
                        direction="row"
                        justifyContent="space-around"
                        alignItems="center"
                        flexWrap="wrap"
                        spacing={6}
                        sx={{ opacity: 0.5, color: 'text.primary', filter: isLight ? 'none' : 'invert(1) brightness(2)' }}
                    >
                        {['EMIRATES', 'EMAAR', 'ADNOC', 'ETISALAT', 'DU'].map((brand) => (
                            <Typography key={brand} sx={{ fontWeight: 900, fontSize: { xs: '1.2rem', md: '2rem' }, letterSpacing: '-0.05em' }}>
                                {brand}
                            </Typography>
                        ))}
                    </Stack>
                </Container>
            </Box>

            {/* Our Mediums */}
            <Container maxWidth="lg" sx={{ py: 20 }}>
                <Box sx={{ textAlign: 'center', mb: 12 }}>
                    <Typography variant="h2" sx={{ fontWeight: 900, mb: 3, letterSpacing: '-0.03em' }}>
                        {t('landing.mediumsTitle')}
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto', fontWeight: 400 }}>
                        {t('landing.mediumsSubtitle')}
                    </Typography>
                </Box>

                <Grid container spacing={4}>
                    {mediums.map((feature, i) => (
                        <Grid item xs={12} sm={6} md={3} key={i}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Paper
                                    elevation={0}
                                    sx={{
                                        height: '100%',
                                        borderRadius: 3,
                                        overflow: 'hidden',
                                        bgcolor: 'background.paper',
                                        border: `1px solid ${theme.palette.divider}`,
                                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                        '&:hover': {
                                            transform: 'translateY(-12px)',
                                            borderColor: 'secondary.main',
                                            boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                                        }
                                    }}
                                >
                                    <Box
                                        sx={{
                                            height: 240,
                                            backgroundImage: `url(${feature.image})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                        }}
                                    />
                                    <Box sx={{ p: 4 }}>
                                        <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 800 }}>{feature.title}</Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, fontSize: '0.95rem' }}>{feature.desc}</Typography>
                                    </Box>
                                </Paper>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* Analytics Section */}
            <Box sx={{ py: 20, bgcolor: isLight ? '#f1f5f9' : 'rgba(15, 23, 42, 0.3)', borderY: `1px solid ${theme.palette.divider}` }}>
                <Container maxWidth="lg">
                    <Grid container spacing={10} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Typography variant="h2" sx={{ fontWeight: 900, mb: 4, letterSpacing: '-0.03em' }}>
                                {t('landing.analyticsTitle1')} <br />
                                <Box component="span" sx={{ color: 'secondary.main' }}>{t('landing.analyticsTitle2')}</Box>
                            </Typography>
                            <Typography variant="h6" color="text.secondary" sx={{ mb: 5, fontWeight: 400, lineHeight: 1.8 }}>
                                {t('landing.analyticsDesc')}
                            </Typography>
                            <Stack spacing={2.5}>
                                {[
                                    t('landing.feature1'),
                                    t('landing.feature2'),
                                    t('landing.feature3'),
                                    t('landing.feature4')
                                ].map((item, i) => (
                                    <Stack key={i} direction="row" spacing={2} alignItems="center">
                                        <CheckCircle2 color={theme.palette.secondary.main} size={24} />
                                        <Typography sx={{ fontWeight: 700, fontSize: '1.1rem' }}>{item}</Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                            >
                                <Paper
                                    elevation={24}
                                    sx={{
                                        p: 1.5,
                                        borderRadius: 4,
                                        bgcolor: 'background.paper',
                                        border: `1px solid ${theme.palette.divider}`,
                                        boxShadow: '0 32px 64px rgba(0,0,0,0.2)'
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={analyticsImg}
                                        sx={{ width: '100%', borderRadius: 4.5, display: 'block' }}
                                    />
                                </Paper>
                            </motion.div>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Final CTA */}
            <Box sx={{ py: 21, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, transparent 70%)', zIndex: 0 }} />
                <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography variant="h2" sx={{ fontWeight: 900, mb: 3, fontSize: { xs: '2.5rem', md: '4.5rem' }, letterSpacing: '-0.04em' }}>
                        {t('landing.ctaFinalTitle')}
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 8, fontSize: '1.4rem' }}>
                        {t('landing.ctaFinalSubtitle')}
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={() => navigate('/login/agency')}
                        sx={{
                            px: 8,
                            py: 2.5,
                            borderRadius: 2,
                            fontWeight: 900,
                            fontSize: '1.3rem',
                            bgcolor: 'secondary.main',
                            color: 'white',
                            boxShadow: '0 20px 40px rgba(37, 99, 235, 0.4)',
                            '&:hover': { bgcolor: 'secondary.dark', transform: 'scale(1.05)', boxShadow: '0 25px 50px rgba(37, 99, 235, 0.5)' }
                        }}
                    >
                        {t('landing.ctaGetStarted')}
                    </Button>
                </Container>
            </Box>

        </Box>
    );
};

export default LandingPage;
