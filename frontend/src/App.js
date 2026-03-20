import logo from "./logo.svg";
import "./App.css";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './markup/components/ProtectedRoute'
import PageTransition from './markup/components/PageTransition'

// Public Pages
import Home from './markup/components/Home'
import About from './markup/pages/About'
import Contact from './markup/pages/Contact'
import Login from './markup/pages/Login'
import Register from './markup/pages/Register'
import ForgotPassword from './markup/pages/ForgotPassword'
import ResetPassword from './markup/pages/ResetPassword'

// Customer Pages
import CustomerDashboard from './markup/pages/customer/CustomerDashboard'
import CustomerProfile from './markup/pages/customer/CustomerProfile'
import SendRequest from './markup/pages/customer/SendRequest'

import WasteRequestsList from './markup/pages/customer/WasteRequestsList'

// Association Pages
import AssociationDashboard from './markup/pages/association/AssociationDashboard'
import AssociationProfile from './markup/pages/association/AssociationProfile'
import SendNotification from './markup/pages/association/SendNotification'

// City Admin Pages
import CityDashboard from './markup/pages/city/CityDashboard'
import SubCitiesOverview from './markup/pages/city/SubCitiesOverview'
import SubCitySummary from './markup/pages/city/SubCitySummary'
import ResourceRequests from './markup/pages/city/ResourceRequests'
import Policies from './markup/pages/city/Policies'
import AddSubcity from './markup/pages/city/AddSubcity'
import SubcityList from './markup/pages/city/SubcityList'

// Sub-City Admin Pages
import SubCityAdminDashboard from './markup/pages/subcity/SubCityAdminDashboard'

// Admin Pages
import AdminDashboard from './markup/pages/admin/AdminDashboard'
import AssociationLeadersManagement from './markup/pages/admin/AssociationLeadersManagement'
import WasteRequestsManagement from './markup/pages/admin/WasteRequestsManagement'

// Original Sub-city admin routes imports
import SubCityAdminLayout from "./markup/pages/authenticatedpages/sub-city-adminLayout/Sub-CityAdminLayout";
import SubCityDashboard from "./markup/components/sub-city-adminComponents/dashboard/SubCityDashboard";
import AddKebele from "./markup/components/sub-city-adminComponents/kebeles/AddKebele";
import Kebeles from "./markup/components/sub-city-adminComponents/kebeles/Kebeles";
import PriorityKebeles from "./markup/components/sub-city-adminComponents/kebeles/PriorityKebeles";
import AddAssociation from "./markup/components/sub-city-adminComponents/association/AddAssociation";
import Associations from "./markup/components/sub-city-adminComponents/association/Associations";
import AddCitizen from "./markup/components/sub-city-adminComponents/citizens/AddCitizen";
import CitizenRequests from "./markup/components/sub-city-adminComponents/citizens/CitizenRequests";
import Footer from "./markup/components/Footer"
import PublicHeader from "./markup/components/header/PublichHeader";
import LeaderDashboard from "./markup/components/association-leadersComponets/LeaderDashboard";


function AppRoutes() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
            {/* Public Routes */}
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
            <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
            <Route path="/forgot-password" element={<PageTransition><ForgotPassword /></PageTransition>} />
            <Route path="/reset-password" element={<PageTransition><ResetPassword /></PageTransition>} />

           {/* Original Sub-city admin routes - merged under /subcity/admin */}
           <Route path="/subcity/admin" element={<SubCityAdminLayout />}>
              <Route path="dashboard" element={<SubCityDashboard />} />
              <Route path="add-kebele" element={<AddKebele />} />
              <Route path="kebeles" element={<Kebeles />} />
              <Route path="priority-kebeles" element={<PriorityKebeles />} />
              <Route path="add-association" element={<AddAssociation />} />
              <Route path="associations" element={<Associations />} />
              <Route path="add-citizen" element={<AddCitizen />} />
              <Route path="collection-requests" element={<CitizenRequests />} />
            </Route>


            {/* Customer Routes */}
            <Route
              path="/customer/dashboard"
              element={
                <ProtectedRoute allowedRoles={['CITIZEN']}>
                  <PageTransition><CustomerDashboard /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/profile"
              element={
                <ProtectedRoute allowedRoles={['CITIZEN']}>
                  <PageTransition><CustomerProfile /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/send-request"
              element={
                <ProtectedRoute allowedRoles={['CITIZEN']}>
                  <PageTransition><SendRequest /></PageTransition>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/customer/waste-requests"
              element={
                <ProtectedRoute allowedRoles={['CITIZEN']}>
                  <PageTransition><WasteRequestsList /></PageTransition>
                </ProtectedRoute>
              }
            />

            {/* Association Routes */}
            <Route
              path="/association/dashboard"
              element={
                <ProtectedRoute allowedRoles={['ASSOCIATION_LEADER']}>
                  <PageTransition><AssociationDashboard /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/association/profile"
              element={
                <ProtectedRoute allowedRoles={['ASSOCIATION_LEADER']}>
                  <PageTransition><LeaderDashboard /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/association/send-notification"
              element={
                <ProtectedRoute allowedRoles={['ASSOCIATION_LEADER']}>
                  <PageTransition><SendNotification /></PageTransition>
                </ProtectedRoute>
              }
            />

            {/* City Admin Routes */}
            <Route
              path="/city/dashboard"
              element={
                <ProtectedRoute allowedRoles={['CITY_ADMIN', 'ADMIN']}>
                  <PageTransition><CityDashboard /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/city/add-subcity"
              element={
                <ProtectedRoute allowedRoles={['CITY_ADMIN', 'ADMIN']}>
                  <PageTransition><AddSubcity /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/city/subcity-list"
              element={
                <ProtectedRoute allowedRoles={['CITY_ADMIN', 'ADMIN']}>
                  <PageTransition><SubcityList /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/city/subcities"
              element={
                <ProtectedRoute allowedRoles={['CITY_ADMIN', 'ADMIN']}>
                  <PageTransition><SubCitiesOverview /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/city/subcity/:id/summary"
              element={
                <ProtectedRoute allowedRoles={['CITY_ADMIN', 'ADMIN']}>
                  <PageTransition><SubCitySummary /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/city/resource-requests"
              element={
                <ProtectedRoute allowedRoles={['CITY_ADMIN', 'ADMIN']}>
                  <PageTransition><ResourceRequests /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/city/policies"
              element={
                <ProtectedRoute allowedRoles={['CITY_ADMIN', 'ADMIN']}>
                  <PageTransition><Policies /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/city/customer-requests"
              element={
                <ProtectedRoute allowedRoles={['CITY_ADMIN', 'ADMIN']}>
                  <PageTransition><WasteRequestsList /></PageTransition>
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['ADMIN', 'CITY_ADMIN']}>
                  <PageTransition><AdminDashboard /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/association-leaders"
              element={
                <ProtectedRoute allowedRoles={['ADMIN', 'CITY_ADMIN']}>
                  <PageTransition><AssociationLeadersManagement /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/association-leaders/pending"
              element={
                <ProtectedRoute allowedRoles={['ADMIN', 'CITY_ADMIN']}>
                  <PageTransition><AssociationLeadersManagement /></PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/waste-requests"
              element={
                <ProtectedRoute allowedRoles={['ADMIN', 'CITY_ADMIN', 'SUB_CITY_ADMIN']}>
                  <PageTransition><WasteRequestsManagement /></PageTransition>
                </ProtectedRoute>
              }
            />

            {/* Default redirect - careful with this one as it might block other routes, but here we placed specific routes first */}
             {/* <Route path="*" element={<Navigate to="/" replace />} /> */ }

      </Routes>
    </AnimatePresence>
  )
}

function App() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  const isPublicRoute =
    location.pathname === '/' ||
    location.pathname === '/about' ||
    location.pathname === '/contact' ||
    location.pathname === '/login' ||
    location.pathname === '/register' ||
    location.pathname === '/forgot-password' ||
    location.pathname === '/reset-password'
  
  return (
    <AuthProvider>
      <div className={`App admin-layout ${isHomePage ? 'home-page-layout' : ''}`}>
       {/* PublicHeader might conflict with new design, kept for original routes, but maybe needs conditional rendering */}
        <Toaster 
            position="top-right" 
            toastOptions={{
              duration: 3000,
              style: {
                background: '#fff',
                color: '#1f2937',
                borderRadius: '0.75rem',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              },
              success: {
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
        />
        {isPublicRoute && <PublicHeader />}
        <div className={isPublicRoute ? 'public-content' : ''}>
          <AppRoutes />
        </div>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
