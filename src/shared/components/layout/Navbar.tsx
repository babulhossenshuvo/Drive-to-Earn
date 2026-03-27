import { AppBar, Toolbar, Typography, Button, Box, Container, useScrollTrigger, IconButton, useTheme, Menu, MenuItem, Drawer, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { logout } from '@/features/auth/slices/authSlice';
import { Sun, Moon, Languages, Menu as MenuIcon, X, LayoutDashboard, User, LogOut, Home } from 'lucide-react';
import React, { useState } from 'react';
import { useThemeContext } from '@/shared/context/ThemeContext';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useAppDispatch();
    const { t } = useTranslation();
    const { user, isAuthenticated } = useAppSelector((state) => state.auth);
    const { mode, toggleTheme, language, setLanguage } = useThemeContext();
    const theme = useTheme();

    const [langAnchor, setLangAnchor] = useState<null | HTMLElement>(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 50,
    });

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login/driver');
    };

    const isLandingPage = location.pathname === '/';
    const isLoginPage = location.pathname.startsWith('/login');

    if (isLoginPage) return null;

    const isRtl = language === 'ar';

    const getBgColor = () => {
        if (trigger || !isLandingPage) {
            return mode === 'light' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(2, 6, 23, 0.8)';
        }
        return 'transparent';
    };

    const getTextColor = () => {
        if (trigger || !isLandingPage) {
            return 'text.primary';
        }
        return 'white';
    };

    const navItems = [
        { label: t('marketing.caseStudies.title'), path: '/case-studies', icon: <LayoutDashboard size={20} /> },
        { label: isRtl ? 'عننا' : 'About', path: '/about', icon: <User size={20} /> },
        { label: t('common.driveWithUs'), path: '/for-drivers', icon: <Home size={20} />, primary: true },
    ];

    const drawer = (
        <Box sx={{ p: 3, height: '100%', bgcolor: 'background.default' }}>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 900 }}>Drive<Box component="span" sx={{ color: 'secondary.main' }}>Earn</Box></Typography>
                <IconButton onClick={() => setMobileOpen(false)}><X size={24} /></IconButton>
            </Box>
            <List>
                {navItems.map((item) => (
                    <ListItem
                        key={item.label}
                        onClick={() => { navigate(item.path); setMobileOpen(false); }}
                        sx={{
                            borderRadius: 3,
                            mb: 1,
                            bgcolor: item.primary ? 'secondary.main' : 'transparent',
                            color: item.primary ? 'white' : 'text.primary',
                            '&:hover': { bgcolor: item.primary ? 'secondary.dark' : 'rgba(0,0,0,0.05)' }
                        }}
                    >
                        <ListItemIcon sx={{ color: 'inherit' }}>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 700 }} />
                    </ListItem>
                ))}

                {isAuthenticated && (
                    <ListItem
                        onClick={handleLogout}
                        sx={{ borderRadius: 3, color: 'error.main' }}
                    >
                        <ListItemIcon sx={{ color: 'inherit' }}><LogOut size={20} /></ListItemIcon>
                        <ListItemText primary={t('common.logout')} primaryTypographyProps={{ fontWeight: 700 }} />
                    </ListItem>
                )}
            </List>
        </Box>
    );

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                bgcolor: getBgColor(),
                backdropFilter: trigger || !isLandingPage ? 'blur(20px)' : 'none',
                borderBottom: trigger || !isLandingPage ? `1px solid ${theme.palette.divider}` : 'none',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                color: getTextColor(),
                zIndex: (theme) => theme.zIndex.drawer + 1
            }}
        >
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{ height: { xs: 70, md: 80 } }}>
                    <Typography
                        variant="h5"
                        component="div"
                        onClick={() => navigate('/')}
                        sx={{
                            flexGrow: 1,
                            fontWeight: 900,
                            cursor: 'pointer',
                            letterSpacing: '-0.05em',
                            display: 'flex',
                            alignItems: 'center',
                            textShadow: (isLandingPage && !trigger) ? '0 2px 4px rgba(0,0,0,0.3)' : 'none'
                        }}
                    >
                        Drive<Box component="span" sx={{ color: 'secondary.main' }}>Earn</Box>
                    </Typography>

                    <Box sx={{ display: 'flex', gap: { xs: 0.5, md: 2 }, alignItems: 'center' }}>
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2, mr: 2 }}>
                            <Button
                                color="inherit"
                                onClick={() => navigate('/case-studies')}
                                sx={{ fontWeight: 700 }}
                            >
                                {t('marketing.caseStudies.title')}
                            </Button>
                            <Button
                                color="inherit"
                                onClick={() => navigate('/about')}
                                sx={{ fontWeight: 700 }}
                            >
                                {isRtl ? 'عننا' : 'About'}
                            </Button>
                        </Box>

                        <IconButton
                            onClick={(e) => setLangAnchor(e.currentTarget)}
                            color="inherit"
                            sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                        >
                            <Languages size={20} />
                            <Typography variant="caption" sx={{ ml: 0.5, fontWeight: 700, textTransform: 'uppercase' }}>
                                {language}
                            </Typography>
                        </IconButton>

                        <Menu
                            anchorEl={langAnchor}
                            open={Boolean(langAnchor)}
                            onClose={() => setLangAnchor(null)}
                            disableScrollLock
                            PaperProps={{
                                sx: {
                                    mt: 1.5,
                                    borderRadius: 3,
                                    minWidth: 120,
                                    bgcolor: 'background.paper',
                                    border: `1px solid ${theme.palette.divider}`,
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                                }
                            }}
                        >
                            <MenuItem onClick={() => { setLanguage('en'); setLangAnchor(null); }} selected={language === 'en'}>
                                English
                            </MenuItem>
                            <MenuItem onClick={() => { setLanguage('ar'); setLangAnchor(null); }} selected={language === 'ar'}>
                                العربية
                            </MenuItem>
                        </Menu>

                        <IconButton onClick={toggleTheme} color="inherit" sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            {mode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </IconButton>

                        {isAuthenticated ? (
                            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                    {t('common.welcome')}, {user?.email}!
                                </Typography>
                                <Button
                                    variant="outlined"
                                    color="inherit"
                                    size="small"
                                    onClick={handleLogout}
                                    sx={{ borderRadius: 2, fontWeight: 700 }}
                                >
                                    {t('common.logout')}
                                </Button>
                            </Box>
                        ) : (
                            <Button
                                variant="contained"
                                color="secondary"
                                onClick={() => navigate('/login/driver')}
                                sx={{
                                    display: { xs: 'none', md: 'flex' },
                                    borderRadius: 3,
                                    px: 3,
                                    py: 1,
                                    fontWeight: 800,
                                    boxShadow: (isLandingPage && !trigger) ? '0 8px 20px rgba(37, 99, 235, 0.3)' : 'none',
                                }}
                            >
                                {t('common.driveWithUs')}
                            </Button>
                        )}

                        <IconButton
                            color="inherit"
                            onClick={() => setMobileOpen(true)}
                            sx={{ display: { md: 'none' }, ml: 1 }}
                        >
                            <MenuIcon size={24} />
                        </IconButton>
                    </Box>
                </Toolbar>
            </Container>

            <Drawer
                anchor={language === 'ar' ? 'right' : 'left'}
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
                PaperProps={{ sx: { width: 280 } }}
            >
                {drawer}
            </Drawer>
        </AppBar>
    );
};

export default Navbar;
