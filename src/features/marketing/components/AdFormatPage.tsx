import { Box, Container, Typography, Grid, Stack, Button, useTheme } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const AdFormatPage = () => {
    const { format } = useParams();
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    const formatData: Record<string, { title: string, desc: string, img: string }> = {
        'car-wraps': {
            title: t('marketing.formats.carWraps'),
            desc: t('marketing.formats.carWrapsDesc'),
            img: "https://images.unsplash.com/photo-1617469767053-d3b508a0d182?auto=format&fit=crop&q=80"
        },
        'robotic-wraps': {
            title: t('marketing.formats.roboticWraps'),
            desc: t('marketing.formats.roboticWrapsDesc'),
            img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80"
        },
        'truck-ads': {
            title: t('marketing.formats.truckAds'),
            desc: t('marketing.formats.truckAdsDesc'),
            img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80"
        },
        'dooh': {
            title: t('marketing.formats.dooh'),
            desc: t('marketing.formats.doohDesc'),
            img: "https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80"
        }
    };

    const data = formatData[format || 'car-wraps'];

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pt: 15, pb: 10, direction: isRtl ? 'rtl' : 'ltr' }}>
            <Container maxWidth="lg">
                <Grid container spacing={10} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <motion.div
                            initial={{ opacity: 0, x: isRtl ? 40 : -40 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <Typography variant="h1" sx={{ fontWeight: 900, mb: 4, lineHeight: 1.1 }}>
                                {data.title}
                            </Typography>
                            <Typography variant="h5" color="text.secondary" sx={{ mb: 6, fontWeight: 400, lineHeight: 1.6 }}>
                                {data.desc}
                            </Typography>
                            <Stack direction="row" spacing={3}>
                                <Button variant="contained" color="secondary" size="large" sx={{ py: 2, px: 6, borderRadius: 4, fontWeight: 900 }}>
                                    {t('marketing.formats.quote')}
                                </Button>
                            </Stack>
                        </motion.div>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Box
                            sx={{
                                width: '100%',
                                height: 500,
                                borderRadius: 10,
                                backgroundImage: `url(${data.img})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                boxShadow: '0 32px 64px rgba(0,0,0,0.3)',
                                border: `1px solid ${theme.palette.divider}`
                            }}
                        />
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default AdFormatPage;
