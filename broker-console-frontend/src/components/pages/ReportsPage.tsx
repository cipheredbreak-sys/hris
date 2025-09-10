import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Chip,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField
} from '@mui/material';
import {
  Assessment,
  TrendingUp,
  PieChart,
  BarChart,
  Download,
  Email,
  Schedule,
  People,
  AttachMoney,
  LocalHospital,
  Visibility,
  DateRange
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  category: 'enrollment' | 'census' | 'utilization' | 'financial';
  icon: React.ReactElement;
  lastGenerated?: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'on-demand';
}

interface MetricCard {
  id: string;
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ReactElement;
  color: string;
}

const reportTemplates: ReportTemplate[] = [
  {
    id: '1',
    name: 'Enrollment Summary',
    description: 'Overview of all employee enrollments by plan type',
    category: 'enrollment',
    icon: <People />,
    lastGenerated: '2024-01-20',
    frequency: 'weekly'
  },
  {
    id: '2',
    name: 'Census Completion Report',
    description: 'Track employee census form completion rates',
    category: 'census',
    icon: <Assessment />,
    lastGenerated: '2024-01-19',
    frequency: 'daily'
  },
  {
    id: '3',
    name: 'Premium Analysis',
    description: 'Monthly premium costs by department and plan',
    category: 'financial',
    icon: <AttachMoney />,
    lastGenerated: '2024-01-15',
    frequency: 'monthly'
  },
  {
    id: '4',
    name: 'Health Plan Utilization',
    description: 'Claims and utilization data for health plans',
    category: 'utilization',
    icon: <LocalHospital />,
    frequency: 'quarterly'
  },
  {
    id: '5',
    name: 'Vision & Dental Trends',
    description: 'Usage patterns for vision and dental benefits',
    category: 'utilization',
    icon: <Visibility />,
    lastGenerated: '2024-01-10',
    frequency: 'monthly'
  },
  {
    id: '6',
    name: 'Comparative Analysis',
    description: 'Compare enrollment across different periods',
    category: 'enrollment',
    icon: <BarChart />,
    frequency: 'on-demand'
  }
];

const metrics: MetricCard[] = [
  {
    id: '1',
    title: 'Total Enrollment Rate',
    value: '87%',
    change: '+5%',
    trend: 'up',
    icon: <TrendingUp />,
    color: '#4caf50'
  },
  {
    id: '2',
    title: 'Monthly Premium Volume',
    value: '$24,580',
    change: '+12%',
    trend: 'up',
    icon: <AttachMoney />,
    color: '#2196f3'
  },
  {
    id: '3',
    title: 'Census Completion',
    value: '92%',
    change: '+8%',
    trend: 'up',
    icon: <Assessment />,
    color: '#ff9800'
  },
  {
    id: '4',
    title: 'Plan Participation',
    value: '78%',
    change: '-2%',
    trend: 'down',
    icon: <PieChart />,
    color: '#9c27b0'
  }
];

export const ReportsPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({ start: '', end: '' });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'enrollment': return '#2196f3';
      case 'census': return '#4caf50';
      case 'financial': return '#ff9800';
      case 'utilization': return '#9c27b0';
      default: return '#757575';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'enrollment': return <People />;
      case 'census': return <Assessment />;
      case 'financial': return <AttachMoney />;
      case 'utilization': return <LocalHospital />;
      default: return <BarChart />;
    }
  };

  const filteredReports = reportTemplates.filter(report => 
    selectedCategory === 'all' || report.category === selectedCategory
  );

  const getFrequencyChip = (frequency: string) => {
    const colors = {
      'daily': 'success',
      'weekly': 'info',
      'monthly': 'warning',
      'quarterly': 'secondary',
      'on-demand': 'default'
    };
    return (
      <Chip
        label={frequency}
        size="small"
        color={colors[frequency as keyof typeof colors] as any}
        sx={{ textTransform: 'capitalize' }}
      />
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Reports & Analytics
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Generate insights and reports for your benefit programs
        </Typography>
      </Box>

      {/* Key Metrics */}
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Key Metrics
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metrics.map((metric) => (
          <Grid item xs={12} sm={6} md={3} key={metric.id}>
            <Card sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box
                  sx={{
                    p: 1,
                    borderRadius: 1,
                    backgroundColor: `${metric.color}20`,
                    color: metric.color,
                    mr: 2
                  }}
                >
                  {metric.icon}
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h4" sx={{ fontWeight: 400, color: metric.color }}>
                    {metric.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {metric.title}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Chip
                  label={metric.change}
                  size="small"
                  color={metric.trend === 'up' ? 'success' : metric.trend === 'down' ? 'error' : 'default'}
                  icon={metric.trend === 'up' ? <TrendingUp /> : undefined}
                />
                <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                  vs last period
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Filters */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Report Filters
        </Typography>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                label="Category"
              >
                <MenuItem value="all">All Categories</MenuItem>
                <MenuItem value="enrollment">Enrollment</MenuItem>
                <MenuItem value="census">Census</MenuItem>
                <MenuItem value="financial">Financial</MenuItem>
                <MenuItem value="utilization">Utilization</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              label="Start Date"
              type="date"
              value={dateRange.start || ''}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              label="End Date"
              type="date"
              value={dateRange.end || ''}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              variant="contained"
              fullWidth
              sx={{ height: 56 }}
            >
              Apply Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Available Reports */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Available Reports ({filteredReports.length})
        </Typography>
        <Button variant="outlined" startIcon={<Schedule />}>
          Schedule Reports
        </Button>
      </Box>

      <Grid container spacing={3}>
        {filteredReports.map((report) => (
          <Grid item xs={12} md={6} key={report.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                  <Box
                    sx={{
                      p: 1,
                      borderRadius: 1,
                      backgroundColor: `${getCategoryColor(report.category)}20`,
                      color: getCategoryColor(report.category),
                      mr: 2
                    }}
                  >
                    {report.icon}
                  </Box>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {report.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {report.description}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                      <Chip
                        label={report.category}
                        size="small"
                        sx={{ 
                          backgroundColor: `${getCategoryColor(report.category)}20`,
                          color: getCategoryColor(report.category),
                          textTransform: 'capitalize'
                        }}
                      />
                      {getFrequencyChip(report.frequency)}
                    </Box>
                  </Box>
                </Box>

                {report.lastGenerated && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Last generated: {new Date(report.lastGenerated).toLocaleDateString()}
                  </Typography>
                )}
              </CardContent>

              <Box sx={{ p: 2, pt: 0 }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<Download />}
                    sx={{ flexGrow: 1 }}
                  >
                    Generate
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Email />}
                  >
                    Email
                  </Button>
                </Box>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredReports.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No reports found matching your selected criteria.
        </Alert>
      )}

      {/* Quick Actions */}
      <Paper sx={{ p: 3, mt: 4 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Quick Actions
        </Typography>
        <List>
          <ListItem>
            <ListItemIcon>
              <DateRange />
            </ListItemIcon>
            <ListItemText
              primary="Custom Report Builder"
              secondary="Create custom reports with specific date ranges and filters"
            />
            <Button variant="outlined" size="small">
              Coming Soon
            </Button>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemIcon>
              <Email />
            </ListItemIcon>
            <ListItemText
              primary="Automated Report Delivery"
              secondary="Set up automatic email delivery for recurring reports"
            />
            <Button variant="outlined" size="small">
              Configure
            </Button>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemIcon>
              <Download />
            </ListItemIcon>
            <ListItemText
              primary="Bulk Export"
              secondary="Export multiple reports at once in various formats"
            />
            <Button variant="outlined" size="small">
              Export All
            </Button>
          </ListItem>
        </List>
      </Paper>
    </Box>
  );
};

export default ReportsPage;