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
  LinearProgress,
  Alert,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import {
  Timeline,
  Download,
  Email,
  CheckCircle,
  Cancel,
  Schedule,
  TrendingUp
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface EnrollmentRecord {
  id: string;
  employeeName: string;
  email: string;
  enrollmentDate: string;
  plans: {
    type: string;
    planName: string;
    status: 'enrolled' | 'declined' | 'pending';
    premium: number;
  }[];
  totalPremium: number;
  status: 'complete' | 'partial' | 'pending';
}

interface EnrollmentPeriod {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'active' | 'completed';
  totalEligible: number;
  enrolled: number;
  pending: number;
}

const mockEnrollments: EnrollmentRecord[] = [
  {
    id: '1',
    employeeName: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    enrollmentDate: '2024-01-15',
    plans: [
      { type: 'Health', planName: 'Premier Health Plus', status: 'enrolled', premium: 450 },
      { type: 'Dental', planName: 'Complete Dental', status: 'enrolled', premium: 85 },
      { type: 'Vision', planName: 'Vision Essentials', status: 'enrolled', premium: 25 }
    ],
    totalPremium: 560,
    status: 'complete'
  },
  {
    id: '2',
    employeeName: 'Mike Chen',
    email: 'mike.chen@company.com',
    enrollmentDate: '2024-01-18',
    plans: [
      { type: 'Health', planName: 'Essential Health', status: 'enrolled', premium: 320 },
      { type: 'Dental', planName: 'Complete Dental', status: 'declined', premium: 0 },
      { type: 'Vision', planName: 'Vision Essentials', status: 'pending', premium: 25 }
    ],
    totalPremium: 345,
    status: 'partial'
  },
  {
    id: '3',
    employeeName: 'Lisa Wang',
    email: 'lisa.wang@company.com',
    enrollmentDate: '',
    plans: [
      { type: 'Health', planName: 'Premier Health Plus', status: 'pending', premium: 450 },
      { type: 'Dental', planName: 'Complete Dental', status: 'pending', premium: 85 },
      { type: 'Vision', planName: 'Vision Essentials', status: 'pending', premium: 25 }
    ],
    totalPremium: 0,
    status: 'pending'
  }
];

const mockEnrollmentPeriods: EnrollmentPeriod[] = [
  {
    id: '1',
    name: 'Annual Open Enrollment 2024',
    startDate: '2024-01-01',
    endDate: '2024-01-31',
    status: 'completed',
    totalEligible: 45,
    enrolled: 38,
    pending: 0
  },
  {
    id: '2',
    name: 'New Hire Enrollment - Q2',
    startDate: '2024-04-01',
    endDate: '2024-06-30',
    status: 'active',
    totalEligible: 8,
    enrolled: 5,
    pending: 3
  },
  {
    id: '3',
    name: 'Mid-Year Changes',
    startDate: '2024-07-01',
    endDate: '2024-07-15',
    status: 'upcoming',
    totalEligible: 12,
    enrolled: 0,
    pending: 0
  }
];

export const EnrollmentsPage: React.FC = () => {
  const { user } = useAuth();
  const [enrollments] = useState<EnrollmentRecord[]>(mockEnrollments);
  const [periods] = useState<EnrollmentPeriod[]>(mockEnrollmentPeriods);
  const [tabValue, setTabValue] = useState(0);
  const [selectedEnrollment, setSelectedEnrollment] = useState<EnrollmentRecord | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'enrolled':
      case 'complete':
      case 'completed':
        return 'success';
      case 'partial':
      case 'pending':
        return 'warning';
      case 'declined':
        return 'error';
      case 'active':
        return 'info';
      default:
        return 'default';
    }
  };

  const getOverallStats = () => {
    const total = enrollments.length;
    const complete = enrollments.filter(e => e.status === 'complete').length;
    const partial = enrollments.filter(e => e.status === 'partial').length;
    const pending = enrollments.filter(e => e.status === 'pending').length;
    const totalPremium = enrollments.reduce((sum, e) => sum + e.totalPremium, 0);

    return { total, complete, partial, pending, totalPremium };
  };

  const stats = getOverallStats();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const handleViewDetails = (enrollment: EnrollmentRecord) => {
    setSelectedEnrollment(enrollment);
    setDetailsOpen(true);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Enrollment Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track and manage employee benefit enrollments and enrollment periods
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="primary.main" sx={{ fontWeight: 400 }}>
              {stats.total}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Employees
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main" sx={{ fontWeight: 400 }}>
              {stats.complete}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Complete Enrollments
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="warning.main" sx={{ fontWeight: 400 }}>
              {stats.pending}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Pending Action
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="info.main" sx={{ fontWeight: 400 }}>
              {formatCurrency(stats.totalPremium)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Monthly Premiums
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Employee Enrollments" />
          <Tab label="Enrollment Periods" />
        </Tabs>
      </Card>

      {/* Employee Enrollments Tab */}
      {tabValue === 0 && (
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <Button variant="outlined" startIcon={<Download />}>
              Export Report
            </Button>
          </Box>

          <Card>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Employee</TableCell>
                    <TableCell>Enrollment Date</TableCell>
                    <TableCell>Plans Enrolled</TableCell>
                    <TableCell>Monthly Premium</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {enrollments.map((enrollment) => (
                    <TableRow key={enrollment.id} hover>
                      <TableCell>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {enrollment.employeeName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {enrollment.email}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {enrollment.enrollmentDate 
                          ? new Date(enrollment.enrollmentDate).toLocaleDateString()
                          : 'Not enrolled'
                        }
                      </TableCell>
                      <TableCell>
                        <Box>
                          {enrollment.plans.map((plan, index) => (
                            <Chip
                              key={index}
                              label={`${plan.type}: ${plan.status}`}
                              size="small"
                              color={getStatusColor(plan.status)}
                              sx={{ mr: 0.5, mb: 0.5, textTransform: 'capitalize' }}
                            />
                          ))}
                        </Box>
                      </TableCell>
                      <TableCell>{formatCurrency(enrollment.totalPremium)}</TableCell>
                      <TableCell>
                        <Chip
                          label={enrollment.status.toUpperCase()}
                          color={getStatusColor(enrollment.status)}
                          size="small"
                          sx={{ textTransform: 'capitalize' }}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Button
                          size="small"
                          onClick={() => handleViewDetails(enrollment)}
                        >
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Box>
      )}

      {/* Enrollment Periods Tab */}
      {tabValue === 1 && (
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Alert severity="info">
              Manage enrollment periods to control when employees can make benefit changes.
            </Alert>
          </Box>

          <Grid container spacing={3}>
            {periods.map((period) => (
              <Grid item xs={12} md={4} key={period.id}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Timeline sx={{ mr: 1 }} />
                      <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        {period.name}
                      </Typography>
                      <Chip
                        label={period.status}
                        color={getStatusColor(period.status)}
                        size="small"
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </Box>

                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {new Date(period.startDate).toLocaleDateString()} - {new Date(period.endDate).toLocaleDateString()}
                    </Typography>

                    <Box sx={{ mt: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">Enrollment Progress</Typography>
                        <Typography variant="body2">
                          {period.enrolled}/{period.totalEligible}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={(period.enrolled / period.totalEligible) * 100}
                        sx={{ height: 8, borderRadius: 1 }}
                      />
                    </Box>

                    <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                      <Chip
                        icon={<CheckCircle />}
                        label={`${period.enrolled} Enrolled`}
                        size="small"
                        color="success"
                        variant="outlined"
                      />
                      <Chip
                        icon={<Schedule />}
                        label={`${period.pending} Pending`}
                        size="small"
                        color="warning"
                        variant="outlined"
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {/* Enrollment Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          Enrollment Details - {selectedEnrollment?.employeeName}
        </DialogTitle>
        <DialogContent>
          {selectedEnrollment && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Employee Information
              </Typography>
              <Typography variant="body2" gutterBottom>
                <strong>Name:</strong> {selectedEnrollment.employeeName}
              </Typography>
              <Typography variant="body2" gutterBottom>
                <strong>Email:</strong> {selectedEnrollment.email}
              </Typography>
              <Typography variant="body2" gutterBottom>
                <strong>Enrollment Date:</strong> {selectedEnrollment.enrollmentDate 
                  ? new Date(selectedEnrollment.enrollmentDate).toLocaleDateString()
                  : 'Not enrolled'}
              </Typography>
              <Typography variant="body2" gutterBottom>
                <strong>Total Monthly Premium:</strong> {formatCurrency(selectedEnrollment.totalPremium)}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Typography variant="h6" gutterBottom>
                Plan Selections
              </Typography>
              <List>
                {selectedEnrollment.plans.map((plan, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="subtitle2">
                            {plan.type} - {plan.planName}
                          </Typography>
                          <Chip
                            label={plan.status}
                            size="small"
                            color={getStatusColor(plan.status)}
                            sx={{ textTransform: 'capitalize' }}
                          />
                        </Box>
                      }
                      secondary={`Monthly Premium: ${formatCurrency(plan.premium)}`}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsOpen(false)}>Close</Button>
          <Button variant="contained" startIcon={<Email />}>
            Send Reminder
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EnrollmentsPage;