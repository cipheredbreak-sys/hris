import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  TextField,
  Stepper,
  Step,
  StepLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Checkbox,
  FormControlLabel,
  FormGroup,
  IconButton
} from '@mui/material';
import {
  ArrowBack,
  ArrowForward,
  Business,
  Person,
  Email,
  Phone,
  LocationOn,
  CheckCircle,
  Add,
  Delete
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface CompanyInfo {
  companyName: string;
  legalName: string;
  taxId: string;
  industry: string;
  companySize: string;
  foundedYear: string;
  website: string;
  description: string;
}

interface ContactInfo {
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  phone: string;
  alternativeEmail: string;
  alternativePhone: string;
}

interface AddressInfo {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface BenefitSelection {
  health: boolean;
  dental: boolean;
  vision: boolean;
  life: boolean;
  disability: boolean;
  retirement: boolean;
}

const steps = ['Company Information', 'Primary Contact', 'Address', 'Benefits Selection', 'Review & Submit'];

export const AddEmployerPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    companyName: '',
    legalName: '',
    taxId: '',
    industry: '',
    companySize: '',
    foundedYear: '',
    website: '',
    description: ''
  });
  
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    firstName: '',
    lastName: '',
    title: '',
    email: '',
    phone: '',
    alternativeEmail: '',
    alternativePhone: ''
  });
  
  const [addressInfo, setAddressInfo] = useState<AddressInfo>({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  });
  
  const [benefitSelection, setBenefitSelection] = useState<BenefitSelection>({
    health: true,
    dental: true,
    vision: true,
    life: false,
    disability: false,
    retirement: false
  });

  const [submitSuccess, setSubmitSuccess] = useState(false);

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail',
    'Education', 'Consulting', 'Construction', 'Real Estate', 'Other'
  ];

  const companySizes = [
    '1-10 employees', '11-50 employees', '51-200 employees', 
    '201-500 employees', '501-1000 employees', '1000+ employees'
  ];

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
    // Simulate form submission
    console.log('Submitting employer:', { companyInfo, contactInfo, addressInfo, benefitSelection });
    setSubmitSuccess(true);
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 0:
        return companyInfo.companyName && companyInfo.taxId && companyInfo.industry && companyInfo.companySize;
      case 1:
        return contactInfo.firstName && contactInfo.lastName && contactInfo.email && contactInfo.phone;
      case 2:
        return addressInfo.street && addressInfo.city && addressInfo.state && addressInfo.zipCode;
      case 3:
        return true; // Benefits are optional
      case 4:
        return true; // Review step
      default:
        return false;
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
                label="Company Name"
                value={companyInfo.companyName}
                onChange={(e) => setCompanyInfo({ ...companyInfo, companyName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Legal Name (if different)"
                value={companyInfo.legalName}
                onChange={(e) => setCompanyInfo({ ...companyInfo, legalName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label="Tax ID / EIN"
                value={companyInfo.taxId}
                onChange={(e) => setCompanyInfo({ ...companyInfo, taxId: e.target.value })}
                placeholder="XX-XXXXXXX"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl required fullWidth>
                <InputLabel>Industry</InputLabel>
                <Select
                  value={companyInfo.industry}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, industry: e.target.value })}
                  label="Industry"
                >
                  {industries.map((industry) => (
                    <MenuItem key={industry} value={industry}>
                      {industry}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl required fullWidth>
                <InputLabel>Company Size</InputLabel>
                <Select
                  value={companyInfo.companySize}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, companySize: e.target.value })}
                  label="Company Size"
                >
                  {companySizes.map((size) => (
                    <MenuItem key={size} value={size}>
                      {size}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Founded Year"
                type="number"
                value={companyInfo.foundedYear}
                onChange={(e) => setCompanyInfo({ ...companyInfo, foundedYear: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Website"
                value={companyInfo.website}
                onChange={(e) => setCompanyInfo({ ...companyInfo, website: e.target.value })}
                placeholder="https://www.company.com"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Company Description"
                value={companyInfo.description}
                onChange={(e) => setCompanyInfo({ ...companyInfo, description: e.target.value })}
                placeholder="Brief description of the company..."
              />
            </Grid>
          </Grid>
        );
        
      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label="First Name"
                value={contactInfo.firstName}
                onChange={(e) => setContactInfo({ ...contactInfo, firstName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label="Last Name"
                value={contactInfo.lastName}
                onChange={(e) => setContactInfo({ ...contactInfo, lastName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Job Title"
                value={contactInfo.title}
                onChange={(e) => setContactInfo({ ...contactInfo, title: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label="Email Address"
                type="email"
                value={contactInfo.email}
                onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label="Phone Number"
                value={contactInfo.phone}
                onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Alternative Email"
                type="email"
                value={contactInfo.alternativeEmail}
                onChange={(e) => setContactInfo({ ...contactInfo, alternativeEmail: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Alternative Phone"
                value={contactInfo.alternativePhone}
                onChange={(e) => setContactInfo({ ...contactInfo, alternativePhone: e.target.value })}
                placeholder="+1 (555) 123-4567"
              />
            </Grid>
          </Grid>
        );
        
      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Street Address"
                value={addressInfo.street}
                onChange={(e) => setAddressInfo({ ...addressInfo, street: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label="City"
                value={addressInfo.city}
                onChange={(e) => setAddressInfo({ ...addressInfo, city: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                required
                fullWidth
                label="State"
                value={addressInfo.state}
                onChange={(e) => setAddressInfo({ ...addressInfo, state: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                required
                fullWidth
                label="ZIP Code"
                value={addressInfo.zipCode}
                onChange={(e) => setAddressInfo({ ...addressInfo, zipCode: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Country</InputLabel>
                <Select
                  value={addressInfo.country}
                  onChange={(e) => setAddressInfo({ ...addressInfo, country: e.target.value })}
                  label="Country"
                >
                  <MenuItem value="United States">United States</MenuItem>
                  <MenuItem value="Canada">Canada</MenuItem>
                  <MenuItem value="Mexico">Mexico</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        );
        
      case 3:
        return (
          <Box>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Select Benefits to Offer
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Core Benefits
                  </Typography>
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={benefitSelection.health}
                          onChange={(e) => setBenefitSelection({ ...benefitSelection, health: e.target.checked })}
                        />
                      }
                      label="Health Insurance"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={benefitSelection.dental}
                          onChange={(e) => setBenefitSelection({ ...benefitSelection, dental: e.target.checked })}
                        />
                      }
                      label="Dental Insurance"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={benefitSelection.vision}
                          onChange={(e) => setBenefitSelection({ ...benefitSelection, vision: e.target.checked })}
                        />
                      }
                      label="Vision Insurance"
                    />
                  </FormGroup>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Additional Benefits
                  </Typography>
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={benefitSelection.life}
                          onChange={(e) => setBenefitSelection({ ...benefitSelection, life: e.target.checked })}
                        />
                      }
                      label="Life Insurance"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={benefitSelection.disability}
                          onChange={(e) => setBenefitSelection({ ...benefitSelection, disability: e.target.checked })}
                        />
                      }
                      label="Disability Insurance"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={benefitSelection.retirement}
                          onChange={(e) => setBenefitSelection({ ...benefitSelection, retirement: e.target.checked })}
                        />
                      }
                      label="401(k) Retirement Plan"
                    />
                  </FormGroup>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        );
        
      case 4:
        return (
          <Box>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Review Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2, mb: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    Company Information
                  </Typography>
                  <Typography variant="body2"><strong>Name:</strong> {companyInfo.companyName}</Typography>
                  <Typography variant="body2"><strong>Tax ID:</strong> {companyInfo.taxId}</Typography>
                  <Typography variant="body2"><strong>Industry:</strong> {companyInfo.industry}</Typography>
                  <Typography variant="body2"><strong>Size:</strong> {companyInfo.companySize}</Typography>
                </Paper>
                
                <Paper sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    Primary Contact
                  </Typography>
                  <Typography variant="body2"><strong>Name:</strong> {contactInfo.firstName} {contactInfo.lastName}</Typography>
                  <Typography variant="body2"><strong>Title:</strong> {contactInfo.title}</Typography>
                  <Typography variant="body2"><strong>Email:</strong> {contactInfo.email}</Typography>
                  <Typography variant="body2"><strong>Phone:</strong> {contactInfo.phone}</Typography>
                </Paper>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2, mb: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    Address
                  </Typography>
                  <Typography variant="body2">
                    {addressInfo.street}<br />
                    {addressInfo.city}, {addressInfo.state} {addressInfo.zipCode}<br />
                    {addressInfo.country}
                  </Typography>
                </Paper>
                
                <Paper sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    Selected Benefits
                  </Typography>
                  {Object.entries(benefitSelection)
                    .filter(([_, selected]) => selected)
                    .map(([benefit]) => (
                      <Typography key={benefit} variant="body2">
                        • {benefit.charAt(0).toUpperCase() + benefit.slice(1)} Insurance
                      </Typography>
                    ))
                  }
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
          Employer Added Successfully!
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          {companyInfo.companyName} has been added to your employer network.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="contained" onClick={() => navigate('/employers/list')}>
            View Employer List
          </Button>
          <Button variant="outlined" onClick={() => window.location.reload()}>
            Add Another Employer
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <IconButton onClick={() => navigate('/employers/list')} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50' }}>
            Add New Employer
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Complete the form below to add a new employer to your network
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
            {activeStep === steps.length - 1 ? 'Submit' : 'Next'}
          </Button>
        </Box>
      </Card>
    </Box>
  );
};

export default AddEmployerPage;