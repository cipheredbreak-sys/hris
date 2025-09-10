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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert
} from '@mui/material';
import {
  Download,
  TrendingUp,
  TrendingDown,
  Assessment,
  PieChart,
  BarChart,
  Timeline,
  Business,
  People,
  AttachMoney,
  CheckCircle,
  DateRange
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface EnrollmentReport {
  id: string;
  reportName: string;
  description: string;
  category: 'summary' | 'detailed' | 'financial' | 'compliance';
  frequency: 'real-time' | 'daily' | 'weekly' | 'monthly' | 'quarterly';
  lastGenerated: string;
  parameters: string[];
  formats: string[];
}

interface ReportMetric {
  id: string;
  label: string;
  value: string | number;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: React.ReactElement;
  color: 'primary' | 'success' | 'warning' | 'error' | 'info';
}

const availableReports: EnrollmentReport[] = [
  {
    id: '1',
    reportName: 'Monthly Enrollment Summary',
    description: 'Comprehensive overview of enrollment activity across all employers',
    category: 'summary',
    frequency: 'monthly',
    lastGenerated: '2024-12-01',
    parameters: ['Date Range', 'Employer Filter', 'Plan Type'],
    formats: ['PDF', 'Excel', 'CSV']
  },
  {
    id: '2',
    reportName: 'Enrollment Participation Rates',
    description: 'Detailed participation rates by employer, plan type, and demographics',
    category: 'detailed',
    frequency: 'weekly',
    lastGenerated: '2024-12-08',
    parameters: ['Employer', 'Plan Category', 'Employee Demographics'],
    formats: ['PDF', 'Excel']
  },
  {
    id: '3',
    reportName: 'Premium Revenue Analysis',
    description: 'Revenue breakdown by employer, plan, and time period with trends',
    category: 'financial',
    frequency: 'monthly',
    lastGenerated: '2024-12-01',
    parameters: ['Date Range', 'Revenue Type', 'Employer Size'],
    formats: ['Excel', 'PDF']
  },
  {
    id: '4',
    reportName: 'Commission Tracking Report',
    description: 'Detailed commission calculations by plan and enrollment period',
    category: 'financial',
    frequency: 'monthly',
    lastGenerated: '2024-12-01',
    parameters: ['Commission Period', 'Plan Type', 'Payout Status'],
    formats: ['Excel', 'PDF']
  },
  {
    id: '5',
    reportName: 'Compliance & Audit Report',
    description: 'ACA compliance status and enrollment audit trail',
    category: 'compliance',
    frequency: 'quarterly',
    lastGenerated: '2024-10-01',
    parameters: ['Compliance Period', 'Employer Size', 'Plan Requirements'],
    formats: ['PDF', 'Excel']
  },
  {
    id: '6',
    reportName: 'Enrollment Trends Dashboard',
    description: 'Real-time enrollment trends and performance metrics',
    category: 'summary',
    frequency: 'real-time',
    lastGenerated: '2024-12-09',
    parameters: ['Time Period', 'Metric Type', 'Comparison Period'],
    formats: ['Dashboard', 'PDF']
  }
];

const keyMetrics: ReportMetric[] = [
  {
    id: '1',
    label: 'Total Enrollments',
    value: '1,247',
    change: 8.5,
    changeType: 'increase',
    icon: <People />,
    color: 'primary'
  },
  {
    id: '2',
    label: 'Monthly Premium Volume',
    value: '$425,600',
    change: 12.3,
    changeType: 'increase',
    icon: <AttachMoney />,
    color: 'success'
  },
  {
    id: '3',
    label: 'Average Participation Rate',
    value: '78.2%',
    change: -2.1,
    changeType: 'decrease',
    icon: <TrendingUp />,
    color: 'warning'
  },
  {
    id: '4',
    label: 'Commission Earned',
    value: '$28,400',
    change: 15.7,
    changeType: 'increase',
    icon: <AttachMoney />,
    color: 'success'
  },
  {
    id: '5',
    label: 'Active Employers',
    value: '24',
    change: 4.2,
    changeType: 'increase',
    icon: <Business />,
    color: 'info'
  },
  {
    id: '6',
    label: 'Completion Rate',
    value: '84.7%',
    change: 3.2,
    changeType: 'increase',
    icon: <CheckCircle />,
    color: 'success'
  }
];

export const BrokerEnrollmentReportsPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [dateRange, setDateRange] = useState('last-30-days');

  const filteredReports = availableReports.filter(report => 
    selectedCategory === 'all' || report.category === selectedCategory
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'summary': return 'primary';
      case 'detailed': return 'info';
      case 'financial': return 'success';
      case 'compliance': return 'warning';
      default: return 'default';
    }
  };

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case 'real-time': return 'success';
      case 'daily': return 'info';
      case 'weekly': return 'primary';
      case 'monthly': return 'secondary';
      case 'quarterly': return 'warning';
      default: return 'default';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getChangeIcon = (changeType: string) => {
    switch (changeType) {
      case 'increase': return <TrendingUp color="success" />;
      case 'decrease': return <TrendingDown color="error" />;
      default: return null;
    }
  };

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case 'increase': return 'success.main';
      case 'decrease': return 'error.main';
      default: return 'text.secondary';
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Enrollment Reports & Analytics
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Generate comprehensive reports and analyze enrollment performance across your portfolio
        </Typography>
      </Box>

      {/* Key Metrics Dashboard */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
          Key Performance Metrics
        </Typography>
        <Grid container spacing={3}>
          {keyMetrics.map((metric) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={metric.id}>
              <Card sx={{ textAlign: 'center', p: 2, height: '100%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                  <Box sx={{ p: 1, borderRadius: 1, backgroundColor: `${metric.color}.light`, color: `${metric.color}.main` }}>
                    {metric.icon}
                  </Box>
                </Box>
                <Typography variant="h4" color={`${metric.color}.main`} sx={{ fontWeight: 600, mb: 0.5 }}>
                  {metric.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {metric.label}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {getChangeIcon(metric.changeType)}
                  <Typography variant="body2" color={getChangeColor(metric.changeType)} sx={{ ml: 0.5 }}>
                    {metric.change > 0 ? '+' : ''}{metric.change}%
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Report Filters */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3 }}>
            Report Parameters
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Report Category</InputLabel>
                <Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  label="Report Category"
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  <MenuItem value="summary">Summary Reports</MenuItem>
                  <MenuItem value="detailed">Detailed Analysis</MenuItem>
                  <MenuItem value="financial">Financial Reports</MenuItem>
                  <MenuItem value="compliance">Compliance Reports</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Time Period</InputLabel>
                <Select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  label="Time Period"
                >
                  <MenuItem value="daily">Daily</MenuItem>
                  <MenuItem value="weekly">Weekly</MenuItem>
                  <MenuItem value="monthly">Monthly</MenuItem>
                  <MenuItem value="quarterly">Quarterly</MenuItem>
                  <MenuItem value="yearly">Yearly</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Date Range</InputLabel>
                <Select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  label="Date Range"
                >
                  <MenuItem value="last-7-days">Last 7 Days</MenuItem>
                  <MenuItem value="last-30-days">Last 30 Days</MenuItem>
                  <MenuItem value="last-90-days">Last 90 Days</MenuItem>
                  <MenuItem value="current-month">Current Month</MenuItem>
                  <MenuItem value="current-quarter">Current Quarter</MenuItem>
                  <MenuItem value="custom">Custom Range</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <Button
                variant="contained"
                startIcon={<Assessment />}
                fullWidth
                sx={{ height: 56 }}
              >
                Generate Dashboard
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Available Reports */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Available Reports
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Download />}
            sx={{ minWidth: 140 }}
          >
            Export All
          </Button>
        </Box>

        <Grid container spacing={3}>
          {filteredReports.map((report) => (
            <Grid item xs={12} md={6} lg={4} key={report.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        {report.reportName}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                        <Chip
                          label={report.category}
                          color={getCategoryColor(report.category)}
                          size="small"
                          sx={{ textTransform: 'capitalize' }}
                        />
                        <Chip
                          label={report.frequency}
                          color={getFrequencyColor(report.frequency)}
                          size="small"
                          variant="outlined"
                          sx={{ textTransform: 'capitalize' }}
                        />
                      </Box>
                    </Box>
                  </Box>

                  <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
                    {report.description}
                  </Typography>

                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Parameters:
                  </Typography>
                  <List dense sx={{ mb: 2 }}>
                    {report.parameters.map((param, index) => (
                      <ListItem key={index} sx={{ py: 0.25, px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 20 }}>
                          <CheckCircle sx={{ fontSize: 16, color: 'primary.main' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary={param} 
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                    ))}
                  </List>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    <strong>Last Generated:</strong> {formatDate(report.lastGenerated)}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    <strong>Available Formats:</strong> {report.formats.join(', ')}
                  </Typography>
                </CardContent>

                <Box sx={{ p: 2, pt: 0 }}>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <Button
                        variant="contained"
                        startIcon={<Assessment />}
                        fullWidth
                        sx={{ mb: 1 }}
                      >
                        Generate Report
                      </Button>
                    </Grid>
                    <Grid item xs={6}>
                      <Button
                        variant="outlined"
                        startIcon={<Download />}
                        fullWidth
                        size="small"
                      >
                        Export
                      </Button>
                    </Grid>
                    <Grid item xs={6}>
                      <Button
                        variant="outlined"
                        startIcon={<DateRange />}
                        fullWidth
                        size="small"
                      >
                        Schedule
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Quick Analytics */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3 }}>
            Quick Analytics
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <PieChart sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                <Typography variant="h6">Plan Distribution</Typography>
                <Typography variant="body2" color="text.secondary">
                  View enrollment distribution across plan types
                </Typography>
                <Button variant="outlined" size="small" sx={{ mt: 1 }}>
                  View Chart
                </Button>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <BarChart sx={{ fontSize: 48, color: 'success.main', mb: 1 }} />
                <Typography variant="h6">Revenue Trends</Typography>
                <Typography variant="body2" color="text.secondary">
                  Analyze premium revenue trends over time
                </Typography>
                <Button variant="outlined" size="small" sx={{ mt: 1 }}>
                  View Chart
                </Button>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Timeline sx={{ fontSize: 48, color: 'info.main', mb: 1 }} />
                <Typography variant="h6">Enrollment Timeline</Typography>
                <Typography variant="body2" color="text.secondary">
                  Track enrollment progress over time
                </Typography>
                <Button variant="outlined" size="small" sx={{ mt: 1 }}>
                  View Timeline
                </Button>
              </Paper>
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          <Alert severity="info">
            <Typography variant="body2">
              <strong>Note:</strong> Advanced analytics and custom reporting features are available in the premium tier. 
              Contact your account manager to upgrade your access level.
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
};

export default BrokerEnrollmentReportsPage;