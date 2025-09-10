import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Divider
} from '@mui/material';
import {
  Business,
  Person,
  CheckCircle,
  ContentCopy
} from '@mui/icons-material';
import { 
  CreateCompanyProfileRequest, 
  CompanySize, 
  BenefitType, 
  BENEFIT_OPTIONS, 
  COMPANY_SIZE_OPTIONS,
  CompanyProfile
} from '../../types/employer';

interface EmployerProfileModalProps {
  open: boolean;
  onComplete: (profile: CompanyProfile) => void;
  onClose?: () => void;
  userEmail: string;
}

const steps = ['Company Information', 'Benefits Selection', 'Setup Complete'];

export const EmployerProfileModal: React.FC<EmployerProfileModalProps> = ({
  open,
  onComplete,
  onClose,
  userEmail
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<CreateCompanyProfileRequest>({
    companyName: '',
    contactPersonName: '',
    contactPersonTitle: '',
    phone: '',
    email: userEmail,
    companySize: '1-10',
    selectedBenefits: []
  });
  const [generatedProfile, setGeneratedProfile] = useState<CompanyProfile | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleInputChange = (field: keyof CreateCompanyProfileRequest, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBenefitToggle = (benefit: BenefitType) => {
    setFormData(prev => ({
      ...prev,
      selectedBenefits: prev.selectedBenefits.includes(benefit)
        ? prev.selectedBenefits.filter(b => b !== benefit)
        : [...prev.selectedBenefits, benefit]
    }));
  };

  const generateEmployeeLink = (companyId: string): string => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/employee-signup/${companyId}`;
  };

  const handleNext = () => {
    if (activeStep === 1) {
      // Create the company profile
      const newProfile: CompanyProfile = {
        id: `company_${Date.now()}`,
        ...formData,
        employeeLink: generateEmployeeLink(`company_${Date.now()}`),
        censusDueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      // Save to localStorage for demo purposes
      localStorage.setItem(`companyProfile_${userEmail}`, JSON.stringify(newProfile));
      
      setGeneratedProfile(newProfile);
    }
    setActiveStep(prev => prev + 1);
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleComplete = () => {
    if (generatedProfile) {
      onComplete(generatedProfile);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 0:
        return !!(formData.companyName && formData.contactPersonName && formData.contactPersonTitle && formData.phone);
      case 1:
        return formData.selectedBenefits.length > 0;
      default:
        return true;
    }
  };

  const renderCompanyInformation = () => (
    <Box sx={{ mt: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Business sx={{ mr: 1, color: 'primary.main' }} />
        <Typography variant="h6">Company Information</Typography>
      </Box>
      
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Company Name"
            required
            value={formData.companyName}
            onChange={(e) => handleInputChange('companyName', e.target.value)}
            placeholder="Enter your company name"
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Contact Person Name"
            required
            value={formData.contactPersonName}
            onChange={(e) => handleInputChange('contactPersonName', e.target.value)}
            placeholder="Primary contact name"
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Contact Person Title"
            required
            value={formData.contactPersonTitle}
            onChange={(e) => handleInputChange('contactPersonTitle', e.target.value)}
            placeholder="e.g., HR Manager, Owner"
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Phone Number"
            required
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="(555) 123-4567"
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            disabled
            helperText="Using your login email"
          />
        </Grid>
        
        <Grid item xs={12}>
          <FormControl fullWidth required>
            <InputLabel>Company Size</InputLabel>
            <Select
              value={formData.companySize}
              onChange={(e) => handleInputChange('companySize', e.target.value as CompanySize)}
              label="Company Size"
            >
              {COMPANY_SIZE_OPTIONS.map(option => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );

  const renderBenefitsSelection = () => (
    <Box sx={{ mt: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <CheckCircle sx={{ mr: 1, color: 'primary.main' }} />
        <Typography variant="h6">Benefits Selection</Typography>
      </Box>
      
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Select the types of benefits you want to offer to your employees. You can modify this selection later.
      </Typography>
      
      <FormGroup>
        {BENEFIT_OPTIONS.map((benefit) => (
          <Paper key={benefit.value} sx={{ p: 2, mb: 2, border: '1px solid', borderColor: 'divider' }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.selectedBenefits.includes(benefit.value)}
                  onChange={() => handleBenefitToggle(benefit.value)}
                  color="primary"
                />
              }
              label={
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {benefit.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {benefit.description}
                  </Typography>
                </Box>
              }
              sx={{ alignItems: 'flex-start', m: 0 }}
            />
          </Paper>
        ))}
      </FormGroup>
      
      {formData.selectedBenefits.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          Please select at least one benefit type to continue.
        </Alert>
      )}
    </Box>
  );

  const renderSetupComplete = () => (
    <Box sx={{ mt: 2, textAlign: 'center' }}>
      <CheckCircle sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
      <Typography variant="h5" gutterBottom sx={{ color: 'success.main', fontWeight: 600 }}>
        Company Profile Created Successfully!
      </Typography>
      
      <Typography variant="body1" sx={{ mb: 4 }}>
        Your company profile has been set up. Here's your unique employee enrollment link:
      </Typography>
      
      <Paper sx={{ p: 3, mb: 3, bgcolor: 'grey.50' }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Employee Enrollment Link
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <TextField
            fullWidth
            value={generatedProfile?.employeeLink || ''}
            InputProps={{
              readOnly: true,
              style: { fontSize: '0.875rem' }
            }}
          />
          <Button
            variant="outlined"
            startIcon={<ContentCopy />}
            onClick={() => copyToClipboard(generatedProfile?.employeeLink || '')}
            sx={{ minWidth: 100 }}
          >
            {linkCopied ? 'Copied!' : 'Copy'}
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary">
          Share this link with your employees so they can complete their census information.
        </Typography>
      </Paper>
      
      <Divider sx={{ my: 3 }} />
      
      <Grid container spacing={2} sx={{ textAlign: 'left' }}>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="primary.main" gutterBottom>
            Company Details
          </Typography>
          <Typography variant="body2">
            <strong>Company:</strong> {formData.companyName}<br />
            <strong>Contact:</strong> {formData.contactPersonName}<br />
            <strong>Size:</strong> {COMPANY_SIZE_OPTIONS.find(s => s.value === formData.companySize)?.label}
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="primary.main" gutterBottom>
            Selected Benefits
          </Typography>
          <Typography variant="body2">
            {formData.selectedBenefits.map(benefit => 
              BENEFIT_OPTIONS.find(b => b.value === benefit)?.label
            ).join(', ')}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="subtitle2" color="warning.main" gutterBottom>
            Census Due Date
          </Typography>
          <Typography variant="body2">
            {generatedProfile ? new Date(generatedProfile.censusDueDate).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }) : ''}
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      disableEscapeKeyDown
      PaperProps={{
        sx: { minHeight: '80vh' }
      }}
    >
      <DialogTitle>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Complete Your Company Profile
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Set up your company profile to start managing employee benefits
        </Typography>
      </DialogTitle>
      
      <DialogContent sx={{ pb: 2 }}>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        {activeStep === 0 && renderCompanyInformation()}
        {activeStep === 1 && renderBenefitsSelection()}
        {activeStep === 2 && renderSetupComplete()}
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 0 }}>
        {activeStep < steps.length - 1 && onClose && (
          <Button
            onClick={onClose}
            color="inherit"
          >
            Cancel
          </Button>
        )}
        
        <Button
          onClick={handleBack}
          disabled={activeStep === 0}
        >
          Back
        </Button>
        
        <Box sx={{ flex: '1 1 auto' }} />
        
        {activeStep < steps.length - 1 ? (
          <Button
            variant="contained"
            onClick={handleNext}
            disabled={!isStepValid(activeStep)}
          >
            {activeStep === 1 ? 'Create Profile' : 'Next'}
          </Button>
        ) : (
          <Button
            variant="contained"
            onClick={handleComplete}
            size="large"
          >
            Get Started
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default EmployerProfileModal;