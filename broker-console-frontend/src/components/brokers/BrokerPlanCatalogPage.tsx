import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Switch,
  FormControlLabel,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tabs,
  Tab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import {
  Add,
  LocalHospital,
  Visibility,
  Edit,
  CheckCircle,
  Cancel,
  AttachMoney,
  People,
  Description,
  Search,
  FilterList,
  Assignment,
  Security,
  TrendingUp,
  Business
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface BenefitPlan {
  id: string;
  name: string;
  type: 'health' | 'dental' | 'vision' | 'life' | 'disability' | 'supplemental';
  category: 'medical' | 'ancillary' | 'voluntary';
  carrier: string;
  monthlyPremium: number;
  employerContribution: number;
  deductible?: number;
  coInsurance?: string;
  maxOutOfPocket?: number;
  coverage: string[];
  isActive: boolean;
  isAvailableToEmployers: boolean;
  enrolledEmployers: number;
  totalEnrolledEmployees: number;
  description: string;
  features: string[];
  commissionRate: number;
  effectiveDate: string;
  renewalDate: string;
  brokerNotes: string;
}

const mockPlans: BenefitPlan[] = [
  {
    id: '1',
    name: 'Premier Health Plus',
    type: 'health',
    category: 'medical',
    carrier: 'Blue Cross Blue Shield',
    monthlyPremium: 450,
    employerContribution: 350,
    deductible: 1500,
    coInsurance: '80/20',
    maxOutOfPocket: 8000,
    coverage: ['Preventive Care', 'Emergency Services', 'Prescription Drugs', 'Mental Health', 'Maternity Care'],
    isActive: true,
    isAvailableToEmployers: true,
    enrolledEmployers: 8,
    totalEnrolledEmployees: 125,
    description: 'Comprehensive health coverage with nationwide network and low out-of-pocket costs',
    features: ['National Network', 'Telemedicine', '24/7 Nurse Line', 'Wellness Programs'],
    commissionRate: 0.06,
    effectiveDate: '2024-01-01',
    renewalDate: '2024-12-31',
    brokerNotes: 'Popular choice for mid-size employers. Good value proposition.'
  },
  {
    id: '2',
    name: 'Essential Health',
    type: 'health',
    category: 'medical',
    carrier: 'Aetna',
    monthlyPremium: 320,
    employerContribution: 250,
    deductible: 2500,
    coInsurance: '70/30',
    maxOutOfPocket: 10000,
    coverage: ['Preventive Care', 'Emergency Services', 'Basic Prescription'],
    isActive: true,
    isAvailableToEmployers: true,
    enrolledEmployers: 12,
    totalEnrolledEmployees: 180,
    description: 'Affordable health plan with essential coverage for cost-conscious employers',
    features: ['Regional Network', 'Online Portal', 'Generic Drug Coverage'],
    commissionRate: 0.05,
    effectiveDate: '2024-01-01',
    renewalDate: '2024-12-31',
    brokerNotes: 'Good option for small employers with budget constraints.'
  },
  {
    id: '3',
    name: 'Complete Dental Care',
    type: 'dental',
    category: 'ancillary',
    carrier: 'Delta Dental',
    monthlyPremium: 85,
    employerContribution: 65,
    coverage: ['Preventive', 'Basic Restorative', 'Major Services', 'Orthodontics'],
    isActive: true,
    isAvailableToEmployers: true,
    enrolledEmployers: 15,
    totalEnrolledEmployees: 220,
    description: 'Comprehensive dental coverage including orthodontics with extensive provider network',
    features: ['Large Provider Network', 'Orthodontic Coverage', 'No Waiting Period for Preventive'],
    commissionRate: 0.08,
    effectiveDate: '2024-01-01',
    renewalDate: '2024-12-31',
    brokerNotes: 'Excellent orthodontic benefits. High employee satisfaction.'
  },
  {
    id: '4',
    name: 'Vision Essentials',
    type: 'vision',
    category: 'ancillary',
    carrier: 'VSP',
    monthlyPremium: 25,
    employerContribution: 20,
    coverage: ['Eye Exams', 'Glasses', 'Contact Lenses', 'Laser Surgery Discount'],
    isActive: true,
    isAvailableToEmployers: true,
    enrolledEmployers: 18,
    totalEnrolledEmployees: 280,
    description: 'Complete vision care with wide provider network and frame allowances',
    features: ['National Network', 'Designer Frame Discounts', 'Online Ordering'],
    commissionRate: 0.10,
    effectiveDate: '2024-01-01',
    renewalDate: '2024-12-31',
    brokerNotes: 'Easy to sell. High participation rates.'
  },
  {
    id: '5',
    name: 'Group Life & AD&D',
    type: 'life',
    category: 'ancillary',
    carrier: 'MetLife',
    monthlyPremium: 35,
    employerContribution: 35,
    coverage: ['Basic Life Coverage', 'Accidental Death', 'Dependent Coverage', 'Conversion Options'],
    isActive: true,
    isAvailableToEmployers: true,
    enrolledEmployers: 10,
    totalEnrolledEmployees: 145,
    description: '2x annual salary life insurance coverage with AD&D benefits',
    features: ['Portable Coverage', 'No Medical Exam', 'Accelerated Benefits'],
    commissionRate: 0.12,
    effectiveDate: '2024-01-01',
    renewalDate: '2024-12-31',
    brokerNotes: 'Competitive rates. Good conversion features.'
  },
  {
    id: '6',
    name: 'Voluntary Critical Illness',
    type: 'supplemental',
    category: 'voluntary',
    carrier: 'Aflac',
    monthlyPremium: 45,
    employerContribution: 0,
    coverage: ['Cancer', 'Heart Attack', 'Stroke', 'Major Organ Transplant'],
    isActive: true,
    isAvailableToEmployers: true,
    enrolledEmployers: 6,
    totalEnrolledEmployees: 78,
    description: 'Employee-paid critical illness coverage with lump-sum benefits',
    features: ['Cash Benefits', 'Guaranteed Issue', 'Wellness Benefits'],
    commissionRate: 0.15,
    effectiveDate: '2024-01-01',
    renewalDate: '2024-12-31',
    brokerNotes: 'High commission. Good upsell opportunity.'
  }
];

const planIcons = {
  health: <LocalHospital />,
  dental: <LocalHospital />,
  vision: <Visibility />,
  life: <People />,
  disability: <Security />,
  supplemental: <Assignment />
};

const planColors = {
  health: '#e3f2fd',
  dental: '#f3e5f5',
  vision: '#e8f5e8',
  life: '#fff3e0',
  disability: '#fce4ec',
  supplemental: '#f1f8e9'
};

const categoryColors = {
  medical: 'primary',
  ancillary: 'secondary',
  voluntary: 'success'
} as const;

export const BrokerPlanCatalogPage: React.FC = () => {
  const { user } = useAuth();
  const [plans] = useState<BenefitPlan[]>(mockPlans);
  const [selectedPlan, setSelectedPlan] = useState<BenefitPlan | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [addPlanOpen, setAddPlanOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterCarrier, setFilterCarrier] = useState('all');
  const [tabValue, setTabValue] = useState(0);

  const getTypeStats = () => {
    const stats = plans.reduce((acc, plan) => {
      if (!acc[plan.category]) {
        acc[plan.category] = { count: 0, enrolled: 0, premium: 0 };
      }
      acc[plan.category].count++;
      acc[plan.category].enrolled += plan.totalEnrolledEmployees;
      acc[plan.category].premium += plan.monthlyPremium * plan.totalEnrolledEmployees;
      return acc;
    }, {} as Record<string, { count: number; enrolled: number; premium: number }>);

    return stats;
  };

  const filteredPlans = plans.filter(plan => {
    const matchesSearch = 
      plan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plan.carrier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plan.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || plan.category === filterCategory;
    const matchesCarrier = filterCarrier === 'all' || plan.carrier === filterCarrier;
    
    return matchesSearch && matchesCategory && matchesCarrier;
  });

  const stats = getTypeStats();

  const handleViewDetails = (plan: BenefitPlan) => {
    setSelectedPlan(plan);
    setDetailsOpen(true);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatPercentage = (rate: number) => {
    return `${(rate * 100).toFixed(1)}%`;
  };

  const getCarrierOptions = () => {
    return Array.from(new Set(plans.map(p => p.carrier))).sort();
  };

  const getTotalStats = () => {
    const totalPlans = plans.length;
    const activePlans = plans.filter(p => p.isActive).length;
    const totalEmployees = plans.reduce((sum, p) => sum + p.totalEnrolledEmployees, 0);
    const totalPremium = plans.reduce((sum, p) => sum + (p.monthlyPremium * p.totalEnrolledEmployees), 0);
    const totalCommission = plans.reduce((sum, p) => sum + (p.monthlyPremium * p.totalEnrolledEmployees * p.commissionRate), 0);

    return { totalPlans, activePlans, totalEmployees, totalPremium, totalCommission };
  };

  const totalStats = getTotalStats();

  return (
    <Box sx={{ p: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Plan Catalog
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your benefit plan portfolio and track performance across all employers
        </Typography>
      </Box>

      {/* Summary Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="primary.main" sx={{ fontWeight: 400 }}>
              {totalStats.totalPlans}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Plans
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main" sx={{ fontWeight: 400 }}>
              {totalStats.activePlans}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Active Plans
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="info.main" sx={{ fontWeight: 400 }}>
              {totalStats.totalEmployees.toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Enrollments
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main" sx={{ fontWeight: 400 }}>
              {formatCurrency(totalStats.totalCommission)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Monthly Commission
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search plans..."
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
          <InputLabel>Category</InputLabel>
          <Select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            label="Category"
          >
            <MenuItem value="all">All Categories</MenuItem>
            <MenuItem value="medical">Medical</MenuItem>
            <MenuItem value="ancillary">Ancillary</MenuItem>
            <MenuItem value="voluntary">Voluntary</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Carrier</InputLabel>
          <Select
            value={filterCarrier}
            onChange={(e) => setFilterCarrier(e.target.value)}
            label="Carrier"
          >
            <MenuItem value="all">All Carriers</MenuItem>
            {getCarrierOptions().map(carrier => (
              <MenuItem key={carrier} value={carrier}>
                {carrier}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{ flexGrow: 1 }} />
        
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setAddPlanOpen(true)}
          sx={{ minWidth: 140 }}
        >
          Add Plan
        </Button>
      </Box>

      {/* Plans Grid */}
      <Grid container spacing={3}>
        {filteredPlans.map((plan) => (
          <Grid item xs={12} md={6} lg={4} key={plan.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      p: 1,
                      borderRadius: 1,
                      backgroundColor: planColors[plan.type],
                      mr: 2
                    }}
                  >
                    {planIcons[plan.type]}
                  </Box>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {plan.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {plan.carrier}
                    </Typography>
                  </Box>
                  <Chip
                    label={plan.category}
                    color={categoryColors[plan.category]}
                    size="small"
                    sx={{ textTransform: 'capitalize' }}
                  />
                </Box>

                <Typography variant="body2" sx={{ mb: 2, minHeight: 40 }}>
                  {plan.description}
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Employee Premium: {formatCurrency(plan.monthlyPremium)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Employer Contribution: {formatCurrency(plan.employerContribution)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Commission: {formatPercentage(plan.commissionRate)}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                  <Chip
                    label={plan.type.toUpperCase()}
                    size="small"
                    variant="outlined"
                    sx={{ textTransform: 'capitalize' }}
                  />
                  <Chip
                    icon={plan.isActive ? <CheckCircle /> : <Cancel />}
                    label={plan.isActive ? 'Active' : 'Inactive'}
                    size="small"
                    color={plan.isActive ? 'success' : 'error'}
                  />
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                    <Business sx={{ fontSize: 16, mr: 1 }} />
                    {plan.enrolledEmployers} employer{plan.enrolledEmployers !== 1 ? 's' : ''}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                    <People sx={{ fontSize: 16, mr: 1 }} />
                    {plan.totalEnrolledEmployees} employee{plan.totalEnrolledEmployees !== 1 ? 's' : ''}
                  </Typography>
                </Box>

                <List dense sx={{ mb: 2 }}>
                  {plan.features.slice(0, 3).map((feature, index) => (
                    <ListItem key={index} sx={{ py: 0.25, px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 20 }}>
                        <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={feature} 
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  ))}
                  {plan.features.length > 3 && (
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 2.5 }}>
                      +{plan.features.length - 3} more features
                    </Typography>
                  )}
                </List>
              </CardContent>

              <Box sx={{ p: 2, pt: 0 }}>
                <Button
                  variant="outlined"
                  onClick={() => handleViewDetails(plan)}
                  fullWidth
                  startIcon={<Visibility />}
                >
                  View Details
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Plan Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="lg" fullWidth>
        <DialogTitle>
          {selectedPlan?.name} - Plan Details
        </DialogTitle>
        <DialogContent>
          {selectedPlan && (
            <Box>
              <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} sx={{ mb: 3 }}>
                <Tab label="Plan Information" />
                <Tab label="Financial Details" />
                <Tab label="Performance & Notes" />
              </Tabs>

              {tabValue === 0 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Basic Information</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Plan Name:</strong> {selectedPlan.name}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Carrier:</strong> {selectedPlan.carrier}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Type:</strong> {selectedPlan.type}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Category:</strong> {selectedPlan.category}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Status:</strong> {selectedPlan.isActive ? 'Active' : 'Inactive'}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Available to Employers:</strong> {selectedPlan.isAvailableToEmployers ? 'Yes' : 'No'}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Coverage Details</Typography>
                    {selectedPlan.deductible && (
                      <Typography variant="body2" gutterBottom>
                        <strong>Deductible:</strong> {formatCurrency(selectedPlan.deductible)}
                      </Typography>
                    )}
                    {selectedPlan.coInsurance && (
                      <Typography variant="body2" gutterBottom>
                        <strong>Co-Insurance:</strong> {selectedPlan.coInsurance}
                      </Typography>
                    )}
                    {selectedPlan.maxOutOfPocket && (
                      <Typography variant="body2" gutterBottom>
                        <strong>Max Out-of-Pocket:</strong> {formatCurrency(selectedPlan.maxOutOfPocket)}
                      </Typography>
                    )}
                    <Typography variant="body2" gutterBottom>
                      <strong>Effective Date:</strong> {selectedPlan.effectiveDate}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Renewal Date:</strong> {selectedPlan.renewalDate}
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>Coverage Benefits</Typography>
                    <List>
                      {selectedPlan.coverage.map((item, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <CheckCircle color="success" />
                          </ListItemIcon>
                          <ListItemText primary={item} />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>

                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>Plan Features</Typography>
                    <List>
                      {selectedPlan.features.map((feature, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <CheckCircle color="primary" />
                          </ListItemIcon>
                          <ListItemText primary={feature} />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                </Grid>
              )}

              {tabValue === 1 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Premium Structure</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Employee Monthly Premium:</strong> {formatCurrency(selectedPlan.monthlyPremium)}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Employer Contribution:</strong> {formatCurrency(selectedPlan.employerContribution)}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Employee Net Cost:</strong> {formatCurrency(selectedPlan.monthlyPremium - selectedPlan.employerContribution)}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Commission Rate:</strong> {formatPercentage(selectedPlan.commissionRate)}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Revenue Analysis</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Monthly Premium Volume:</strong> {formatCurrency(selectedPlan.monthlyPremium * selectedPlan.totalEnrolledEmployees)}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Monthly Commission:</strong> {formatCurrency(selectedPlan.monthlyPremium * selectedPlan.totalEnrolledEmployees * selectedPlan.commissionRate)}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Annual Commission:</strong> {formatCurrency(selectedPlan.monthlyPremium * selectedPlan.totalEnrolledEmployees * selectedPlan.commissionRate * 12)}
                    </Typography>
                  </Grid>
                </Grid>
              )}

              {tabValue === 2 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Performance Metrics</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Enrolled Employers:</strong> {selectedPlan.enrolledEmployers}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Total Enrolled Employees:</strong> {selectedPlan.totalEnrolledEmployees}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Avg. Employees per Employer:</strong> {selectedPlan.enrolledEmployers > 0 ? Math.round(selectedPlan.totalEnrolledEmployees / selectedPlan.enrolledEmployers) : 0}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>Broker Notes</Typography>
                    <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
                      <Typography variant="body2">
                        {selectedPlan.brokerNotes || 'No notes available'}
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
          <Button variant="contained" startIcon={<Edit />}>
            Edit Plan
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Plan Dialog */}
      <Dialog open={addPlanOpen} onClose={() => setAddPlanOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Benefit Plan</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            This feature will be available in a future release. Contact your plan administrator to add new benefit plans to the catalog.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddPlanOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BrokerPlanCatalogPage;