import React, { useState } from 'react';
import { Box, useTheme, useMediaQuery, Container, Stack, Typography } from '@mui/material';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface DashboardLayoutProps {
    children?: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    const theme = useTheme();
    const location = useLocation();
    const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
    const [mobileOpen, setMobileOpen] = useState(false);
    const { i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const isLight = theme.palette.mode === 'light';

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    return (
        <Box sx={{
            display: 'flex',
            minHeight: '100vh',
            bgcolor: isLight ? '#f8fafc' : '#020617',
            direction: isRtl ? 'rtl' : 'ltr',
            overflow: 'hidden'
        }}>
            {/* Sidebar with Desktop/Mobile Logic */}
            {isDesktop ? (
                <Sidebar open={true} onClose={() => { }} variant="permanent" />
            ) : (
                <Sidebar open={mobileOpen} onClose={handleDrawerToggle} variant="temporary" />
            )}

            <Box sx={{
                flexGrow: 1,
                display: 'flex',
                flexDirection: 'column',
                minWidth: 0,
                position: 'relative',
                zIndex: 1
            }}>
                <DashboardHeader onMenuClick={handleDrawerToggle} />

                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        p: { xs: 2, sm: 4, lg: 6 },
                        overflowY: 'auto',
                        position: 'relative',
                    }}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                        >
                            <Container maxWidth="xl" disableGutters sx={{ ml: 0, mr: 0 }}>
                                {children || <Outlet />}
                            </Container>
                        </motion.div>
                    </AnimatePresence>
                </Box>

                {/* Modern Footer Branding */}
                <Box
                    sx={{
                        p: 4,
                        textAlign: 'center',
                        bgcolor: 'background.paper',
                        borderTop: `1px solid ${theme.palette.divider}`,
                        mt: 'auto'
                    }}
                >
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={2}
                    >
                        <Typography variant="caption" sx={{ opacity: 0.5, fontWeight: 800, letterSpacing: '0.1em' }}>
                            © {new Date().getFullYear()} DRIVE2EARN PROTOCOL
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 3 }}>
                            <Typography variant="caption" sx={{ fontWeight: 800, cursor: 'pointer', '&:hover': { color: 'secondary.main' } }}>SYSTEM STATUS</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 800, cursor: 'pointer', '&:hover': { color: 'secondary.main' } }}>API DOCS</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 800, color: 'secondary.main' }}>JOLDISOFT TECH</Typography>
                        </Box>
                    </Stack>
                </Box>
            </Box>
        </Box>
    );
};



export default DashboardLayout;
