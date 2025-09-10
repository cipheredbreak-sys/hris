import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme, Box } from '@mui/material';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { RBACProvider } from './contexts/RBACContext';
import { LoginForm } from './components/auth/LoginForm';
import { SignupForm } from './components/auth/SignupForm';
import { ProtectedRoute } from './components/rbac/ProtectedRoute';
import { RoleBasedNavigation } from './components/navigation/RoleBasedNavigation';
import { RoleBasedDashboard } from './components/dashboards/RoleBasedDashboard';
import { EmployeeProfile } from './components/employees/EmployeeProfile';
import { EmployeeCensusForm } from './components/employees/EmployeeCensusForm';
import EmployeesPage from './components/pages/EmployeesPage';
import BenefitPlansPage from './components/pages/BenefitPlansPage';
import EnrollmentsPage from './components/pages/EnrollmentsPage';
import ReportsPage from './components/pages/ReportsPage';
import SettingsPage from './components/pages/SettingsPage';
import EmployeeProfilePage from './components/pages/EmployeeProfilePage';
import EmployerListPage from './components/pages/EmployerListPage';
import AddEmployerPage from './components/pages/AddEmployerPage';
import ImportEmployeesPage from './components/pages/ImportEmployeesPage';
import CreatePlanPage from './components/pages/CreatePlanPage';
import CarrierExportsPage from './components/pages/CarrierExportsPage';
import CensusReportsPage from './components/pages/CensusReportsPage';
import UserPreferencesPage from './components/pages/UserPreferencesPage';
import BrokerEmployerListPage from './components/brokers/BrokerEmployerListPage';
import BrokerEmployeeListPage from './components/brokers/BrokerEmployeeListPage';
import BrokerPlanCatalogPage from './components/brokers/BrokerPlanCatalogPage';
import BrokerEnrollmentStatusPage from './components/brokers/BrokerEnrollmentStatusPage';
import BrokerEnrollmentReportsPage from './components/brokers/BrokerEnrollmentReportsPage';
import { PermissionResource, PermissionAction } from './types/rbac';

// UKG Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#00A3A1',
      dark: '#006B6D',
      light: '#4DD0CE',
    },
    secondary: {
      main: '#FF6B35',
    },
    background: {
      default: '#F9FAFB',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
});

// Main App Layout Component  
const AppLayout: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh'
      }}>
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <RBACProvider>
      <Box sx={{ display: 'flex' }}>
        <RoleBasedNavigation 
          open={true} 
          onClose={() => {}} 
        />
        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1, 
            minHeight: '100vh',
            paddingTop: '64px', // Account for AppBar height
            marginLeft: '280px', // Account for drawer width
            width: `calc(100% - 280px)` // Ensure proper width calculation
          }}
        >
          <Routes>
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <RoleBasedDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Employer Management Routes */}
            <Route 
              path="/employers" 
              element={
                <ProtectedRoute resource={PermissionResource.EMPLOYERS} action={PermissionAction.READ}>
                  <BrokerEmployerListPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/employers/list" 
              element={
                <ProtectedRoute resource={PermissionResource.EMPLOYERS} action={PermissionAction.READ}>
                  <BrokerEmployerListPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/employers/create" 
              element={
                <ProtectedRoute resource={PermissionResource.EMPLOYERS} action={PermissionAction.CREATE}>
                  <AddEmployerPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/employees" 
              element={
                <ProtectedRoute>
                  <EmployeesPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/employees/list" 
              element={
                <ProtectedRoute resource={PermissionResource.EMPLOYEES} action={PermissionAction.READ}>
                  <BrokerEmployeeListPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/employees/import" 
              element={
                <ProtectedRoute resource={PermissionResource.EMPLOYEES} action={PermissionAction.CREATE}>
                  <ImportEmployeesPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/employees/:employeeId" 
              element={
                <ProtectedRoute resource={PermissionResource.EMPLOYEES} action={PermissionAction.READ}>
                  <EmployeeProfile />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/census" 
              element={
                <ProtectedRoute>
                  <EmployeeCensusForm />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <EmployeeProfilePage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/plans" 
              element={
                <ProtectedRoute>
                  <BenefitPlansPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/plans/catalog" 
              element={
                <ProtectedRoute resource={PermissionResource.PLANS} action={PermissionAction.READ}>
                  <BrokerPlanCatalogPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/plans/create" 
              element={
                <ProtectedRoute resource={PermissionResource.PLANS} action={PermissionAction.CREATE}>
                  <CreatePlanPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute role="super_admin">
                  <Box sx={{ p: 3 }}>
                    <h2>Admin Page - Coming Soon</h2>
                    <p>This page is only accessible to Super Admins.</p>
                  </Box>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/enrollments" 
              element={
                <ProtectedRoute resource={PermissionResource.ENROLLMENTS} action={PermissionAction.READ}>
                  <EnrollmentsPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/enrollments/status" 
              element={
                <ProtectedRoute resource={PermissionResource.ENROLLMENTS} action={PermissionAction.READ}>
                  <BrokerEnrollmentStatusPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/enrollments/exports" 
              element={
                <ProtectedRoute resource={PermissionResource.ENROLLMENTS} action={PermissionAction.READ}>
                  <CarrierExportsPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/reports" 
              element={
                <ProtectedRoute resource={PermissionResource.REPORTS} action={PermissionAction.READ}>
                  <ReportsPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/reports/enrollment" 
              element={
                <ProtectedRoute resource={PermissionResource.REPORTS} action={PermissionAction.READ}>
                  <BrokerEnrollmentReportsPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/reports/census" 
              element={
                <ProtectedRoute resource={PermissionResource.REPORTS} action={PermissionAction.READ}>
                  <CensusReportsPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/settings" 
              element={
                <ProtectedRoute resource={PermissionResource.SETTINGS} action={PermissionAction.READ}>
                  <SettingsPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/settings/organization" 
              element={
                <ProtectedRoute resource={PermissionResource.SETTINGS} action={PermissionAction.READ}>
                  <SettingsPage />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/settings/user" 
              element={
                <ProtectedRoute>
                  <UserPreferencesPage />
                </ProtectedRoute>
              } 
            />

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Box>
      </Box>
    </RBACProvider>
  );
};

// Root App Component
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <AppLayout />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;