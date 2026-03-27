import { Box, Container, Typography, Grid, Paper, Stack, Button, useTheme } from '@mui/material';
import { Newspaper, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const PressPage = () => {
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    const news = [
        { date: "Oct 24, 2025", title: "Drive-to-Earn Expands Robotic Fleet in Abu Dhabi", source: "Gulf Business" },
        { date: "Aug 12, 2025", title: "Why Measurement is the Future of Out-of-Home Advertising", source: "The National" },
        { date: "Jun 05, 2025", title: "New Partnership with Emirates NBD for Smart Banking Mobility", source: "Trade Arabia" },
    ];

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pt: 15, pb: 10, direction: isRtl ? 'rtl' : 'ltr' }}>
            <Container maxWidth="lg">
                <Box sx={{ mb: 10 }}>
                    <Typography variant="h1" sx={{ fontWeight: 900, mb: 3 }}>
                        {t('marketing.press.title')}
                    </Typography>
                    <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 700 }}>
                        {t('marketing.press.subtitle')}
                    </Typography>
                </Box>

                <Grid container spacing={4}>
                    <Grid item xs={12} md={8}>
                        <Stack spacing={4}>
                            {news.map((item, i) => (
                                <Box key={i} sx={{ borderBottom: `1px solid ${theme.palette.divider}`, pb: 4 }}>
                                    <Typography variant="caption" sx={{ color: 'secondary.main', fontWeight: 800, textTransform: 'uppercase', mb: 1, display: 'block' }}>
                                        {item.date} • {item.source}
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 2, '&:hover': { color: 'secondary.main', cursor: 'pointer' } }}>
                                        {item.title}
                                    </Typography>
                                    <Button endIcon={<ChevronRight size={18} />} sx={{ fontWeight: 700, p: 0 }}>{t('marketing.press.readArticle')}</Button>
                                </Box>
                            ))}
                        </Stack>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Paper sx={{ p: 4, borderRadius: 6, bgcolor: 'background.paper', border: `1px solid ${theme.palette.divider}` }}>
                            <Newspaper size={40} style={{ color: theme.palette.secondary.main, marginBottom: 24 }} />
                            <Typography variant="h5" sx={{ fontWeight: 900, mb: 2 }}>{t('marketing.press.pressKit')}</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
                                {t('marketing.press.pressKitDesc')}
                            </Typography>
                            <Button fullWidth variant="outlined" color="secondary" sx={{ borderRadius: 3, fontWeight: 800 }}>{t('marketing.press.download')}</Button>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default PressPage;
