import React from 'react';
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    useTheme,
    Chip,
    Paper
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Map,
    Users,
    Car,
    BarChart3,
    Settings,
    Shield,
    LogOut,
    Target,
    TrendingUp,
    Zap,
    Globe,
    Activity
} from 'lucide-react';
import { useAppDispatch } from '@/app/hooks';
import { logout } from '@/features/auth/slices/authSlice';
import { motion } from 'framer-motion';

interface SidebarProps {
    open: boolean;
    onClose: () => void;
    variant?: 'permanent' | 'persistent' | 'temporary';
}

const Sidebar = ({ open, onClose, variant = 'permanent' }: SidebarProps) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useAppDispatch();
    const isLight = theme.palette.mode === 'light';

    const isAdmin = location.pathname.startsWith('/admin');
    const isAgency = location.pathname.startsWith('/agency');

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    const getNavItems = () => {
        if (isAdmin) {
            return [
                { label: 'Platform Deck', path: '/admin', icon: <Shield size={22} /> },
                { label: 'User Entities', path: '/admin/users', icon: <Users size={22} />, badge: 'NEW' },
                { label: 'Global Fleet', path: '/admin/fleet', icon: <Globe size={22} /> },
                { label: 'Intelligence', path: '/admin/analytics', icon: <BarChart3 size={22} /> },
                { label: 'System Config', path: '/admin/settings', icon: <Settings size={22} /> },
            ];
        }
        if (isAgency) {
            return [
                { label: 'Command Hub', path: '/agency', icon: <LayoutDashboard size={22} /> },
                { label: 'Map & Zones', path: '/agency/map', icon: <Map size={22} /> },
                { label: 'Campaigns', path: '/agency/campaigns', icon: <Target size={22} /> },
                { label: 'Performance', path: '/agency/leads', icon: <TrendingUp size={22} /> },
                { label: 'Fleet Assets', path: '/agency/fleet', icon: <Car size={22} /> },
                { label: 'Settings', path: '/agency/settings', icon: <Settings size={22} /> },
            ];
        }
        return [
            { label: 'Pilot Hub', path: '/driver', icon: <Zap size={22} /> },
            { label: 'Trip Logs', path: '/driver/trips', icon: <Map size={22} /> },
            { label: 'Earnings', path: '/driver/earnings', icon: <BarChart3 size={22} /> },
            { label: 'Verifications', path: '/driver/profile', icon: <Shield size={22} />, badge: 'ACT' },
        ];
    };

    const navItems = getNavItems();
    const drawerWidth = 280;

    return (
        <Drawer
            variant={variant}
            open={open}
            onClose={onClose}
            sx={{
                width: open ? drawerWidth : 0,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    bgcolor: isLight ? '#ffffff' : '#0a0a0f',
                    borderRight: isLight ? '1px solid #f1f5f9' : '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflowX: 'hidden'
                },
            }}
        >
            {/* Logo Area */}
            <Box sx={{ p: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{
                        width: 32,
                        height: 32,
                        bgcolor: 'secondary.main',
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 16px rgba(37, 99, 235, 0.3)'
                    }}>
                        <Activity color="white" size={20} />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 950, letterSpacing: '-0.05em', color: 'text.primary' }}>
                        DRIVE<Box component="span" sx={{ color: 'secondary.main' }}>2EARN</Box>
                    </Typography>
                </Box>
            </Box>

            {/* Nav List */}
            <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                    return (
                        <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
                            <ListItemButton
                                component={motion.div}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                    navigate(item.path);
                                    if (variant === 'temporary') onClose();
                                }}
                                sx={{
                                    borderRadius: 2,
                                    py: 1.75,
                                    px: 2.5,
                                    bgcolor: isActive ? 'secondary.main' : 'transparent',
                                    color: isActive ? '#ffffff' : 'text.secondary',
                                    transition: 'all 0.2s ease',
                                    '&:hover': {
                                        bgcolor: isActive ? 'secondary.main' : isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
                                        color: isActive ? '#ffffff' : 'secondary.main'
                                    },
                                    '& .MuiListItemIcon-root': {
                                        color: isActive ? '#ffffff' : 'inherit',
                                        minWidth: 44
                                    }
                                }}
                            >
                                <ListItemIcon>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.label}
                                    primaryTypographyProps={{
                                        fontWeight: isActive ? 900 : 700,
                                        fontSize: '0.9rem',
                                        letterSpacing: '0.01em'
                                    }}
                                />
                                {item.badge && (
                                    <Chip
                                        label={item.badge}
                                        size="small"
                                        sx={{
                                            height: 18,
                                            fontSize: '0.6rem',
                                            fontWeight: 900,
                                            bgcolor: isActive ? 'rgba(255,255,255,0.2)' : 'secondary.main',
                                            color: '#ffffff',
                                            borderRadius: 1
                                        }}
                                    />
                                )}
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>

            {/* Bottom Section */}
            <Box sx={{ p: 4 }}>
                <Paper variant="outlined" sx={{
                    p: 2.5,
                    borderRadius: 3,
                    bgcolor: isLight ? '#f8fafc' : 'rgba(255,255,255,0.02)',
                    mb: 3,
                    borderStyle: 'dashed'
                }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', display: 'block', mb: 1 }}>CURRENT ROLE</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main' }} />
                        <Typography variant="body2" sx={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {isAdmin ? 'System Admin' : isAgency ? 'Verified Agency' : 'Fleet Pilot'}
                        </Typography>
                    </Box>
                </Paper>

                <ListItemButton
                    onClick={handleLogout}
                    sx={{
                        borderRadius: 2,
                        py: 1.5,
                        color: 'error.main',
                        '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.08)' }
                    }}
                >
                    <ListItemIcon sx={{ color: 'inherit', minWidth: 44 }}>
                        <LogOut size={20} />
                    </ListItemIcon>
                    <ListItemText primary="Terminate Session" primaryTypographyProps={{ fontWeight: 900, fontSize: '0.9rem' }} />
                </ListItemButton>
            </Box>
        </Drawer>
    );
};

export default Sidebar;
