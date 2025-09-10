import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  TextField,
  Avatar,
  Alert,
  Divider,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  Person,
  LocationOn,
  Work,
  ContactPhone,
  LocalHospital,
  Visibility,
  AttachMoney
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  ssn: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
}

interface EmploymentInfo {
  employeeId: string;
  department: string;
  position: string;
  hireDate: string;
  salary: number;
  status: string;
}

interface BenefitEnrollment {
  id: string;
  type: string;
  planName: string;
  status: 'enrolled' | 'declined' | 'pending';
  effectiveDate: string;
  monthlyPremium: number;
}

const mockPersonalInfo: PersonalInfo = {
  firstName: 'Alex',
  lastName: 'Johnson',
  email: 'alex.johnson@techstartup.io',
  phone: '+1 (555) 123-4567',
  dateOfBirth: '1990-05-15',
  ssn: 'XXX-XX-1234',
  address: {
    street: '123 Tech Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105'
  },
  emergencyContact: {
    name: 'Sarah Johnson',
    relationship: 'Spouse',
    phone: '+1 (555) 987-6543'
  }
};

const mockEmploymentInfo: EmploymentInfo = {
  employeeId: 'EMP001',
  department: 'Engineering',
  position: 'Software Developer',
  hireDate: '2022-03-15',
  salary: 95000,
  status: 'Active'
};

const mockBenefitEnrollments: BenefitEnrollment[] = [
  {
    id: '1',
    type: 'Health',
    planName: 'Premier Health Plus',
    status: 'enrolled',
    effectiveDate: '2024-01-01',
    monthlyPremium: 450
  },
  {
    id: '2',
    type: 'Dental',
    planName: 'Complete Dental',
    status: 'enrolled',
    effectiveDate: '2024-01-01',
    monthlyPremium: 85
  },
  {
    id: '3',
    type: 'Vision',
    planName: 'Vision Essentials',
    status: 'enrolled',
    effectiveDate: '2024-01-01',
    monthlyPremium: 25
  },
  {
    id: '4',
    type: 'Life',
    planName: 'Group Life Insurance',
    status: 'enrolled',
    effectiveDate: '2024-01-01',
    monthlyPremium: 35
  }
];

export const EmployeeProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(mockPersonalInfo);
  const [isEditing, setIsEditing] = useState(false);
  const [editedInfo, setEditedInfo] = useState<PersonalInfo>(mockPersonalInfo);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    // Update mock data with actual user info
    if (user) {
      const updatedInfo = {
        ...mockPersonalInfo,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
      };
      setPersonalInfo(updatedInfo);
      setEditedInfo(updatedInfo);
    }
  }, [user]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditedInfo({ ...personalInfo });
  };

  const handleSave = () => {
    setPersonalInfo({ ...editedInfo });
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    
    // In a real app, this would make an API call to save the data
    console.log('Saving personal info:', editedInfo);
  };

  const handleCancel = () => {
    setEditedInfo({ ...personalInfo });
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setEditedInfo(prev => ({
        ...prev,
        [parent]: {
          ...(prev as any)[parent],
          [child]: value
        }
      }));
    } else {
      setEditedInfo(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'enrolled': return 'success';
      case 'declined': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const getBenefitIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'health': return <LocalHospital />;
      case 'dental': return <Visibility />;
      case 'vision': return <Visibility />;
      case 'life': return <Person />;
      default: return <AttachMoney />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatSSN = (ssn: string) => {
    return ssn.replace(/\d(?=\d{4})/g, '*');
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                mr: 3,
                bgcolor: 'primary.main',
                fontSize: '2rem'
              }}
            >
              {personalInfo.firstName.charAt(0)}{personalInfo.lastName.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50' }}>
                {personalInfo.firstName} {personalInfo.lastName}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {mockEmploymentInfo.position} • {mockEmploymentInfo.department}
              </Typography>
              <Chip
                label={`Employee ID: ${mockEmploymentInfo.employeeId}`}
                size="small"
                color="primary"
                variant="outlined"
                sx={{ mt: 1 }}
              />
            </Box>
          </Box>
          <Button
            variant={isEditing ? "outlined" : "contained"}
            startIcon={isEditing ? <Cancel /> : <Edit />}
            onClick={isEditing ? handleCancel : handleEdit}
            color={isEditing ? "secondary" : "primary"}
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </Box>
      </Box>

      {saveSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Profile updated successfully!
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Personal Information */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Person sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Personal Information
                </Typography>
                {isEditing && (
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<Save />}
                    onClick={handleSave}
                    sx={{ ml: 'auto' }}
                  >
                    Save Changes
                  </Button>
                )}
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    label="First Name"
                    value={isEditing ? editedInfo.firstName : personalInfo.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Last Name"
                    value={isEditing ? editedInfo.lastName : personalInfo.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Email"
                    value={isEditing ? editedInfo.email : personalInfo.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                    type="email"
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Phone"
                    value={isEditing ? editedInfo.phone : personalInfo.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Date of Birth"
                    value={isEditing ? editedInfo.dateOfBirth : personalInfo.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                    type="date"
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="SSN"
                    value={formatSSN(personalInfo.ssn)}
                    disabled
                    fullWidth
                    helperText="Contact HR to update SSN"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <LocationOn sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Address
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    label="Street Address"
                    value={isEditing ? editedInfo.address.street : personalInfo.address.street}
                    onChange={(e) => handleInputChange('address.street', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    label="City"
                    value={isEditing ? editedInfo.address.city : personalInfo.address.city}
                    onChange={(e) => handleInputChange('address.city', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    label="State"
                    value={isEditing ? editedInfo.address.state : personalInfo.address.state}
                    onChange={(e) => handleInputChange('address.state', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    label="ZIP Code"
                    value={isEditing ? editedInfo.address.zipCode : personalInfo.address.zipCode}
                    onChange={(e) => handleInputChange('address.zipCode', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <ContactPhone sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Emergency Contact
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    label="Contact Name"
                    value={isEditing ? editedInfo.emergencyContact.name : personalInfo.emergencyContact.name}
                    onChange={(e) => handleInputChange('emergencyContact.name', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Relationship"
                    value={isEditing ? editedInfo.emergencyContact.relationship : personalInfo.emergencyContact.relationship}
                    onChange={(e) => handleInputChange('emergencyContact.relationship', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Phone Number"
                    value={isEditing ? editedInfo.emergencyContact.phone : personalInfo.emergencyContact.phone}
                    onChange={(e) => handleInputChange('emergencyContact.phone', e.target.value)}
                    disabled={!isEditing}
                    fullWidth
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Employment & Benefits Information */}
        <Grid item xs={12} md={6}>
          {/* Employment Information */}
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Work sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Employment Information
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    label="Employee ID"
                    value={mockEmploymentInfo.employeeId}
                    disabled
                    fullWidth
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Status"
                    value={mockEmploymentInfo.status}
                    disabled
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Position"
                    value={mockEmploymentInfo.position}
                    disabled
                    fullWidth
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Department"
                    value={mockEmploymentInfo.department}
                    disabled
                    fullWidth
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Hire Date"
                    value={new Date(mockEmploymentInfo.hireDate).toLocaleDateString()}
                    disabled
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12}>
                  <Alert severity="info">
                    Contact HR to update employment information.
                  </Alert>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Benefits Enrollment */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <LocalHospital sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Current Benefits
                </Typography>
              </Box>

              <List>
                {mockBenefitEnrollments.map((benefit, index) => (
                  <React.Fragment key={benefit.id}>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon>
                        {getBenefitIcon(benefit.type)}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="subtitle2">
                              {benefit.planName}
                            </Typography>
                            <Chip
                              label={benefit.status}
                              size="small"
                              color={getStatusColor(benefit.status)}
                              sx={{ textTransform: 'capitalize' }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {benefit.type} • {formatCurrency(benefit.monthlyPremium)}/month
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Effective: {new Date(benefit.effectiveDate).toLocaleDateString()}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < mockBenefitEnrollments.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>

              <Box sx={{ mt: 2 }}>
                <Alert severity="info">
                  Total monthly premium: {formatCurrency(mockBenefitEnrollments.reduce((sum, b) => sum + b.monthlyPremium, 0))}
                </Alert>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EmployeeProfilePage;