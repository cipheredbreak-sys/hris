import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider
} from '@mui/material';
import {
  Search,
  Download,
  Visibility,
  Business,
  People,
  FilterList,
  TrendingUp,
  Warning,
  CheckCircle,
  AccessTime,
  Assignment,
  Email,
  Phone,
  CalendarToday,
  Schedule
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface EnrollmentStatus {
  id: string;
  employerId: string;
  employerName: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  totalEmployees: number;
  eligibleEmployees: number;
  enrolledEmployees: number;
  pendingEmployees: number;
  declinedEmployees: number;
  waivedEmployees: number;
  enrollmentDeadline: string;
  daysToDeadline: number;
  enrollmentPeriodStart: string;
  enrollmentPeriodEnd: string;
  status: 'not_started' | 'active' | 'completed' | 'overdue';
  completionPercentage: number;
  totalPremium: number;
  avgPremiumPerEmployee: number;
  planTypes: string[];
  lastActivity: string;
  brokerNotes: string;
}

const mockEnrollmentData: EnrollmentStatus[] = [
  {
    id: '1',
    employerId: '1',
    employerName: 'TechCorp Solutions',
    contactPerson: 'Sarah Johnson',
    contactEmail: 'sarah@techcorp.com',
    contactPhone: '(555) 123-4567',
    totalEmployees: 75,
    eligibleEmployees: 72,
    enrolledEmployees: 68,
    pendingEmployees: 3,
    declinedEmployees: 1,
    waivedEmployees: 0,
    enrollmentDeadline: '2024-12-15',
    daysToDeadline: 7,
    enrollmentPeriodStart: '2024-11-01',
    enrollmentPeriodEnd: '2024-12-15',
    status: 'active',
    completionPercentage: 94.4,
    totalPremium: 45000,
    avgPremiumPerEmployee: 662,
    planTypes: ['Health', 'Dental', 'Vision', 'Life'],
    lastActivity: '2024-12-08',
    brokerNotes: 'Strong participation. On track for completion.'
  },
  {
    id: '2',
    employerId: '2',
    employerName: 'Green Valley Manufacturing',
    contactPerson: 'Mike Chen',
    contactEmail: 'mike@greenvalley.com',
    contactPhone: '(555) 234-5678',
    totalEmployees: 150,
    eligibleEmployees: 145,
    enrolledEmployees: 95,
    pendingEmployees: 25,
    declinedEmployees: 15,
    waivedEmployees: 10,
    enrollmentDeadline: '2024-12-20',
    daysToDeadline: 12,
    enrollmentPeriodStart: '2024-11-15',
    enrollmentPeriodEnd: '2024-12-20',
    status: 'active',
    completionPercentage: 65.5,
    totalPremium: 82500,
    avgPremiumPerEmployee: 868,
    planTypes: ['Health', 'Dental', 'Life'],
    lastActivity: '2024-12-05',
    brokerNotes: 'Need to follow up on pending enrollments. Manufacturing shift workers need additional outreach.'
  },
  {
    id: '3',
    employerId: '3',
    employerName: 'Downtown Dental Group',
    contactPerson: 'Lisa Wang',
    contactEmail: 'lisa@downtowndental.com',
    contactPhone: '(555) 345-6789',
    totalEmployees: 18,
    eligibleEmployees: 18,
    enrolledEmployees: 2,
    pendingEmployees: 16,
    declinedEmployees: 0,
    waivedEmployees: 0,
    enrollmentDeadline: '2024-12-31',
    daysToDeadline: 23,
    enrollmentPeriodStart: '2024-12-01',
    enrollmentPeriodEnd: '2024-12-31',
    status: 'not_started',
    completionPercentage: 11.1,
    totalPremium: 12600,
    avgPremiumPerEmployee: 700,
    planTypes: ['Health', 'Dental', 'Vision'],
    lastActivity: '2024-11-25',
    brokerNotes: 'New client. Need to schedule enrollment meeting and provide education materials.'
  },
  {
    id: '4',
    employerId: '4',
    employerName: 'Sunrise Consulting',
    contactPerson: 'David Brown',
    contactEmail: 'david@sunriseconsulting.com',
    contactPhone: '(555) 456-7890',
    totalEmployees: 32,
    eligibleEmployees: 30,
    enrolledEmployees: 30,
    pendingEmployees: 0,
    declinedEmployees: 0,
    waivedEmployees: 0,
    enrollmentDeadline: '2024-12-10',
    daysToDeadline: 2,
    enrollmentPeriodStart: '2024-10-15',
    enrollmentPeriodEnd: '2024-12-10',
    status: 'completed',
    completionPercentage: 100,
    totalPremium: 28800,
    avgPremiumPerEmployee: 960,
    planTypes: ['Health', 'Dental', 'Vision', 'Life'],
    lastActivity: '2024-12-07',
    brokerNotes: 'Excellent participation rate. All employees enrolled successfully.'
  },
  {
    id: '5',
    employerId: '5',
    employerName: 'Metro Restaurant Group',
    contactPerson: 'Jennifer Smith',
    contactEmail: 'jennifer@metrorestaurants.com',
    contactPhone: '(555) 567-8901',
    totalEmployees: 320,
    eligibleEmployees: 280,
    enrolledEmployees: 180,
    pendingEmployees: 45,
    declinedEmployees: 35,
    waivedEmployees: 20,
    enrollmentDeadline: '2024-12-05',
    daysToDeadline: -3,
    enrollmentPeriodStart: '2024-10-01',
    enrollmentPeriodEnd: '2024-12-05',
    status: 'overdue',
    completionPercentage: 64.3,
    totalPremium: 156000,
    avgPremiumPerEmployee: 867,
    planTypes: ['Health', 'Dental'],
    lastActivity: '2024-12-09',
    brokerNotes: 'Deadline passed. Working with HR to process remaining enrollments. High turnover industry.'
  }
];

export const BrokerEnrollmentStatusPage: React.FC = () => {
  const { user } = useAuth();
  const [enrollments] = useState<EnrollmentStatus[]>(mockEnrollmentData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedEnrollment, setSelectedEnrollment] = useState<EnrollmentStatus | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'active':
        return 'info';
      case 'not_started':
        return 'warning';
      case 'overdue':
        return 'error';
      default:
        return 'default';
    }
  };

  const getPriorityColor = (daysToDeadline: number) => {
    if (daysToDeadline < 0) return 'error';
    if (daysToDeadline <= 5) return 'warning';
    if (daysToDeadline <= 14) return 'info';
    return 'success';
  };

  const filteredEnrollments = enrollments.filter(enrollment => {
    const matchesSearch = 
      enrollment.employerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enrollment.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enrollment.contactEmail.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || enrollment.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getOverallStats = () => {
    const totalEmployers = enrollments.length;
    const activeEnrollments = enrollments.filter(e => e.status === 'active').length;
    const completedEnrollments = enrollments.filter(e => e.status === 'completed').length;
    const overdueEnrollments = enrollments.filter(e => e.status === 'overdue').length;
    const totalEligibleEmployees = enrollments.reduce((sum, e) => sum + e.eligibleEmployees, 0);
    const totalEnrolledEmployees = enrollments.reduce((sum, e) => sum + e.enrolledEmployees, 0);
    const totalPremium = enrollments.reduce((sum, e) => sum + e.totalPremium, 0);
    const overallEnrollmentRate = totalEligibleEmployees > 0 ? (totalEnrolledEmployees / totalEligibleEmployees) * 100 : 0;

    return { 
      totalEmployers, 
      activeEnrollments, 
      completedEnrollments, 
      overdueEnrollments,
      totalEligibleEmployees,
      totalEnrolledEmployees,
      totalPremium,
      overallEnrollmentRate
    };
  };

  const stats = getOverallStats();

  const handleViewDetails = (enrollment: EnrollmentStatus) => {
    setSelectedEnrollment(enrollment);
    setDetailsOpen(true);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const getDeadlineStatus = (daysToDeadline: number) => {
    if (daysToDeadline < 0) return `${Math.abs(daysToDeadline)} days overdue`;
    if (daysToDeadline === 0) return 'Due today';
    return `${daysToDeadline} days remaining`;
  };

  return (
    <Box sx={{ p: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Enrollment Status
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Monitor enrollment progress across all employer accounts and track deadlines
        </Typography>
      </Box>

      {/* Overview Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="primary.main" sx={{ fontWeight: 400 }}>
              {stats.totalEmployers}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Employers
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main" sx={{ fontWeight: 400 }}>
              {formatPercentage(stats.overallEnrollmentRate)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Overall Enrollment Rate
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="info.main" sx={{ fontWeight: 400 }}>
              {stats.activeEnrollments}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Active Enrollments
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="error.main" sx={{ fontWeight: 400 }}>
              {stats.overdueEnrollments}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Overdue Enrollments
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Actions Bar */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search enrollments..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 300 }}
        />
        
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            label="Status"
            startAdornment={<FilterList sx={{ mr: 1 }} />}
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="not_started">Not Started</MenuItem>
            <MenuItem value="overdue">Overdue</MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ flexGrow: 1 }} />
        
        <Button
          variant="outlined"
          startIcon={<Download />}
          sx={{ minWidth: 120 }}
        >
          Export Report
        </Button>
      </Box>

      {/* Enrollments Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Employer</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Progress</TableCell>
                <TableCell>Enrollment Stats</TableCell>
                <TableCell>Deadline</TableCell>
                <TableCell>Premium</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEnrollments.map((enrollment) => (
                <TableRow key={enrollment.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                        <Business />
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {enrollment.employerName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {enrollment.totalEmployees} employees
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {enrollment.contactPerson}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                        <Email sx={{ fontSize: 14, mr: 0.5 }} />
                        {enrollment.contactEmail}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                        <Phone sx={{ fontSize: 14, mr: 0.5 }} />
                        {enrollment.contactPhone}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {formatPercentage(enrollment.completionPercentage)} Complete
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={enrollment.completionPercentage}
                        sx={{ height: 8, borderRadius: 4 }}
                        color={enrollment.completionPercentage >= 80 ? 'success' : enrollment.completionPercentage >= 50 ? 'warning' : 'error'}
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {enrollment.enrolledEmployees} of {enrollment.eligibleEmployees} enrolled
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                        <CheckCircle sx={{ fontSize: 16, mr: 1, color: 'success.main' }} />
                        {enrollment.enrolledEmployees} Enrolled
                      </Typography>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                        <AccessTime sx={{ fontSize: 16, mr: 1, color: 'warning.main' }} />
                        {enrollment.pendingEmployees} Pending
                      </Typography>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                        <Warning sx={{ fontSize: 16, mr: 1, color: 'error.main' }} />
                        {enrollment.declinedEmployees + enrollment.waivedEmployees} Declined/Waived
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {formatDate(enrollment.enrollmentDeadline)}
                    </Typography>
                    <Chip
                      label={getDeadlineStatus(enrollment.daysToDeadline)}
                      color={getPriorityColor(enrollment.daysToDeadline)}
                      size="small"
                      sx={{ mt: 0.5 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {formatCurrency(enrollment.totalPremium)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Avg: {formatCurrency(enrollment.avgPremiumPerEmployee)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={enrollment.status.replace('_', ' ').toUpperCase()}
                      color={getStatusColor(enrollment.status)}
                      size="small"
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" color="primary" onClick={() => handleViewDetails(enrollment)}>
                      <Visibility />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {filteredEnrollments.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No enrollments found matching your search criteria.
        </Alert>
      )}

      {/* Enrollment Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="lg" fullWidth>
        <DialogTitle>
          {selectedEnrollment?.employerName} - Enrollment Details
        </DialogTitle>
        <DialogContent>
          {selectedEnrollment && (
            <Box>
              <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} sx={{ mb: 3 }}>
                <Tab label="Overview" />
                <Tab label="Employee Breakdown" />
                <Tab label="Timeline & Notes" />
              </Tabs>

              {tabValue === 0 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Enrollment Progress</Typography>
                    <Box sx={{ mb: 2 }}>
                      <LinearProgress
                        variant="determinate"
                        value={selectedEnrollment.completionPercentage}
                        sx={{ height: 12, borderRadius: 6, mb: 1 }}
                        color={selectedEnrollment.completionPercentage >= 80 ? 'success' : selectedEnrollment.completionPercentage >= 50 ? 'warning' : 'error'}
                      />
                      <Typography variant="h4" color="primary.main">
                        {formatPercentage(selectedEnrollment.completionPercentage)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Completion Rate
                      </Typography>
                    </Box>
                    
                    <Typography variant="body2" gutterBottom>
                      <strong>Total Employees:</strong> {selectedEnrollment.totalEmployees}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Eligible Employees:</strong> {selectedEnrollment.eligibleEmployees}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Enrolled:</strong> {selectedEnrollment.enrolledEmployees}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Pending:</strong> {selectedEnrollment.pendingEmployees}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Financial Summary</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Total Monthly Premium:</strong> {formatCurrency(selectedEnrollment.totalPremium)}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Average Premium per Employee:</strong> {formatCurrency(selectedEnrollment.avgPremiumPerEmployee)}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Annual Premium Volume:</strong> {formatCurrency(selectedEnrollment.totalPremium * 12)}
                    </Typography>
                    
                    <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>Plan Types</Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedEnrollment.planTypes.map((plan, index) => (
                        <Chip key={index} label={plan} color="primary" variant="outlined" size="small" />
                      ))}
                    </Box>
                  </Grid>
                </Grid>
              )}

              {tabValue === 1 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Employee Status Breakdown</Typography>
                    <List>
                      <ListItem>
                        <ListItemIcon>
                          <CheckCircle color="success" />
                        </ListItemIcon>
                        <ListItemText
                          primary={`${selectedEnrollment.enrolledEmployees} Enrolled`}
                          secondary={`${formatPercentage((selectedEnrollment.enrolledEmployees / selectedEnrollment.eligibleEmployees) * 100)} of eligible`}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <AccessTime color="warning" />
                        </ListItemIcon>
                        <ListItemText
                          primary={`${selectedEnrollment.pendingEmployees} Pending`}
                          secondary="Enrollment in progress"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <Warning color="error" />
                        </ListItemIcon>
                        <ListItemText
                          primary={`${selectedEnrollment.declinedEmployees} Declined`}
                          secondary="Opted out of benefits"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <Warning color="error" />
                        </ListItemIcon>
                        <ListItemText
                          primary={`${selectedEnrollment.waivedEmployees} Waived`}
                          secondary="Coverage through spouse/other"
                        />
                      </ListItem>
                    </List>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Contact Information</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Contact Person:</strong> {selectedEnrollment.contactPerson}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Email:</strong> {selectedEnrollment.contactEmail}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Phone:</strong> {selectedEnrollment.contactPhone}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Last Activity:</strong> {formatDate(selectedEnrollment.lastActivity)}
                    </Typography>
                  </Grid>
                </Grid>
              )}

              {tabValue === 2 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Enrollment Timeline</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Enrollment Period Start:</strong> {formatDate(selectedEnrollment.enrollmentPeriodStart)}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Enrollment Deadline:</strong> {formatDate(selectedEnrollment.enrollmentPeriodEnd)}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Days to Deadline:</strong> <Chip 
                        label={getDeadlineStatus(selectedEnrollment.daysToDeadline)} 
                        color={getPriorityColor(selectedEnrollment.daysToDeadline)} 
                        size="small" 
                      />
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Current Status:</strong> <Chip 
                        label={selectedEnrollment.status.replace('_', ' ')} 
                        color={getStatusColor(selectedEnrollment.status)} 
                        size="small" 
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>Broker Notes</Typography>
                    <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
                      <Typography variant="body2">
                        {selectedEnrollment.brokerNotes || 'No notes available'}
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsOpen(false)}>Close</Button>
          <Button variant="contained" startIcon={<Email />}>
            Contact Employer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BrokerEnrollmentStatusPage;