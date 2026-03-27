import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Box,
    Stack,
    Avatar,
    Menu,
    MenuItem,
    useTheme,
    Badge,
    Tooltip,
    ListItemIcon,
    Divider
} from '@mui/material';
import {
    Menu as MenuIcon,
    Sun,
    Moon,
    Languages,
    Bell,
    Search,
    User,
    LogOut,
    Settings,
    ShieldCheck,
    ChevronDown,
    Zap
} from 'lucide-react';
import { useThemeContext } from '@/shared/context/ThemeContext';
import { useAppSelector, useAppDispatch } from '@/app/hooks';
import { logout } from '@/features/auth/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface DashboardHeaderProps {
    onMenuClick: () => void;
}

const DashboardHeader = ({ onMenuClick }: DashboardHeaderProps) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { mode, toggleTheme, language, setLanguage } = useThemeContext();
    const { user } = useAppSelector((state) => state.auth);
    const isLight = theme.palette.mode === 'light';

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [langAnchor, setLangAnchor] = useState<null | HTMLElement>(null);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                bgcolor: isLight ? 'rgba(255,255,255,0.85)' : 'rgba(2, 6, 23, 0.85)',
                backdropFilter: 'blur(20px)',
                borderBottom: `1px solid ${theme.palette.divider}`,
                zIndex: theme.zIndex.drawer + 5,
                color: 'text.primary'
            }}
        >
            <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 4 }, py: 1 }}>
                <Stack direction="row" alignItems="center" spacing={3}>
                    <IconButton
                        onClick={onMenuClick}
                        edge="start"
                        sx={{ display: { lg: 'none' }, color: 'secondary.main' }}
                    >
                        <MenuIcon size={24} />
                    </IconButton>

                    {/* Command Search */}
                    <Box
                        component={motion.div}
                        whileTap={{ scale: 0.98 }}
                        sx={{
                            display: { xs: 'none', md: 'flex' },
                            alignItems: 'center',
                            bgcolor: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.03)',
                            px: 2.5,
                            py: 1.25,
                            borderRadius: 2,
                            border: `1px solid ${theme.palette.divider}`,
                            width: 350,
                            cursor: 'text',
                            transition: 'all 0.2s ease',
                            '&:hover': {
                                borderColor: 'secondary.main',
                                bgcolor: isLight ? '#ffffff' : 'rgba(255,255,255,0.05)',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.04)'
                            }
                        }}
                    >
                        <Search size={18} style={{ opacity: 0.5, color: theme.palette.secondary.main }} />
                        <Typography variant="body2" sx={{ ml: 1.5, opacity: 0.5, fontWeight: 700 }}>
                            Type command or search...
                        </Typography>
                        <Box sx={{ ml: 'auto', px: 1, py: 0.25, bgcolor: 'background.paper', borderRadius: 1.5, border: `1px solid ${theme.palette.divider}`, display: 'flex', alignItems: 'center' }}>
                            <Typography variant="caption" sx={{ fontWeight: 900, opacity: 0.5 }}>⌘K</Typography>
                        </Box>
                    </Box>
                </Stack>

                <Stack direction="row" alignItems="center" spacing={{ xs: 1.5, sm: 3 }}>
                    {/* System Status Indicator */}
                    <Tooltip title="Network Standing: Excellent">
                        <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 1, px: 2, py: 0.75, borderRadius: 2, bgcolor: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                            <Zap size={14} fill="#10b981" />
                            <Typography variant="caption" sx={{ fontWeight: 900, letterSpacing: '0.05em' }}>LIVE</Typography>
                        </Box>
                    </Tooltip>

                    {/* Language Hub */}
                    <IconButton
                        onClick={(e) => setLangAnchor(e.currentTarget)}
                        sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}
                    >
                        <Languages size={18} />
                        <Typography variant="caption" sx={{ ml: 1, fontWeight: 900, textTransform: 'uppercase' }}>
                            {language}
                        </Typography>
                    </IconButton>

                    {/* Utility Grid */}
                    <Stack direction="row" spacing={1}>
                        <IconButton onClick={toggleTheme} sx={{ borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}>
                            {mode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </IconButton>
                        <IconButton sx={{ borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}>
                            <Badge variant="dot" color="error" overlap="circular">
                                <Bell size={20} />
                            </Badge>
                        </IconButton>
                    </Stack>

                    <Divider orientation="vertical" flexItem sx={{ mx: 1, height: 24, alignSelf: 'center' }} />

                    {/* Elite User Profile */}
                    <Box
                        onClick={(e) => setAnchorEl(e.currentTarget)}
                        component={motion.div}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            cursor: 'pointer',
                            p: 0.75,
                            pr: 2,
                            borderRadius: 2,
                            bgcolor: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.03)',
                            border: `1px solid ${theme.palette.divider}`,
                            '&:hover': { borderColor: 'secondary.main' }
                        }}
                    >
                        <Avatar
                            sx={{
                                width: 40,
                                height: 40,
                                bgcolor: 'secondary.main',
                                fontWeight: 900,
                                fontSize: '0.9rem',
                                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
                                border: '2px solid white'
                            }}
                        >
                            {user?.email?.charAt(0).toUpperCase()}
                        </Avatar>
                        <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
                            <Typography variant="body2" sx={{ fontWeight: 900, lineHeight: 1 }}>{user?.email?.split('@')[0]}</Typography>
                            <Stack direction="row" alignItems="center" spacing={0.5}>
                                <ShieldCheck size={12} color={theme.palette.secondary.main} />
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 800 }}>Master Node</Typography>
                            </Stack>
                        </Box>
                        <ChevronDown size={14} style={{ opacity: 0.5 }} />
                    </Box>

                    {/* Profile Deep Menu */}
                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={() => setAnchorEl(null)}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                        PaperProps={{
                            sx: {
                                mt: 2,
                                borderRadius: 3,
                                minWidth: 240,
                                p: 1.5,
                                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                                border: `1px solid ${theme.palette.divider}`
                            }
                        }}
                    >
                        <Box sx={{ px: 2, py: 1.5, mb: 1 }}>
                            <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Secure Identity</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 800 }}>{user?.email}</Typography>
                        </Box>
                        <Divider sx={{ my: 1, opacity: 0.5 }} />
                        <MenuItem sx={{ borderRadius: 3, py: 1.25 }} onClick={() => navigate('/profile')}>
                            <ListItemIcon><User size={18} /></ListItemIcon>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>Profile Settings</Typography>
                        </MenuItem>
                        <MenuItem sx={{ borderRadius: 3, py: 1.25 }} onClick={() => navigate('/settings')}>
                            <ListItemIcon><Settings size={18} /></ListItemIcon>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>System Control</Typography>
                        </MenuItem>
                        <Divider sx={{ my: 1, opacity: 0.5 }} />
                        <MenuItem sx={{ borderRadius: 3, py: 1.25, color: 'error.main' }} onClick={handleLogout}>
                            <ListItemIcon><LogOut size={18} color="inherit" /></ListItemIcon>
                            <Typography variant="body2" sx={{ fontWeight: 900 }}>Terminate Session</Typography>
                        </MenuItem>
                    </Menu>

                    {/* Language Dropdown */}
                    <Menu
                        anchorEl={langAnchor}
                        open={Boolean(langAnchor)}
                        onClose={() => setLangAnchor(null)}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                        PaperProps={{ sx: { mt: 1.5, borderRadius: 4, minWidth: 160, p: 1 } }}
                    >
                        <MenuItem onClick={() => { setLanguage('en'); setLangAnchor(null); }} sx={{ borderRadius: 2, fontWeight: 700 }}>🇺🇸 English</MenuItem>
                        <MenuItem onClick={() => { setLanguage('ar'); setLangAnchor(null); }} sx={{ borderRadius: 2, fontWeight: 700 }}>🇦🇪 العربية</MenuItem>
                    </Menu>
                </Stack>
            </Toolbar>
        </AppBar>
    );
};

export default DashboardHeader;
