import { useNavigate } from 'react-router-dom';
import { Box, Container, Grid, Typography, Stack, IconButton, useTheme, Link, Button, Divider } from '@mui/material';
import { Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isLight = theme.palette.mode === 'light';
    const currentYear = new Date().getFullYear();
    const isRtl = i18n.language === 'ar';

    return (
        <Box
            sx={{
                bgcolor: isLight ? '#f8fafc' : 'primary.main',
                color: isLight ? 'text.primary' : 'white',
                pt: 10,
                pb: 4,
                mt: 10,
                borderTop: isLight ? `1px solid ${theme.palette.divider}` : 'none',
                transition: 'all 0.3s ease',
                direction: isRtl ? 'rtl' : 'ltr'
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={8}>
                    {/* Brand Section */}
                    <Grid item xs={12} md={4} sx={{ textAlign: 'start' }}>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 900, mb: 3, letterSpacing: '-0.05em', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                            onClick={() => navigate('/')}
                        >
                            Drive<Box component="span" sx={{ color: 'secondary.main' }}>Earn</Box>
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8, mb: 4, lineHeight: 1.8, maxWidth: 300, fontWeight: 500 }}>
                            {t('footer.description')}
                        </Typography>
                        <Stack direction="row" spacing={1}>
                            {[Facebook, Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                                <IconButton
                                    key={i}
                                    size="small"
                                    sx={{
                                        color: isLight ? 'text.secondary' : 'white',
                                        border: `1px solid ${isLight ? theme.palette.divider : 'rgba(255,255,255,0.1)'}`,
                                        '&:hover': { bgcolor: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.1)' }
                                    }}
                                >
                                    <Icon size={18} />
                                </IconButton>
                            ))}
                        </Stack>
                    </Grid>

                    {/* Services Section */}
                    <Grid item xs={6} md={2} sx={{ textAlign: 'start' }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>
                            {isRtl ? 'الخدمات' : 'Services'}
                        </Typography>
                        <Stack spacing={2}>
                            {[
                                { label: t('marketing.formats.carWraps'), path: '/ad-formats/car-wraps' },
                                { label: t('marketing.formats.roboticWraps'), path: '/ad-formats/robotic-wraps' },
                                { label: t('marketing.formats.truckAds'), path: '/ad-formats/truck-ads' },
                                { label: t('marketing.formats.dooh'), path: '/ad-formats/dooh' }
                            ].map((item) => (
                                <Typography
                                    key={item.label}
                                    onClick={() => navigate(item.path)}
                                    sx={{ opacity: 0.7, fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer', '&:hover': { opacity: 1, color: 'secondary.main' } }}
                                >
                                    {item.label}
                                </Typography>
                            ))}
                        </Stack>
                    </Grid>

                    {/* Company Section */}
                    <Grid item xs={6} md={3} sx={{ textAlign: 'start' }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{t('footer.company')}</Typography>
                        <Grid container spacing={2}>
                            <Grid item xs={6}>
                                <Stack spacing={2}>
                                    {[
                                        { label: isRtl ? 'عننا' : 'About Us', path: '/about' },
                                        { label: isRtl ? 'وظائف' : 'Careers', path: '/careers' },
                                        { label: isRtl ? 'الصحافة' : 'Press', path: '/press' },
                                        { label: isRtl ? 'المدونة' : 'Blog', path: '/blog' }
                                    ].map((item) => (
                                        <Typography
                                            key={item.label}
                                            onClick={() => navigate(item.path)}
                                            sx={{ opacity: 0.7, fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer', '&:hover': { opacity: 1, color: 'secondary.main' } }}
                                        >
                                            {item.label}
                                        </Typography>
                                    ))}
                                </Stack>
                            </Grid>
                            <Grid item xs={6}>
                                <Stack spacing={2}>
                                    {[
                                        { label: isRtl ? 'دراسات الحالة' : 'Case Studies', path: '/case-studies' },
                                        { label: isRtl ? 'اتصل بنا' : 'Contact', path: '/contact' },
                                        { label: isRtl ? 'للسائقين' : 'For Drivers', path: '/for-drivers' },
                                        { label: isRtl ? 'للوكالات' : 'For Agencies', path: '/for-agencies' }
                                    ].map((item) => (
                                        <Typography
                                            key={item.label}
                                            onClick={() => navigate(item.path)}
                                            sx={{ opacity: 0.7, fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer', '&:hover': { opacity: 1, color: 'secondary.main' } }}
                                        >
                                            {item.label}
                                        </Typography>
                                    ))}
                                </Stack>
                            </Grid>
                        </Grid>
                    </Grid>

                    {/* Newsletter Section */}
                    <Grid item xs={12} md={3} sx={{ textAlign: 'start' }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{t('footer.newsletter')}</Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Box
                                component="input"
                                placeholder={t('footer.emailPlaceholder')}
                                sx={{
                                    flexGrow: 1,
                                    bgcolor: isLight ? 'white' : 'rgba(255,255,255,0.05)',
                                    border: `1px solid ${theme.palette.divider}`,
                                    borderRadius: 3,
                                    px: 2,
                                    py: 1,
                                    width: '100%',
                                    color: isLight ? 'text.primary' : 'white',
                                    '&:focus': { outline: 'none', borderColor: 'secondary.main' }
                                }}
                            />
                            <Button variant="contained" color="secondary" sx={{ borderRadius: 3, fontWeight: 800 }}>
                                {t('footer.join')}
                            </Button>
                        </Box>
                    </Grid>
                </Grid>

                <Divider sx={{ my: 6, borderColor: theme.palette.divider }} />

                <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
                    <Box>
                        <Typography variant="caption" sx={{ opacity: 0.6, fontWeight: 600, display: 'block' }}>
                            © {currentYear} {t('footer.rights')}
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.8, fontWeight: 700, mt: 1, display: 'block' }}>
                            {isRtl ? 'تم التطوير بواسطة' : 'Developed by'}{' '}
                            <Link
                                href="https://www.fiverr.com/proalvi1/"
                                target="_blank"
                                color="secondary.main"
                                sx={{ fontWeight: 800, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                            >
                                Babul Hossen
                            </Link>
                            {' '} & {' '}
                            <Box component="span" sx={{ color: 'secondary.main', fontWeight: 800 }}>
                                Ardita Islam Prity
                            </Box>
                        </Typography>
                    </Box>
                    <Stack direction="row" spacing={4}>
                        {[
                            { label: isRtl ? 'سياسة الخصوصية' : 'Privacy Policy', path: '#' },
                            { label: isRtl ? 'شروط الخدمة' : 'Terms of Service', path: '#' }
                        ].map((item) => (
                            <Link key={item.label} href={item.path} variant="caption" color="inherit" underline="none" sx={{ opacity: 0.6, fontWeight: 600, '&:hover': { opacity: 1, color: 'secondary.main' } }}>{item.label}</Link>
                        ))}
                    </Stack>
                </Stack>
            </Container>
        </Box>
    );
};

export default Footer;
