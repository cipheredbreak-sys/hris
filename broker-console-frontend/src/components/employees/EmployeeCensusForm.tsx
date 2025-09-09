import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Grid,
  Button,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Divider,
  IconButton,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import {
  Person,
  Group,
  ContactPhone,
  Save,
  Check,
  Add,
  Delete,
  ArrowBack,
  ArrowForward
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  ssn: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

interface Dependent {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  relationship: string;
  ssn: string;
}

interface EmergencyContact {
  id: string;
  firstName: string;
  lastName: string;
  relationship: string;
  phone: string;
  email: string;
  isPrimary: boolean;
}

interface CensusFormData {
  personalInfo: PersonalInfo;
  dependents: Dependent[];
  emergencyContacts: EmergencyContact[];
  status: 'not_started' | 'in_progress' | 'submitted';
  submittedAt?: string;
  lastUpdated: string;
}

const steps = ['Personal Information', 'Dependents', 'Emergency Contacts', 'Review & Submit'];

const relationshipOptions = [
  'Spouse',
  'Child',
  'Stepchild',
  'Domestic Partner',
  'Parent',
  'Sibling',
  'Other'
];

const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say' }
];

const usStates = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

interface EmployeeCensusFormProps {
  onSubmit?: (data: CensusFormData) => void;
  onSaveDraft?: (data: CensusFormData) => void;
  dueDate?: string;
}

export const EmployeeCensusForm: React.FC<EmployeeCensusFormProps> = ({
  onSubmit,
  onSaveDraft,
  dueDate = '2024-12-31'
}) => {
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<CensusFormData>({
    personalInfo: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: '',
      dateOfBirth: '',
      gender: '',
      ssn: '',
      address: {
        street: '',
        city: '',
        state: '',
        zipCode: ''
      }
    },
    dependents: [],
    emergencyContacts: [],
    status: 'in_progress',
    lastUpdated: new Date().toISOString()
  });

  // Load existing data from localStorage if available
  useEffect(() => {
    const savedData = localStorage.getItem(`census_${user?.id}`);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setFormData(parsed);
    }
  }, [user?.id]);

  // Auto-save draft periodically
  useEffect(() => {
    const interval = setInterval(() => {
      if (formData.status === 'in_progress') {
        saveDraft();
      }
    }, 30000); // Auto-save every 30 seconds

    return () => clearInterval(interval);
  }, [formData]);

  const saveDraft = () => {
    const updatedData = {
      ...formData,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem(`census_${user?.id}`, JSON.stringify(updatedData));
    if (onSaveDraft) {
      onSaveDraft(updatedData);
    }
  };

  const handlePersonalInfoChange = (field: keyof PersonalInfo, value: string) => {
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const handleAddressChange = (field: keyof PersonalInfo['address'], value: string) => {
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        address: {
          ...prev.personalInfo.address,
          [field]: value
        }
      }
    }));
  };

  const addDependent = () => {
    const newDependent: Dependent = {
      id: Date.now().toString(),
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      relationship: '',
      ssn: ''
    };
    setFormData(prev => ({
      ...prev,
      dependents: [...prev.dependents, newDependent]
    }));
  };

  const updateDependent = (id: string, field: keyof Dependent, value: string) => {
    setFormData(prev => ({
      ...prev,
      dependents: prev.dependents.map(dep =>
        dep.id === id ? { ...dep, [field]: value } : dep
      )
    }));
  };

  const removeDependent = (id: string) => {
    setFormData(prev => ({
      ...prev,
      dependents: prev.dependents.filter(dep => dep.id !== id)
    }));
  };

  const addEmergencyContact = () => {
    const newContact: EmergencyContact = {
      id: Date.now().toString(),
      firstName: '',
      lastName: '',
      relationship: '',
      phone: '',
      email: '',
      isPrimary: formData.emergencyContacts.length === 0
    };
    setFormData(prev => ({
      ...prev,
      emergencyContacts: [...prev.emergencyContacts, newContact]
    }));
  };

  const updateEmergencyContact = (id: string, field: keyof EmergencyContact, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.map(contact =>
        contact.id === id ? { ...contact, [field]: value } : contact
      )
    }));
  };

  const removeEmergencyContact = (id: string) => {
    setFormData(prev => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.filter(contact => contact.id !== id)
    }));
  };

  const handleNext = () => {
    setActiveStep(prev => prev + 1);
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    const finalData: CensusFormData = {
      ...formData,
      status: 'submitted',
      submittedAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    };

    // Save to localStorage
    localStorage.setItem(`census_${user?.id}`, JSON.stringify(finalData));

    // Call parent callback
    if (onSubmit) {
      onSubmit(finalData);
    }

    setFormData(finalData);
  };

  const formatDueDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderPersonalInfoStep = () => (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Person sx={{ mr: 1, color: 'primary.main' }} />
          <Typography variant="h6">Personal Information</Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="First Name"
              required
              value={formData.personalInfo.firstName}
              onChange={(e) => handlePersonalInfoChange('firstName', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Last Name"
              required
              value={formData.personalInfo.lastName}
              onChange={(e) => handlePersonalInfoChange('lastName', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              required
              value={formData.personalInfo.email}
              onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Phone Number"
              required
              placeholder="(555) 123-4567"
              value={formData.personalInfo.phone}
              onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Date of Birth"
              type="date"
              required
              InputLabelProps={{ shrink: true }}
              value={formData.personalInfo.dateOfBirth}
              onChange={(e) => handlePersonalInfoChange('dateOfBirth', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required>
              <InputLabel>Gender</InputLabel>
              <Select
                value={formData.personalInfo.gender}
                onChange={(e) => handlePersonalInfoChange('gender', e.target.value)}
                label="Gender"
              >
                {genderOptions.map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Social Security Number"
              required
              placeholder="XXX-XX-XXXX"
              value={formData.personalInfo.ssn}
              onChange={(e) => handlePersonalInfoChange('ssn', e.target.value)}
            />
          </Grid>
          <Grid item xs={12}>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle1" gutterBottom>Address</Typography>
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Street Address"
              required
              value={formData.personalInfo.address.street}
              onChange={(e) => handleAddressChange('street', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="City"
              required
              value={formData.personalInfo.address.city}
              onChange={(e) => handleAddressChange('city', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth required>
              <InputLabel>State</InputLabel>
              <Select
                value={formData.personalInfo.address.state}
                onChange={(e) => handleAddressChange('state', e.target.value)}
                label="State"
              >
                {usStates.map(state => (
                  <MenuItem key={state} value={state}>{state}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              label="ZIP Code"
              required
              value={formData.personalInfo.address.zipCode}
              onChange={(e) => handleAddressChange('zipCode', e.target.value)}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderDependentsStep = () => (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Group sx={{ mr: 1, color: 'primary.main' }} />
            <Typography variant="h6">Dependents</Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={addDependent}
          >
            Add Dependent
          </Button>
        </Box>

        {formData.dependents.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'grey.50' }}>
            <Group sx={{ fontSize: 48, color: 'grey.400', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No dependents added
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              If you have dependents (spouse, children, etc.) that you'd like to include in your benefits, click "Add Dependent" above.
            </Typography>
            <Button variant="outlined" onClick={addDependent}>
              Add Your First Dependent
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={2}>
            {formData.dependents.map((dependent, index) => (
              <Grid item xs={12} key={dependent.id}>
                <Paper sx={{ p: 3, border: '1px solid', borderColor: 'grey.300' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Dependent {index + 1}
                    </Typography>
                    <IconButton
                      color="error"
                      onClick={() => removeDependent(dependent.id)}
                      size="small"
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="First Name"
                        required
                        value={dependent.firstName}
                        onChange={(e) => updateDependent(dependent.id, 'firstName', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Last Name"
                        required
                        value={dependent.lastName}
                        onChange={(e) => updateDependent(dependent.id, 'lastName', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Date of Birth"
                        type="date"
                        required
                        InputLabelProps={{ shrink: true }}
                        value={dependent.dateOfBirth}
                        onChange={(e) => updateDependent(dependent.id, 'dateOfBirth', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <FormControl fullWidth required>
                        <InputLabel>Gender</InputLabel>
                        <Select
                          value={dependent.gender}
                          onChange={(e) => updateDependent(dependent.id, 'gender', e.target.value)}
                          label="Gender"
                        >
                          {genderOptions.map(option => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <FormControl fullWidth required>
                        <InputLabel>Relationship</InputLabel>
                        <Select
                          value={dependent.relationship}
                          onChange={(e) => updateDependent(dependent.id, 'relationship', e.target.value)}
                          label="Relationship"
                        >
                          {relationshipOptions.map(option => (
                            <MenuItem key={option} value={option}>{option}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Social Security Number"
                        required
                        placeholder="XXX-XX-XXXX"
                        value={dependent.ssn}
                        onChange={(e) => updateDependent(dependent.id, 'ssn', e.target.value)}
                      />
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </CardContent>
    </Card>
  );

  const renderEmergencyContactsStep = () => (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <ContactPhone sx={{ mr: 1, color: 'primary.main' }} />
            <Typography variant="h6">Emergency Contacts</Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={addEmergencyContact}
          >
            Add Emergency Contact
          </Button>
        </Box>

        {formData.emergencyContacts.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'grey.50' }}>
            <ContactPhone sx={{ fontSize: 48, color: 'grey.400', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No emergency contacts added
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Please add at least one emergency contact for urgent situations.
            </Typography>
            <Button variant="outlined" onClick={addEmergencyContact}>
              Add Emergency Contact
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={2}>
            {formData.emergencyContacts.map((contact, index) => (
              <Grid item xs={12} key={contact.id}>
                <Paper sx={{ p: 3, border: '1px solid', borderColor: 'grey.300' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        Emergency Contact {index + 1}
                      </Typography>
                      {contact.isPrimary && (
                        <Chip label="Primary" size="small" color="primary" />
                      )}
                    </Box>
                    <IconButton
                      color="error"
                      onClick={() => removeEmergencyContact(contact.id)}
                      size="small"
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="First Name"
                        required
                        value={contact.firstName}
                        onChange={(e) => updateEmergencyContact(contact.id, 'firstName', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Last Name"
                        required
                        value={contact.lastName}
                        onChange={(e) => updateEmergencyContact(contact.id, 'lastName', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <FormControl fullWidth required>
                        <InputLabel>Relationship</InputLabel>
                        <Select
                          value={contact.relationship}
                          onChange={(e) => updateEmergencyContact(contact.id, 'relationship', e.target.value)}
                          label="Relationship"
                        >
                          {relationshipOptions.map(option => (
                            <MenuItem key={option} value={option}>{option}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Phone Number"
                        required
                        placeholder="(555) 123-4567"
                        value={contact.phone}
                        onChange={(e) => updateEmergencyContact(contact.id, 'phone', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Email (Optional)"
                        type="email"
                        value={contact.email}
                        onChange={(e) => updateEmergencyContact(contact.id, 'email', e.target.value)}
                      />
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </CardContent>
    </Card>
  );

  const renderReviewStep = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Check sx={{ mr: 1, color: 'primary.main' }} />
          Review & Submit
        </Typography>

        <Alert severity="info" sx={{ mb: 3 }}>
          Please review your information below. Once submitted, you can still make changes if needed.
        </Alert>

        {/* Personal Info Summary */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Personal Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Name</Typography>
              <Typography variant="body1">
                {formData.personalInfo.firstName} {formData.personalInfo.lastName}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Email</Typography>
              <Typography variant="body1">{formData.personalInfo.email}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Phone</Typography>
              <Typography variant="body1">{formData.personalInfo.phone}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Date of Birth</Typography>
              <Typography variant="body1">
                {formData.personalInfo.dateOfBirth ? 
                  new Date(formData.personalInfo.dateOfBirth).toLocaleDateString() : 'Not provided'
                }
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary">Address</Typography>
              <Typography variant="body1">
                {formData.personalInfo.address.street}<br />
                {formData.personalInfo.address.city}, {formData.personalInfo.address.state} {formData.personalInfo.address.zipCode}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Dependents Summary */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Dependents ({formData.dependents.length})
          </Typography>
          {formData.dependents.length === 0 ? (
            <Typography variant="body2" color="text.secondary">No dependents added</Typography>
          ) : (
            formData.dependents.map((dependent, index) => (
              <Box key={dependent.id} sx={{ mb: index < formData.dependents.length - 1 ? 2 : 0 }}>
                <Typography variant="body1">
                  {dependent.firstName} {dependent.lastName} - {dependent.relationship}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  DOB: {dependent.dateOfBirth ? new Date(dependent.dateOfBirth).toLocaleDateString() : 'Not provided'}
                </Typography>
              </Box>
            ))
          )}
        </Paper>

        {/* Emergency Contacts Summary */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Emergency Contacts ({formData.emergencyContacts.length})
          </Typography>
          {formData.emergencyContacts.length === 0 ? (
            <Typography variant="body2" color="text.secondary">No emergency contacts added</Typography>
          ) : (
            formData.emergencyContacts.map((contact, index) => (
              <Box key={contact.id} sx={{ mb: index < formData.emergencyContacts.length - 1 ? 2 : 0 }}>
                <Typography variant="body1">
                  {contact.firstName} {contact.lastName} - {contact.relationship}
                  {contact.isPrimary && <Chip label="Primary" size="small" color="primary" sx={{ ml: 1 }} />}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Phone: {contact.phone} {contact.email && `• Email: ${contact.email}`}
                </Typography>
              </Box>
            ))
          )}
        </Paper>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', p: 3 }}>
      {/* Header */}
      <Paper sx={{ p: 3, mb: 3, bgcolor: 'primary.50' }}>
        <Typography variant="h4" gutterBottom sx={{ color: 'primary.main', fontWeight: 600 }}>
          Employee Census Form
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Please complete your census information to ensure accurate benefits enrollment.
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Chip 
            label={`Status: ${formData.status.replace('_', ' ').toUpperCase()}`}
            color={formData.status === 'submitted' ? 'success' : 'warning'}
            sx={{ fontWeight: 500 }}
          />
          <Typography variant="body2" color="text.secondary">
            Due: {formatDueDate(dueDate)}
          </Typography>
          {formData.lastUpdated && (
            <Typography variant="body2" color="text.secondary">
              Last saved: {new Date(formData.lastUpdated).toLocaleString()}
            </Typography>
          )}
        </Box>
      </Paper>

      {/* Stepper */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      {/* Form Content */}
      <Box sx={{ mb: 3 }}>
        {activeStep === 0 && renderPersonalInfoStep()}
        {activeStep === 1 && renderDependentsStep()}
        {activeStep === 2 && renderEmergencyContactsStep()}
        {activeStep === 3 && renderReviewStep()}
      </Box>

      {/* Navigation Buttons */}
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Button
            onClick={handleBack}
            disabled={activeStep === 0}
            startIcon={<ArrowBack />}
          >
            Back
          </Button>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<Save />}
              onClick={saveDraft}
            >
              Save Draft
            </Button>
            
            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleSubmit}
                size="large"
                startIcon={<Check />}
                sx={{ minWidth: 140 }}
              >
                Submit Census
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
                endIcon={<ArrowForward />}
              >
                Next
              </Button>
            )}
          </Box>
        </Box>
      </Paper>

      {formData.status === 'submitted' && (
        <Alert severity="success" sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>Census Submitted Successfully!</Typography>
          <Typography>
            Thank you for completing your census information. Your employer has been notified.
            You can still make changes if needed by editing and resubmitting the form.
          </Typography>
        </Alert>
      )}
    </Box>
  );
};

export default EmployeeCensusForm;