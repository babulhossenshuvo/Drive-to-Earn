import { Box, Container, Typography, Grid, Paper, Stack, TextField, Button, useTheme } from '@mui/material';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ContactPage = () => {
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isLight = theme.palette.mode === 'light';
    const isRtl = i18n.language === 'ar';

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pt: 15, pb: 10, direction: isRtl ? 'rtl' : 'ltr' }}>
            <Container maxWidth="lg">
                <Grid container spacing={10}>
                    <Grid item xs={12} md={5}>
                        <Typography variant="h1" sx={{ fontWeight: 900, mb: 4 }}>
                            {t('marketing.contact.title')}
                        </Typography>
                        <Typography variant="h6" color="text.secondary" sx={{ mb: 8, fontWeight: 400, lineHeight: 1.6 }}>
                            {t('marketing.contact.subtitle')}
                        </Typography>

                        <Stack spacing={4}>
                            {[
                                { icon: <Mail />, title: t('marketing.contact.general'), value: "hello@drive2earn.ae" },
                                { icon: <Phone />, title: t('marketing.contact.phone'), value: "+971 4 000 0000" },
                                { icon: <MapPin />, title: t('marketing.contact.hq'), value: isRtl ? "أبراج بحيرات الجميرا - كلاستر X، دبي، الإمارات" : "JLT - Cluster X, Dubai, UAE" },
                            ].map((item, i) => (
                                <Stack key={i} direction="row" spacing={3} alignItems="center">
                                    <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(37, 99, 235, 0.1)', color: 'secondary.main', ml: isRtl ? 0 : 0, mr: isRtl ? 0 : 0 }}>{item.icon}</Box>
                                    <Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>{item.title}</Typography>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>{item.value}</Typography>
                                    </Box>
                                </Stack>
                            ))}
                        </Stack>
                    </Grid>

                    <Grid item xs={12} md={7}>
                        <Paper sx={{
                            p: 6,
                            borderRadius: 8,
                            border: `1px solid ${theme.palette.divider}`,
                            bgcolor: 'background.paper',
                            boxShadow: isLight ? '0 10px 40px rgba(0,0,0,0.05)' : '0 20px 60px rgba(0,0,0,0.3)'
                        }}>
                            <Stack spacing={4}>
                                <Grid container spacing={3}>
                                    <Grid item xs={12} sm={6}><TextField fullWidth label={t('marketing.contact.fullName')} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} /></Grid>
                                    <Grid item xs={12} sm={6}><TextField fullWidth label={t('marketing.contact.email')} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} /></Grid>
                                </Grid>
                                <TextField fullWidth label={t('marketing.contact.subject')} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} />
                                <TextField fullWidth multiline rows={4} label={t('marketing.contact.message')} variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} />
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    size="large"
                                    endIcon={<Send size={18} style={{ transform: isRtl ? 'rotate(180deg)' : 'none' }} />}
                                    sx={{ py: 2, borderRadius: 3, fontWeight: 900, fontSize: '1.1rem' }}
                                >
                                    {t('marketing.contact.send')}
                                </Button>
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default ContactPage;
