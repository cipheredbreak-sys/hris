import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AddEmployerModal from '../employers/AddEmployerModal';
import WelcomeModal from '../employees/WelcomeModal';
import { useAuth } from '../../contexts/AuthContext';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Chip,
  IconButton,
  Alert,
  LinearProgress,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControlLabel,
  Checkbox,
  FormGroup
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  TrendingUp,
  People,
  Business,
  Assignment,
  Notifications,
  ChevronRight,
  Warning,
  CheckCircle,
  Schedule,
  Assessment,
  FileDownload,
  Add,
  Settings,
  AdminPanelSettings
} from '@mui/icons-material';
import { useRBAC } from '../../contexts/RBACContext';
import { PermissionGate } from '../rbac/PermissionGate';
import { SystemRole, PermissionResource, PermissionAction } from '../../types/rbac';

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon: React.ReactElement;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  action?: {
    label: string;
    onClick: () => void;
  };
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  icon,
  color = 'primary',
  action
}) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h4" component="div" sx={{ mb: 1 }}>
              {value}
            </Typography>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            )}
            {trend && (
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <TrendingUp 
                  sx={{ 
                    fontSize: 16, 
                    mr: 0.5, 
                    color: trend.isPositive ? 'success.main' : 'error.main',
                    transform: trend.isPositive ? 'none' : 'rotate(180deg)'
                  }} 
                />
                <Typography 
                  variant="body2" 
                  sx={{ color: trend.isPositive ? 'success.main' : 'error.main' }}
                >
                  {Math.abs(trend.value)}% from last month
                </Typography>
              </Box>
            )}
          </Box>
          <Avatar sx={{ bgcolor: `${color}.main` }}>
            {icon}
          </Avatar>
        </Box>
        {action && (
          <Box sx={{ mt: 2 }}>
            <Button 
              size="small" 
              onClick={action.onClick}
              endIcon={<ChevronRight />}
            >
              {action.label}
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

// Super Admin Dashboard
const SuperAdminDashboard: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        System Administration
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Organizations"
            value={47}
            subtitle="Brokers, Employers, Carriers"
            icon={<Business />}
            color="primary"
            trend={{ value: 8, isPositive: true }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Active Users"
            value={1253}
            subtitle="Across all organizations"
            icon={<People />}
            color="success"
            trend={{ value: 12, isPositive: true }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="System Health"
            value="98.7%"
            subtitle="Uptime last 30 days"
            icon={<CheckCircle />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Active Enrollments"
            value={15847}
            subtitle="Current enrollment period"
            icon={<Assignment />}
            color="secondary"
            trend={{ value: 23, isPositive: true }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent System Activity
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon><AdminPanelSettings color="primary" /></ListItemIcon>
                  <ListItemText 
                    primary="New broker organization created"
                    secondary="Acme Benefits Partners - 2 hours ago"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon><Warning color="warning" /></ListItemIcon>
                  <ListItemText 
                    primary="High API usage detected"
                    secondary="Boston Insurance Co - 3 hours ago"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText 
                    primary="System backup completed"
                    secondary="Daily backup - 4 hours ago"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button variant="contained" startIcon={<Add />}>
                  Create Organization
                </Button>
                <Button variant="outlined" startIcon={<People />}>
                  Manage Users
                </Button>
                <Button variant="outlined" startIcon={<Assessment />}>
                  System Reports
                </Button>
                <Button variant="outlined" startIcon={<Settings />}>
                  System Settings
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

// Broker Dashboard
const BrokerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isAddEmployerModalOpen, setIsAddEmployerModalOpen] = useState(false);
  const [editingEmployer, setEditingEmployer] = useState(null);
  const [employers, setEmployers] = useState([
    { id: 'emp-1', name: 'TechCorp Inc.', email: 'contact@techcorp.com', employeeSize: '51-100', contributionPercentage: '80', insuranceTypes: ['medical', 'dental'], status: 'Active', createdAt: '2024-01-15' },
    { id: 'emp-2', name: 'StartupXYZ', email: 'hr@startupxyz.com', employeeSize: '11-50', contributionPercentage: '75', insuranceTypes: ['medical', 'vision'], status: 'Active', createdAt: '2024-02-01' }
  ]);

  const handleAddNewEmployer = () => {
    setIsAddEmployerModalOpen(true);
  };

  const handleEmployerAdded = (newEmployer: any) => {
    setEmployers(prev => [...prev, newEmployer]);
  };

  const handleEditEmployer = (employer: any) => {
    setEditingEmployer(employer);
    setIsAddEmployerModalOpen(true);
  };

  const handleEmployerUpdated = (updatedEmployer: any) => {
    setEmployers(prev => prev.map(emp => 
      emp.id === updatedEmployer.id ? updatedEmployer : emp
    ));
    setEditingEmployer(null);
  };

  const handleModalClose = () => {
    setIsAddEmployerModalOpen(false);
    setEditingEmployer(null);
  };

  const handleGenerateReports = () => {
    navigate('/reports');
  };

  const handleSendNotifications = () => {
    // For now, show an alert. Later this could open a modal or navigate to notifications page
    alert('Send Notifications feature coming soon! This will allow you to send enrollment reminders, updates, and announcements to employers and employees.');
  };

  const handleQuickAction = () => {
    navigate('/employers');
  };

  return (
    <Box sx={{ p: 3, bgcolor: '#f8f9fa', minHeight: 'calc(100vh - 64px)' }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 0.5 }}>
          Dashboard
        </Typography>
        <Typography variant="body1" sx={{ color: '#6c757d' }}>
          Welcome back! Here's what's happening with your benefits today.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <Card sx={{ 
            p: 3, 
            bgcolor: 'white',
            borderRadius: 2,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            border: '1px solid #e9ecef'
          }}>
            <Typography variant="h3" sx={{ color: '#17a2b8', fontWeight: 700, mb: 1 }}>
              {employers.length}
            </Typography>
            <Typography variant="body2" sx={{ color: '#6c757d', fontWeight: 500 }}>
              Active Employers
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ 
            p: 3, 
            bgcolor: 'white',
            borderRadius: 2,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            border: '1px solid #e9ecef'
          }}>
            <Typography variant="h3" sx={{ color: '#28a745', fontWeight: 700, mb: 1 }}>
              348
            </Typography>
            <Typography variant="body2" sx={{ color: '#6c757d', fontWeight: 500 }}>
              Total Employees
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ 
            p: 3, 
            bgcolor: 'white',
            borderRadius: 2,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            border: '1px solid #e9ecef'
          }}>
            <Typography variant="h3" sx={{ color: '#ffc107', fontWeight: 700, mb: 1 }}>
              $2.4M
            </Typography>
            <Typography variant="body2" sx={{ color: '#6c757d', fontWeight: 500 }}>
              Annual Premiums
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ 
            p: 3, 
            bgcolor: 'white',
            borderRadius: 2,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            border: '1px solid #e9ecef'
          }}>
            <Typography variant="h3" sx={{ color: '#dc3545', fontWeight: 700, mb: 1 }}>
              24
            </Typography>
            <Typography variant="body2" sx={{ color: '#6c757d', fontWeight: 500 }}>
              Pending Actions
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Main Content */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ 
            bgcolor: 'white',
            borderRadius: 2,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            border: '1px solid #e9ecef'
          }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ color: '#2c3e50', fontWeight: 600 }}>
                  Recent Employers ({employers.length})
                </Typography>
                <Button 
                  variant="contained" 
                  size="small"
                  onClick={handleAddNewEmployer}
                  sx={{ 
                    textTransform: 'none',
                    bgcolor: '#17a2b8',
                    '&:hover': { bgcolor: '#138a9e' },
                    color: 'white',
                    fontWeight: 600,
                    borderRadius: 1.5
                  }}
                >
                  Add New
                </Button>
              </Box>
              {employers.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 6, color: '#6c757d' }}>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    No employers added yet
                  </Typography>
                  <Typography variant="body2">
                    Click "Add New" to get started
                  </Typography>
                </Box>
              ) : (
                <List sx={{ p: 0 }}>
                  {employers.map((employer, index) => (
                    <Box key={employer.id}>
                      <ListItem sx={{ px: 0, py: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="subtitle1" sx={{ mb: 0.5, fontWeight: 600, color: '#2c3e50' }}>
                              {employer.name}
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#6c757d', mb: 0.5 }}>
                              {employer.email}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#6c757d' }}>
                              {employer.employeeSize} employees • {employer.contributionPercentage}% contribution • {employer.insuranceTypes.join(', ')}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                            <Button 
                              size="small" 
                              variant="text"
                              onClick={() => handleEditEmployer(employer)}
                              sx={{ 
                                minWidth: 'auto',
                                color: '#17a2b8',
                                textTransform: 'none',
                                fontWeight: 500
                              }}
                            >
                              Edit
                            </Button>
                            <Chip 
                              label={employer.status} 
                              size="small" 
                              sx={{ 
                                bgcolor: employer.status === 'Active' ? '#d1f2eb' : '#f8d7da', 
                                color: employer.status === 'Active' ? '#155724' : '#721c24',
                                fontWeight: 500
                              }} 
                            />
                          </Box>
                        </Box>
                      </ListItem>
                      {index < employers.length - 1 && <Divider />}
                    </Box>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card sx={{ 
            bgcolor: 'white',
            borderRadius: 2,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            border: '1px solid #e9ecef'
          }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#2c3e50', fontWeight: 600, mb: 3 }}>
                Recent Activity
              </Typography>
              <List sx={{ p: 0 }}>
                <ListItem sx={{ px: 0, py: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5, color: '#2c3e50' }}>
                        System Login
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#6c757d' }}>
                        3 minutes ago
                      </Typography>
                    </Box>
                    <Chip 
                      label="login" 
                      size="small" 
                      sx={{ bgcolor: '#e3f2fd', color: '#1976d2', fontWeight: 500, height: 24 }} 
                    />
                  </Box>
                </ListItem>
                <Divider />
                <ListItem sx={{ px: 0, py: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5, color: '#2c3e50' }}>
                        Employer Added
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#6c757d' }}>
                        {employers.length > 0 ? `${employers[employers.length - 1].name} - 5 min ago` : 'No recent additions'}
                      </Typography>
                    </Box>
                    <Chip 
                      label="add" 
                      size="small" 
                      sx={{ bgcolor: '#d1f2eb', color: '#155724', fontWeight: 500, height: 24 }} 
                    />
                  </Box>
                </ListItem>
                <Divider />
                <ListItem sx={{ px: 0, py: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5, color: '#2c3e50' }}>
                        Report Generated
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#6c757d' }}>
                        12 minutes ago
                      </Typography>
                    </Box>
                    <Chip 
                      label="report" 
                      size="small" 
                      sx={{ bgcolor: '#fff3cd', color: '#856404', fontWeight: 500, height: 24 }} 
                    />
                  </Box>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      <AddEmployerModal 
        open={isAddEmployerModalOpen} 
        onClose={handleModalClose}
        onEmployerAdded={editingEmployer ? handleEmployerUpdated : handleEmployerAdded}
        editingEmployer={editingEmployer}
      />
    </Box>
  );
};

// Employer Dashboard
const EmployerDashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleAddEmployee = () => {
    navigate('/employees/new');
  };

  const handleImportEmployees = () => {
    alert('Import Employees feature coming soon! This will allow you to bulk import employee data via CSV or Excel files.');
  };

  const handleViewReports = () => {
    navigate('/reports');
  };

  const handleQuickAction = () => {
    navigate('/employees');
  };

  return (
    <Box sx={{ bgcolor: '#f5f7fa', minHeight: '100vh', p: 0, m: -3 }}>
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 400, color: '#2c3e50', mb: 0.5 }}>
              Welcome back, Employer!
            </Typography>
            <Typography variant="body1" sx={{ color: '#7f8c8d' }}>
              Here's what's happening with your benefits today.
            </Typography>
          </Box>
          <Button 
            variant="contained" 
            onClick={handleQuickAction}
            sx={{ 
              bgcolor: '#17a2b8', 
              '&:hover': { bgcolor: '#138a9e' },
              borderRadius: '6px',
              textTransform: 'none',
              fontWeight: 500
            }}
          >
            + Quick Action
          </Button>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 3, textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <Typography variant="h2" sx={{ color: '#17a2b8', fontWeight: 400, mb: 1 }}>
                45
              </Typography>
              <Typography variant="body2" sx={{ color: '#6c757d', textTransform: 'uppercase', letterSpacing: 1 }}>
                ACTIVE EMPLOYEES
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 3, textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <Typography variant="h2" sx={{ color: '#17a2b8', fontWeight: 400, mb: 1 }}>
                89%
              </Typography>
              <Typography variant="body2" sx={{ color: '#6c757d', textTransform: 'uppercase', letterSpacing: 1 }}>
                ENROLLMENT RATE
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 3, textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <Typography variant="h2" sx={{ color: '#17a2b8', fontWeight: 400, mb: 1 }}>
                3
              </Typography>
              <Typography variant="body2" sx={{ color: '#6c757d', textTransform: 'uppercase', letterSpacing: 1 }}>
                PENDING ACTIONS
              </Typography>
            </Card>
          </Grid>
        </Grid>

        {/* Content Grid */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card sx={{ boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#17a2b8', mb: 3 }}>
                  Recent Employee Activity
                </Typography>
                <List>
                  <ListItem sx={{ px: 0, py: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                      <Box>
                        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Login</Typography>
                        <Typography variant="body2" sx={{ color: '#6c757d' }}>employer@hris.demo - 0 minutes ago</Typography>
                      </Box>
                      <Chip label="login" size="small" sx={{ bgcolor: '#e9ecef', color: '#495057' }} />
                    </Box>
                  </ListItem>
                  <Divider />
                  <ListItem sx={{ px: 0, py: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                      <Box>
                        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Logout</Typography>
                        <Typography variant="body2" sx={{ color: '#6c757d' }}>broker@hris.demo - 0 minutes ago</Typography>
                      </Box>
                      <Chip label="logout" size="small" sx={{ bgcolor: '#e9ecef', color: '#495057' }} />
                    </Box>
                  </ListItem>
                  <Divider />
                  <ListItem sx={{ px: 0, py: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                      <Box>
                        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Login</Typography>
                        <Typography variant="body2" sx={{ color: '#6c757d' }}>broker@hris.demo - 5 minutes ago</Typography>
                      </Box>
                      <Chip label="login" size="small" sx={{ bgcolor: '#e9ecef', color: '#495057' }} />
                    </Box>
                  </ListItem>
                  <Divider />
                  <ListItem sx={{ px: 0, py: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                      <Box>
                        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Invitation_Sent</Typography>
                        <Typography variant="body2" sx={{ color: '#6c757d' }}>None - 7 minutes ago</Typography>
                      </Box>
                      <Chip label="invitation_sent" size="small" sx={{ bgcolor: '#e9ecef', color: '#495057' }} />
                    </Box>
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ mb: 2, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#17a2b8', mb: 3 }}>
                  Quick Actions
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Button 
                    variant="outlined" 
                    onClick={handleAddEmployee}
                    sx={{ textTransform: 'none', justifyContent: 'flex-start' }} 
                    startIcon={<span>👥</span>}
                  >
                    Add Employee
                  </Button>
                  <Button 
                    variant="outlined" 
                    onClick={handleImportEmployees}
                    sx={{ textTransform: 'none', justifyContent: 'flex-start' }} 
                    startIcon={<span>📊</span>}
                  >
                    Import Employees
                  </Button>
                  <Button 
                    variant="outlined" 
                    onClick={handleViewReports}
                    sx={{ textTransform: 'none', justifyContent: 'flex-start' }} 
                    startIcon={<span>📈</span>}
                  >
                    View Reports
                  </Button>
                </Box>
              </CardContent>
            </Card>
            <Card sx={{ boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#17a2b8', mb: 2 }}>
                  Upcoming Renewals
                </Typography>
                <Typography variant="body2" sx={{ color: '#6c757d' }}>
                  TechCorp Inc.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

// Employee Dashboard
const EmployeeDashboard: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [censusStatus, setCensusStatus] = useState<'not_started' | 'in_progress' | 'submitted'>('not_started');
  const [censusData, setCensusData] = useState(null);
  const dueDate = '2024-12-31'; // This would come from the broker in a real app

  // Check if this is the first login and if census has been completed
  useEffect(() => {
    if (user?.id) {
      // Check if welcome modal has been shown this session
      const welcomeShown = sessionStorage.getItem('welcomeModalShown');
      
      // Check census status
      const savedCensusData = localStorage.getItem(`census_${user.id}`);
      if (savedCensusData) {
        const parsedData = JSON.parse(savedCensusData);
        setCensusStatus(parsedData.status);
        setCensusData(parsedData);
      }

      // Show welcome modal if first login and census not completed
      if (!welcomeShown && censusStatus === 'not_started') {
        setShowWelcomeModal(true);
      }
    }
  }, [user?.id, censusStatus]);

  // Auto-open profile modal if navigated to /profile
  useEffect(() => {
    if (location.pathname === '/profile') {
      // Navigate back to dashboard to clean up the URL
      navigate('/dashboard', { replace: true });
    }
  }, [location.pathname, navigate]);

  const handleCompleteCensus = () => {
    navigate('/census');
  };

  const handleCloseWelcomeModal = () => {
    setShowWelcomeModal(false);
  };

  const formatDueDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) {
      return 'Overdue';
    } else if (diffDays === 1) {
      return '1 day remaining';
    } else {
      return `${diffDays} days remaining`;
    }
  };

  const getCensusStatusColor = () => {
    switch (censusStatus) {
      case 'submitted':
        return 'success';
      case 'in_progress':
        return 'warning';
      default:
        return 'error';
    }
  };

  const getCensusStatusText = () => {
    switch (censusStatus) {
      case 'submitted':
        return 'Submitted';
      case 'in_progress':
        return 'In Progress';
      default:
        return 'Not Started';
    }
  };

  return (
    <>
      {/* Welcome Modal */}
      {showWelcomeModal && (
        <WelcomeModal
          open={showWelcomeModal}
          onClose={handleCloseWelcomeModal}
          onCompleteCensus={handleCompleteCensus}
          dueDate={dueDate}
          censusStatus={censusStatus}
        />
      )}

      <Box sx={{ bgcolor: '#f5f7fa', minHeight: '100vh', p: 0, m: -3 }}>
        <Box sx={{ p: 3 }}>
          {/* Header with Due Date Alert */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: 400, color: '#2c3e50', mb: 0.5 }}>
              Welcome back, {user?.firstName || 'Employee'}!
            </Typography>
            <Typography variant="body1" sx={{ color: '#7f8c8d', mb: 2 }}>
              {censusStatus === 'submitted' 
                ? 'Your census data has been submitted. You can update it anytime if needed.' 
                : 'Please complete your census data to ensure accurate benefits enrollment.'
              }
            </Typography>
            
            {/* Due Date Alert */}
            <Alert 
              severity={censusStatus === 'submitted' ? 'success' : 'warning'} 
              sx={{ mb: 2 }}
              action={
                censusStatus !== 'submitted' && (
                  <Button 
                    color="inherit" 
                    size="small" 
                    onClick={handleCompleteCensus}
                    sx={{ fontWeight: 600 }}
                  >
                    Complete Now
                  </Button>
                )
              }
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {censusStatus === 'submitted' ? 'Census Completed ✓' : `Census Due: ${formatDueDate(dueDate)}`}
              </Typography>
              <Typography variant="body2">
                {censusStatus === 'submitted' 
                  ? 'Thank you for completing your census information.'
                  : 'Complete your personal information and dependent details.'
                }
              </Typography>
            </Alert>
          </Box>

          {/* Stats Cards - Simplified */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={4}>
              <Card 
                sx={{ 
                  p: 3, 
                  textAlign: 'center', 
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)', 
                  cursor: 'pointer',
                  '&:hover': { boxShadow: '0 4px 8px rgba(0,0,0,0.15)' }
                }} 
                onClick={handleCompleteCensus}
              >
                <Typography variant="h2" sx={{ color: getCensusStatusColor() === 'success' ? '#28a745' : '#e74c3c', fontWeight: 400, mb: 1 }}>
                  {getCensusStatusText()}
                </Typography>
                <Typography variant="body2" sx={{ color: '#6c757d', textTransform: 'uppercase', letterSpacing: 1 }}>
                  CENSUS STATUS
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 3, textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <Typography variant="h2" sx={{ color: '#17a2b8', fontWeight: 400, mb: 1 }}>
                  {censusData ? (censusData as any).dependents?.length || 0 : 0}
                </Typography>
                <Typography variant="body2" sx={{ color: '#6c757d', textTransform: 'uppercase', letterSpacing: 1 }}>
                  DEPENDENTS
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 3, textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <Typography variant="h2" sx={{ color: '#17a2b8', fontWeight: 400, mb: 1 }}>
                  {censusData ? (censusData as any).emergencyContacts?.length || 0 : 0}
                </Typography>
                <Typography variant="body2" sx={{ color: '#6c757d', textTransform: 'uppercase', letterSpacing: 1 }}>
                  EMERGENCY CONTACTS
                </Typography>
              </Card>
            </Grid>
          </Grid>

          {/* Main Action Card */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card sx={{ boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: 300 }}>
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Assignment sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
                    {censusStatus === 'submitted' ? 'Census Completed' : 'Complete Your Census'}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 400, mx: 'auto' }}>
                    {censusStatus === 'submitted' 
                      ? 'Your census information has been successfully submitted. You can review or update it anytime.'
                      : 'Help us provide you with the best benefits experience by completing your personal and family information.'
                    }
                  </Typography>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={handleCompleteCensus}
                    sx={{ 
                      bgcolor: 'primary.main',
                      '&:hover': { bgcolor: 'primary.dark' },
                      fontWeight: 600,
                      px: 4,
                      py: 1.5
                    }}
                  >
                    {censusStatus === 'submitted' ? 'Review Census' : 'Start Census'}
                  </Button>
                  
                  {censusStatus !== 'submitted' && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        Estimated time: 5-10 minutes
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Card sx={{ mb: 2, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#17a2b8', mb: 3 }}>
                    Quick Info
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box>
                      <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>Your Information</Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {user?.firstName} {user?.lastName}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#6c757d' }}>
                        {user?.email}
                      </Typography>
                    </Box>
                    
                    <Divider />
                    
                    <Box>
                      <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>Census Due Date</Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {new Date(dueDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </Typography>
                      <Chip 
                        label={formatDueDate(dueDate)}
                        size="small" 
                        color={censusStatus === 'submitted' ? 'success' : 'warning'}
                        sx={{ mt: 1 }}
                      />
                    </Box>

                    {censusData && censusStatus === 'submitted' && (
                      <>
                        <Divider />
                        <Box>
                          <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>Last Updated</Typography>
                          <Typography variant="body2">
                            {new Date((censusData as any).lastUpdated).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
};

// Main Role-Based Dashboard Component
export const RoleBasedDashboard: React.FC = () => {
  const { userRole, user } = useRBAC();

  if (!user) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="warning">
          Please log in to view your dashboard.
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 0 }}>
      {userRole === SystemRole.SUPER_ADMIN && (
        <SuperAdminDashboard />
      )}

      {userRole === SystemRole.BROKER_ADMIN && (
        <BrokerDashboard />
      )}

      {userRole === SystemRole.BROKER_USER && (
        <BrokerDashboard />
      )}

      {userRole === SystemRole.EMPLOYER_ADMIN && (
        <EmployerDashboard />
      )}

      {userRole === SystemRole.EMPLOYER_HR && (
        <EmployerDashboard />
      )}

      {userRole === SystemRole.EMPLOYEE && (
        <EmployeeDashboard />
      )}

      {/* Fallback for unrecognized roles */}
      {(!userRole || !Object.values(SystemRole).includes(userRole as SystemRole)) && (
        <Alert severity="info">
          <Typography variant="h6" gutterBottom>
            Welcome to HRIS Group Benefits!
          </Typography>
          <Typography>
            Your account role is not fully configured. 
            Please contact your administrator to set up your dashboard access.
          </Typography>
        </Alert>
      )}
    </Box>
  );
};

export default RoleBasedDashboard;