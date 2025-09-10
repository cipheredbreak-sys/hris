import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Divider,
  Alert,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Switch,
  FormControlLabel,
  InputAdornment
} from '@mui/material';
import {
  ArrowBack,
  ArrowForward,
  CheckCircle,
  Add,
  Delete,
  LocalHospital,
  Visibility,
  AttachMoney,
  Person
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface PlanDetails {
  planName: string;
  planType: string;
  carrierName: string;
  planYear: string;
  description: string;
  isActive: boolean;
}

interface CoverageLevel {
  id: string;
  name: string;
  monthlyPremium: number;
  deductible: number;
  outOfPocketMax: number;
  copayPrimaryCare: number;
  copaySpecialist: number;
}

interface Benefit {
  id: string;
  name: string;
  covered: boolean;
  copay: number;
  notes: string;
}

const steps = ['Plan Details', 'Coverage Levels', 'Benefits', 'Review & Create'];

const planTypes = [
  'Health Insurance',
  'Dental Insurance', 
  'Vision Insurance',
  'Life Insurance',
  'Disability Insurance',
  'HSA/FSA'
];

const carriers = [
  'Aetna',
  'Blue Cross Blue Shield',
  'Cigna',
  'UnitedHealthcare',
  'Humana',
  'Kaiser Permanente'
];

const defaultBenefits: Benefit[] = [
  { id: '1', name: 'Preventive Care', covered: true, copay: 0, notes: 'Annual checkups, screenings' },
  { id: '2', name: 'Primary Care Visits', covered: true, copay: 25, notes: 'Doctor visits' },
  { id: '3', name: 'Specialist Visits', covered: true, copay: 50, notes: 'Specialist consultations' },
  { id: '4', name: 'Emergency Room', covered: true, copay: 500, notes: 'Emergency services' },
  { id: '5', name: 'Prescription Drugs', covered: true, copay: 15, notes: 'Generic medications' },
  { id: '6', name: 'Mental Health', covered: true, copay: 25, notes: 'Therapy, counseling' }
];

export const CreatePlanPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [planDetails, setPlanDetails] = useState<PlanDetails>({
    planName: '',
    planType: '',
    carrierName: '',
    planYear: new Date().getFullYear().toString(),
    description: '',
    isActive: true
  });
  
  const [coverageLevels, setCoverageLevels] = useState<CoverageLevel[]>([
    {
      id: '1',
      name: 'Individual',
      monthlyPremium: 450,
      deductible: 1500,
      outOfPocketMax: 6000,
      copayPrimaryCare: 25,
      copaySpecialist: 50
    },
    {
      id: '2',
      name: 'Employee + Spouse',
      monthlyPremium: 950,
      deductible: 3000,
      outOfPocketMax: 12000,
      copayPrimaryCare: 25,
      copaySpecialist: 50
    },
    {
      id: '3',
      name: 'Family',
      monthlyPremium: 1250,
      deductible: 3000,
      outOfPocketMax: 12000,
      copayPrimaryCare: 25,
      copaySpecialist: 50
    }
  ]);
  
  const [benefits, setBenefits] = useState<Benefit[]>(defaultBenefits);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const handleSubmit = () => {
    console.log('Creating plan:', { planDetails, coverageLevels, benefits });
    setSubmitSuccess(true);
  };

  const addCoverageLevel = () => {
    const newLevel: CoverageLevel = {
      id: Date.now().toString(),
      name: '',
      monthlyPremium: 0,
      deductible: 0,
      outOfPocketMax: 0,
      copayPrimaryCare: 0,
      copaySpecialist: 0
    };
    setCoverageLevels([...coverageLevels, newLevel]);
  };

  const removeCoverageLevel = (id: string) => {
    setCoverageLevels(coverageLevels.filter(level => level.id !== id));
  };

  const updateCoverageLevel = (id: string, field: keyof CoverageLevel, value: any) => {
    setCoverageLevels(coverageLevels.map(level => 
      level.id === id ? { ...level, [field]: value } : level
    ));
  };

  const updateBenefit = (id: string, field: keyof Benefit, value: any) => {
    setBenefits(benefits.map(benefit => 
      benefit.id === id ? { ...benefit, [field]: value } : benefit
    ));
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 0:
        return planDetails.planName && planDetails.planType && planDetails.carrierName;
      case 1:
        return coverageLevels.length > 0 && coverageLevels.every(level => level.name && level.monthlyPremium > 0);
      case 2:
        return true;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const getPlanTypeIcon = (type: string) => {
    switch (type) {
      case 'Health Insurance': return <LocalHospital />;
      case 'Vision Insurance': return <Visibility />;
      case 'Dental Insurance': return <Person />;
      default: return <AttachMoney />;
    }
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label="Plan Name"
                value={planDetails.planName}
                onChange={(e) => setPlanDetails({ ...planDetails, planName: e.target.value })}
                placeholder="e.g., Premier Health Plus"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl required fullWidth>
                <InputLabel>Plan Type</InputLabel>
                <Select
                  value={planDetails.planType}
                  onChange={(e) => setPlanDetails({ ...planDetails, planType: e.target.value })}
                  label="Plan Type"
                >
                  {planTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {getPlanTypeIcon(type)}
                        <Typography sx={{ ml: 1 }}>{type}</Typography>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl required fullWidth>
                <InputLabel>Carrier</InputLabel>
                <Select
                  value={planDetails.carrierName}
                  onChange={(e) => setPlanDetails({ ...planDetails, carrierName: e.target.value })}
                  label="Carrier"
                >
                  {carriers.map((carrier) => (
                    <MenuItem key={carrier} value={carrier}>
                      {carrier}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label="Plan Year"
                value={planDetails.planYear}
                onChange={(e) => setPlanDetails({ ...planDetails, planYear: e.target.value })}
                type="number"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Plan Description"
                value={planDetails.description}
                onChange={(e) => setPlanDetails({ ...planDetails, description: e.target.value })}
                placeholder="Brief description of the plan features and coverage..."
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={planDetails.isActive}
                    onChange={(e) => setPlanDetails({ ...planDetails, isActive: e.target.checked })}
                  />
                }
                label="Plan is Active"
              />
            </Grid>
          </Grid>
        );
        
      case 1:
        return (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6">
                Coverage Levels
              </Typography>
              <Button
                variant="outlined"
                startIcon={<Add />}
                onClick={addCoverageLevel}
              >
                Add Coverage Level
              </Button>
            </Box>
            
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Coverage Name</TableCell>
                    <TableCell>Monthly Premium</TableCell>
                    <TableCell>Deductible</TableCell>
                    <TableCell>Out-of-Pocket Max</TableCell>
                    <TableCell>Primary Care Copay</TableCell>
                    <TableCell>Specialist Copay</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {coverageLevels.map((level) => (
                    <TableRow key={level.id}>
                      <TableCell>
                        <TextField
                          size="small"
                          value={level.name}
                          onChange={(e) => updateCoverageLevel(level.id, 'name', e.target.value)}
                          placeholder="Coverage name"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          type="number"
                          value={level.monthlyPremium}
                          onChange={(e) => updateCoverageLevel(level.id, 'monthlyPremium', Number(e.target.value))}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          type="number"
                          value={level.deductible}
                          onChange={(e) => updateCoverageLevel(level.id, 'deductible', Number(e.target.value))}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          type="number"
                          value={level.outOfPocketMax}
                          onChange={(e) => updateCoverageLevel(level.id, 'outOfPocketMax', Number(e.target.value))}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          type="number"
                          value={level.copayPrimaryCare}
                          onChange={(e) => updateCoverageLevel(level.id, 'copayPrimaryCare', Number(e.target.value))}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          type="number"
                          value={level.copaySpecialist}
                          onChange={(e) => updateCoverageLevel(level.id, 'copaySpecialist', Number(e.target.value))}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton
                          onClick={() => removeCoverageLevel(level.id)}
                          disabled={coverageLevels.length <= 1}
                          color="error"
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
        
      case 2:
        return (
          <Box>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Plan Benefits
            </Typography>
            
            <Grid container spacing={2}>
              {benefits.map((benefit) => (
                <Grid item xs={12} key={benefit.id}>
                  <Paper sx={{ p: 2 }}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={benefit.covered}
                              onChange={(e) => updateBenefit(benefit.id, 'covered', e.target.checked)}
                            />
                          }
                          label={benefit.name}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <TextField
                          size="small"
                          label="Copay"
                          type="number"
                          value={benefit.copay}
                          onChange={(e) => updateBenefit(benefit.id, 'copay', Number(e.target.value))}
                          disabled={!benefit.covered}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={7}>
                        <TextField
                          size="small"
                          label="Notes"
                          value={benefit.notes}
                          onChange={(e) => updateBenefit(benefit.id, 'notes', e.target.value)}
                          fullWidth
                          disabled={!benefit.covered}
                        />
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        );
        
      case 3:
        return (
          <Box>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Review Plan Details
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Plan Information
                  </Typography>
                  <Typography variant="body2"><strong>Name:</strong> {planDetails.planName}</Typography>
                  <Typography variant="body2"><strong>Type:</strong> {planDetails.planType}</Typography>
                  <Typography variant="body2"><strong>Carrier:</strong> {planDetails.carrierName}</Typography>
                  <Typography variant="body2"><strong>Plan Year:</strong> {planDetails.planYear}</Typography>
                  <Typography variant="body2"><strong>Status:</strong> 
                    <Chip 
                      label={planDetails.isActive ? 'Active' : 'Inactive'} 
                      color={planDetails.isActive ? 'success' : 'default'}
                      size="small"
                      sx={{ ml: 1 }}
                    />
                  </Typography>
                  {planDetails.description && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      <strong>Description:</strong> {planDetails.description}
                    </Typography>
                  )}
                </Paper>
                
                <Paper sx={{ p: 3, mt: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Benefits Summary
                  </Typography>
                  {benefits.filter(b => b.covered).map((benefit) => (
                    <Box key={benefit.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">{benefit.name}</Typography>
                      <Typography variant="body2" color="primary">
                        ${benefit.copay} copay
                      </Typography>
                    </Box>
                  ))}
                </Paper>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Coverage Levels
                  </Typography>
                  
                  {coverageLevels.map((level) => (
                    <Box key={level.id} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {level.name}
                      </Typography>
                      <Grid container spacing={1} sx={{ mt: 1 }}>
                        <Grid item xs={6}>
                          <Typography variant="body2">Premium: ${level.monthlyPremium}/month</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2">Deductible: ${level.deductible}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2">Out-of-Pocket Max: ${level.outOfPocketMax}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2">Primary Care: ${level.copayPrimaryCare}</Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  ))}
                </Paper>
              </Grid>
            </Grid>
          </Box>
        );
        
      default:
        return null;
    }
  };

  if (submitSuccess) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
        <Typography variant="h4" sx={{ mb: 2 }}>
          Plan Created Successfully!
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          {planDetails.planName} has been added to your benefit plans catalog.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="contained" onClick={() => navigate('/plans')}>
            View All Plans
          </Button>
          <Button variant="outlined" onClick={() => window.location.reload()}>
            Create Another Plan
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <IconButton onClick={() => navigate('/plans')} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50' }}>
            Create New Benefit Plan
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Set up a new benefit plan for your employees
          </Typography>
        </Box>
      </Box>

      {/* Stepper */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </CardContent>
      </Card>

      {/* Form Content */}
      <Card>
        <CardContent sx={{ p: 4 }}>
          {renderStepContent(activeStep)}
        </CardContent>
        
        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 3, pt: 0 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            startIcon={<ArrowBack />}
          >
            Back
          </Button>
          
          <Button
            variant="contained"
            onClick={handleNext}
            disabled={!isStepValid(activeStep)}
            endIcon={activeStep === steps.length - 1 ? <CheckCircle /> : <ArrowForward />}
          >
            {activeStep === steps.length - 1 ? 'Create Plan' : 'Next'}
          </Button>
        </Box>
      </Card>
    </Box>
  );
};

export default CreatePlanPage;