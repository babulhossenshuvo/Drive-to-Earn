import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import DriverDashboard from '@/features/driver/components/Dashboard';
import AgencyDashboard from '@/features/agency/components/Dashboard';
import AgencyMapPage from '@/features/agency/components/MapPage';
import AgencyLeadsPage from '@/features/agency/components/LeadsPage';
import AgencyFleetPage from '@/features/agency/components/FleetPage';
import AdminDashboard from '@/features/admin/components/Dashboard';
import AdminUsersPage from '@/features/admin/components/UsersPage';
import AdminFleetPage from '@/features/admin/components/FleetPage';
import AdminAnalyticsPage from '@/features/admin/components/AnalyticsPage';
import Navbar from '@/shared/components/layout/Navbar';
import Footer from '@/shared/components/layout/Footer';
import DashboardLayout from '@/shared/components/layout/DashboardLayout';
import LandingPage from '@/features/auth/components/LandingPage';
import DriverLogin from '@/features/auth/components/DriverLogin';
import AgencyLogin from '@/features/auth/components/AgencyLogin';
import AdminLogin from '@/features/auth/components/AdminLogin';
import AboutPage from '@/features/marketing/components/AboutPage';
import CareersPage from '@/features/marketing/components/CareersPage';
import PressPage from '@/features/marketing/components/PressPage';
import ContactPage from '@/features/marketing/components/ContactPage';
import ForDriversPage from '@/features/marketing/components/ForDriversPage';
import ForAgenciesPage from '@/features/marketing/components/ForAgenciesPage';
import CaseStudiesPage from '@/features/marketing/components/CaseStudiesPage';
import AdFormatPage from '@/features/marketing/components/AdFormatPage';

import DriverProfilePage from '@/features/driver/components/ProfilePage';

const AppRoutes = () => {
    const location = useLocation();
    const isDashboard = location.pathname.startsWith('/driver') ||
        location.pathname.startsWith('/agency') ||
        location.pathname.startsWith('/admin');
    const isLoginPage = location.pathname.startsWith('/login');

    return (
        <>
            {!isDashboard && <Navbar />}
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login/driver" element={<DriverLogin />} />
                <Route path="/login/agency" element={<AgencyLogin />} />
                <Route path="/login/admin" element={<AdminLogin />} />

                {/* Agency Dashboard Routes */}
                <Route path="/agency" element={<DashboardLayout />}>
                    <Route index element={<AgencyDashboard />} />
                    <Route path="map" element={<AgencyMapPage />} />
                    <Route path="leads" element={<AgencyLeadsPage />} />
                    <Route path="fleet" element={<AgencyFleetPage />} />
                    <Route path="campaigns" element={<AgencyDashboard />} /> {/* Placeholder */}
                    <Route path="settings" element={<div>Agency Settings</div>} />
                </Route>

                {/* Driver Dashboard Routes */}
                <Route path="/driver" element={<DashboardLayout />}>
                    <Route index element={<DriverDashboard />} />
                    <Route path="trips" element={<DriverDashboard />} />
                    <Route path="earnings" element={<DriverDashboard />} />
                    <Route path="profile" element={<DriverProfilePage />} />
                </Route>

                {/* Admin Dashboard Routes */}
                <Route path="/admin" element={<DashboardLayout />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="users" element={<AdminUsersPage />} />
                    <Route path="fleet" element={<AdminFleetPage />} />
                    <Route path="analytics" element={<AdminAnalyticsPage />} />
                    <Route path="settings" element={<div>Admin Settings</div>} />
                </Route>

                {/* Marketing Pages */}
                <Route path="/about" element={<AboutPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/press" element={<PressPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/for-drivers" element={<ForDriversPage />} />
                <Route path="/for-agencies" element={<ForAgenciesPage />} />
                <Route path="/case-studies" element={<CaseStudiesPage />} />
                <Route path="/ad-formats/:format" element={<AdFormatPage />} />
                <Route path="/blog" element={<AboutPage />} />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            {!isLoginPage && !isDashboard && <Footer />}
        </>
    );
};

export default AppRoutes;
