import Layout from "./Layout.jsx";

import Dashboard from "./Dashboard";

import PostShift from "./PostShift";

import BrowseShifts from "./BrowseShifts";

import MyShifts from "./MyShifts";

import MyApplications from "./MyApplications";

import MySchedule from "./MySchedule";

import Profile from "./Profile";

import RoleSelection from "./RoleSelection";

import EmployerDashboard from "./EmployerDashboard";

import ManageApplications from "./ManageApplications";

import FindPharmacists from "./FindPharmacists";

import AnalyticsReports from "./AnalyticsReports";

import Pharmacies from "./Pharmacies";

import PharmacistDashboard from "./PharmacistDashboard";

import ShiftDetails from "./ShiftDetails";

import EmployerProfile from "./EmployerProfile";

import PublicProfile from "./PublicProfile";

import PharmacistWallet from "./PharmacistWallet";

import AdminDashboard from "./AdminDashboard";

import AdminUsers from "./AdminUsers";

import AdminShifts from "./AdminShifts";

import AdminApplications from "./AdminApplications";

import AdminSettings from "./AdminSettings";

import AdminPharmacies from "./AdminPharmacies";

import AdminProfile from "./AdminProfile";

import AdminSecurity from "./AdminSecurity";

import FilledShiftDetails from "./FilledShiftDetails";

import PharmacistShiftDetails from "./PharmacistShiftDetails";

import EmployerWallet from "./EmployerWallet";

import AdminWallet from "./AdminWallet";

import PharmacistPublicView from "./PharmacistPublicView";

import PharmacistCompletedShiftDetails from "./PharmacistCompletedShiftDetails";

import CompletedShiftDetails from "./CompletedShiftDetails";

import Notifications from "./Notifications";

import PharmacistReviews from "./PharmacistReviews";

import AdminNotifications from "./AdminNotifications";

import EditShift from "./EditShift";

import EmployerInvitations from "./EmployerInvitations";

import PharmacistInvitations from "./PharmacistInvitations";

import AdminPricing from "./AdminPricing";

import AdminEmailBroadcast from "./AdminEmailBroadcast";

import PharmacistProfile from "./PharmacistProfile";

import PharmacistOnboarding from "./PharmacistOnboarding";

import EmployerOnboarding from "./EmployerOnboarding";

import EmployerProfileEdit from "./EmployerProfileEdit";

import StatusNotify from "./StatusNotify";

import BrowseEmployers from "./BrowseEmployers";

import AdminOverride from "./AdminOverride";

import MaintenanceMode from "./MaintenanceMode";

import EmployerPublicView from "./EmployerPublicView";

import EmployerSettings from "./EmployerSettings";

import PharmacistSettings from "./PharmacistSettings";

import PublicShift from "./PublicShift";

import PaymentSuccess from "./PaymentSuccess";

import PaymentCancel from "./PaymentCancel";

import ExportUsers from "./ExportUsers";

import AdminSystemTools from "./AdminSystemTools";

import AdminVersionControl from "./AdminVersionControl";

import About from "./About";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Dashboard: Dashboard,
    
    PostShift: PostShift,
    
    BrowseShifts: BrowseShifts,
    
    MyShifts: MyShifts,
    
    MyApplications: MyApplications,
    
    MySchedule: MySchedule,
    
    Profile: Profile,
    
    RoleSelection: RoleSelection,
    
    EmployerDashboard: EmployerDashboard,
    
    ManageApplications: ManageApplications,
    
    FindPharmacists: FindPharmacists,
    
    AnalyticsReports: AnalyticsReports,
    
    Pharmacies: Pharmacies,
    
    PharmacistDashboard: PharmacistDashboard,
    
    ShiftDetails: ShiftDetails,
    
    EmployerProfile: EmployerProfile,
    
    PublicProfile: PublicProfile,
    
    PharmacistWallet: PharmacistWallet,
    
    AdminDashboard: AdminDashboard,
    
    AdminUsers: AdminUsers,
    
    AdminShifts: AdminShifts,
    
    AdminApplications: AdminApplications,
    
    AdminSettings: AdminSettings,
    
    AdminPharmacies: AdminPharmacies,
    
    AdminProfile: AdminProfile,
    
    AdminSecurity: AdminSecurity,
    
    FilledShiftDetails: FilledShiftDetails,
    
    PharmacistShiftDetails: PharmacistShiftDetails,
    
    EmployerWallet: EmployerWallet,
    
    AdminWallet: AdminWallet,
    
    PharmacistPublicView: PharmacistPublicView,
    
    PharmacistCompletedShiftDetails: PharmacistCompletedShiftDetails,
    
    CompletedShiftDetails: CompletedShiftDetails,
    
    Notifications: Notifications,
    
    PharmacistReviews: PharmacistReviews,
    
    AdminNotifications: AdminNotifications,
    
    EditShift: EditShift,
    
    EmployerInvitations: EmployerInvitations,
    
    PharmacistInvitations: PharmacistInvitations,
    
    AdminPricing: AdminPricing,
    
    AdminEmailBroadcast: AdminEmailBroadcast,
    
    PharmacistProfile: PharmacistProfile,
    
    PharmacistOnboarding: PharmacistOnboarding,
    
    EmployerOnboarding: EmployerOnboarding,
    
    EmployerProfileEdit: EmployerProfileEdit,
    
    StatusNotify: StatusNotify,
    
    BrowseEmployers: BrowseEmployers,
    
    AdminOverride: AdminOverride,
    
    MaintenanceMode: MaintenanceMode,
    
    EmployerPublicView: EmployerPublicView,
    
    EmployerSettings: EmployerSettings,
    
    PharmacistSettings: PharmacistSettings,
    
    PublicShift: PublicShift,
    
    PaymentSuccess: PaymentSuccess,
    
    PaymentCancel: PaymentCancel,
    
    ExportUsers: ExportUsers,
    
    AdminSystemTools: AdminSystemTools,
    
    AdminVersionControl: AdminVersionControl,
    
    About: About,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Dashboard />} />
                
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/PostShift" element={<PostShift />} />
                
                <Route path="/BrowseShifts" element={<BrowseShifts />} />
                
                <Route path="/MyShifts" element={<MyShifts />} />
                
                <Route path="/MyApplications" element={<MyApplications />} />
                
                <Route path="/MySchedule" element={<MySchedule />} />
                
                <Route path="/Profile" element={<Profile />} />
                
                <Route path="/RoleSelection" element={<RoleSelection />} />
                
                <Route path="/EmployerDashboard" element={<EmployerDashboard />} />
                
                <Route path="/ManageApplications" element={<ManageApplications />} />
                
                <Route path="/FindPharmacists" element={<FindPharmacists />} />
                
                <Route path="/AnalyticsReports" element={<AnalyticsReports />} />
                
                <Route path="/Pharmacies" element={<Pharmacies />} />
                
                <Route path="/PharmacistDashboard" element={<PharmacistDashboard />} />
                
                <Route path="/ShiftDetails" element={<ShiftDetails />} />
                
                <Route path="/EmployerProfile" element={<EmployerProfile />} />
                
                <Route path="/PublicProfile" element={<PublicProfile />} />
                
                <Route path="/PharmacistWallet" element={<PharmacistWallet />} />
                
                <Route path="/AdminDashboard" element={<AdminDashboard />} />
                
                <Route path="/AdminUsers" element={<AdminUsers />} />
                
                <Route path="/AdminShifts" element={<AdminShifts />} />
                
                <Route path="/AdminApplications" element={<AdminApplications />} />
                
                <Route path="/AdminSettings" element={<AdminSettings />} />
                
                <Route path="/AdminPharmacies" element={<AdminPharmacies />} />
                
                <Route path="/AdminProfile" element={<AdminProfile />} />
                
                <Route path="/AdminSecurity" element={<AdminSecurity />} />
                
                <Route path="/FilledShiftDetails" element={<FilledShiftDetails />} />
                
                <Route path="/PharmacistShiftDetails" element={<PharmacistShiftDetails />} />
                
                <Route path="/EmployerWallet" element={<EmployerWallet />} />
                
                <Route path="/AdminWallet" element={<AdminWallet />} />
                
                <Route path="/PharmacistPublicView" element={<PharmacistPublicView />} />
                
                <Route path="/PharmacistCompletedShiftDetails" element={<PharmacistCompletedShiftDetails />} />
                
                <Route path="/CompletedShiftDetails" element={<CompletedShiftDetails />} />
                
                <Route path="/Notifications" element={<Notifications />} />
                
                <Route path="/PharmacistReviews" element={<PharmacistReviews />} />
                
                <Route path="/AdminNotifications" element={<AdminNotifications />} />
                
                <Route path="/EditShift" element={<EditShift />} />
                
                <Route path="/EmployerInvitations" element={<EmployerInvitations />} />
                
                <Route path="/PharmacistInvitations" element={<PharmacistInvitations />} />
                
                <Route path="/AdminPricing" element={<AdminPricing />} />
                
                <Route path="/AdminEmailBroadcast" element={<AdminEmailBroadcast />} />
                
                <Route path="/PharmacistProfile" element={<PharmacistProfile />} />
                
                <Route path="/PharmacistOnboarding" element={<PharmacistOnboarding />} />
                
                <Route path="/EmployerOnboarding" element={<EmployerOnboarding />} />
                
                <Route path="/EmployerProfileEdit" element={<EmployerProfileEdit />} />
                
                <Route path="/StatusNotify" element={<StatusNotify />} />
                
                <Route path="/BrowseEmployers" element={<BrowseEmployers />} />
                
                <Route path="/AdminOverride" element={<AdminOverride />} />
                
                <Route path="/MaintenanceMode" element={<MaintenanceMode />} />
                
                <Route path="/EmployerPublicView" element={<EmployerPublicView />} />
                
                <Route path="/EmployerSettings" element={<EmployerSettings />} />
                
                <Route path="/PharmacistSettings" element={<PharmacistSettings />} />
                
                <Route path="/PublicShift" element={<PublicShift />} />
                
                <Route path="/PaymentSuccess" element={<PaymentSuccess />} />
                
                <Route path="/PaymentCancel" element={<PaymentCancel />} />
                
                <Route path="/ExportUsers" element={<ExportUsers />} />
                
                <Route path="/AdminSystemTools" element={<AdminSystemTools />} />
                
                <Route path="/AdminVersionControl" element={<AdminVersionControl />} />
                
                <Route path="/About" element={<About />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}