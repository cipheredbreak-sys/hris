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
  FormControlLabel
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
  Description
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface BenefitPlan {
  id: string;
  name: string;
  type: 'health' | 'dental' | 'vision' | 'life' | 'disability';
  carrier: string;
  monthlyPremium: number;
  deductible?: number;
  coInsurance?: string;
  maxOutOfPocket?: number;
  coverage: string[];
  isActive: boolean;
  enrolledCount: number;
  description: string;
}

const mockPlans: BenefitPlan[] = [
  {
    id: '1',
    name: 'Premier Health Plus',
    type: 'health',
    carrier: 'Blue Cross Blue Shield',
    monthlyPremium: 450,
    deductible: 1500,
    coInsurance: '80/20',
    maxOutOfPocket: 8000,
    coverage: ['Preventive Care', 'Emergency Services', 'Prescription Drugs', 'Mental Health'],
    isActive: true,
    enrolledCount: 25,
    description: 'Comprehensive health coverage with nationwide network'
  },
  {
    id: '2',
    name: 'Essential Health',
    type: 'health',
    carrier: 'Aetna',
    monthlyPremium: 320,
    deductible: 2500,
    coInsurance: '70/30',
    maxOutOfPocket: 10000,
    coverage: ['Preventive Care', 'Emergency Services', 'Basic Prescription'],
    isActive: true,
    enrolledCount: 18,
    description: 'Affordable health plan with essential coverage'
  },
  {
    id: '3',
    name: 'Complete Dental',
    type: 'dental',
    carrier: 'Delta Dental',
    monthlyPremium: 85,
    coverage: ['Preventive', 'Basic Restorative', 'Major Services', 'Orthodontics'],
    isActive: true,
    enrolledCount: 32,
    description: 'Comprehensive dental coverage including orthodontics'
  },
  {
    id: '4',
    name: 'Vision Essentials',
    type: 'vision',
    carrier: 'VSP',
    monthlyPremium: 25,
    coverage: ['Eye Exams', 'Glasses', 'Contact Lenses', 'Laser Surgery Discount'],
    isActive: true,
    enrolledCount: 28,
    description: 'Complete vision care with wide provider network'
  },
  {
    id: '5',
    name: 'Group Life Insurance',
    type: 'life',
    carrier: 'MetLife',
    monthlyPremium: 35,
    coverage: ['Basic Life Coverage', 'Accidental Death', 'Dependent Coverage'],
    isActive: true,
    enrolledCount: 22,
    description: '2x annual salary life insurance coverage'
  }
];

const planIcons = {
  health: <LocalHospital />,
  dental: <Visibility />,
  vision: <Visibility />,
  life: <People />,
  disability: <Description />
};

const planColors = {
  health: '#e3f2fd',
  dental: '#f3e5f5',
  vision: '#e8f5e8',
  life: '#fff3e0',
  disability: '#fce4ec'
};

export const BenefitPlansPage: React.FC = () => {
  const { user } = useAuth();
  const [plans] = useState<BenefitPlan[]>(mockPlans);
  const [selectedPlan, setSelectedPlan] = useState<BenefitPlan | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [addPlanOpen, setAddPlanOpen] = useState(false);

  const getTypeStats = () => {
    const stats = plans.reduce((acc, plan) => {
      if (!acc[plan.type]) {
        acc[plan.type] = { count: 0, enrolled: 0 };
      }
      acc[plan.type].count++;
      acc[plan.type].enrolled += plan.enrolledCount;
      return acc;
    }, {} as Record<string, { count: number; enrolled: number }>);

    return stats;
  };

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

  return (
    <Box sx={{ p: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Benefit Plans
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage and configure benefit plans for your employees
        </Typography>
      </Box>

      {/* Summary Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="primary.main" sx={{ fontWeight: 400 }}>
              {plans.length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Plans
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main" sx={{ fontWeight: 400 }}>
              {plans.filter(p => p.isActive).length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Active Plans
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="info.main" sx={{ fontWeight: 400 }}>
              {plans.reduce((sum, plan) => sum + plan.enrolledCount, 0)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Enrollments
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="warning.main" sx={{ fontWeight: 400 }}>
              {formatCurrency(plans.reduce((sum, plan) => sum + (plan.monthlyPremium * plan.enrolledCount), 0))}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Monthly Premium Volume
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Actions */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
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
        {plans.map((plan) => (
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
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {plan.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {plan.carrier}
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="body2" sx={{ mb: 2, minHeight: 40 }}>
                  {plan.description}
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Monthly Premium: {formatCurrency(plan.monthlyPremium)}
                  </Typography>
                  {plan.deductible && (
                    <Typography variant="body2" color="text.secondary">
                      Deductible: {formatCurrency(plan.deductible)}
                    </Typography>
                  )}
                  {plan.coInsurance && (
                    <Typography variant="body2" color="text.secondary">
                      Co-Insurance: {plan.coInsurance}
                    </Typography>
                  )}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Chip
                    label={plan.type.toUpperCase()}
                    size="small"
                    variant="outlined"
                    sx={{ mr: 1, textTransform: 'capitalize' }}
                  />
                  <Chip
                    icon={plan.isActive ? <CheckCircle /> : <Cancel />}
                    label={plan.isActive ? 'Active' : 'Inactive'}
                    size="small"
                    color={plan.isActive ? 'success' : 'error'}
                    sx={{ mr: 1 }}
                  />
                  <Chip
                    label={`${plan.enrolledCount} enrolled`}
                    size="small"
                    color="info"
                  />
                </Box>

                <List dense sx={{ mb: 2 }}>
                  {plan.coverage.slice(0, 3).map((item, index) => (
                    <ListItem key={index} sx={{ py: 0.25, px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 20 }}>
                        <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={item} 
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  ))}
                  {plan.coverage.length > 3 && (
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 2.5 }}>
                      +{plan.coverage.length - 3} more benefits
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
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedPlan?.name} - Details
        </DialogTitle>
        <DialogContent>
          {selectedPlan && (
            <Box>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Plan Information</Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Carrier:</strong> {selectedPlan.carrier}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Type:</strong> {selectedPlan.type}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Monthly Premium:</strong> {formatCurrency(selectedPlan.monthlyPremium)}
                  </Typography>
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
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Enrollment</Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Enrolled Employees:</strong> {selectedPlan.enrolledCount}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Status:</strong> {selectedPlan.isActive ? 'Active' : 'Inactive'}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Monthly Volume:</strong> {formatCurrency(selectedPlan.monthlyPremium * selectedPlan.enrolledCount)}
                  </Typography>
                </Grid>
              </Grid>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>Coverage Details</Typography>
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
            This feature will be available in a future release. Contact your broker to add new benefit plans.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddPlanOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BenefitPlansPage;