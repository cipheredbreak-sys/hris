import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Grid,
  Typography,
  IconButton,
  InputAdornment,
  Alert,
  Box
} from '@mui/material';
import {
  Close,
  Business,
  Email,
  People,
  Percent
} from '@mui/icons-material';

interface AddEmployerModalProps {
  open: boolean;
  onClose: () => void;
  onEmployerAdded?: (employer: any) => void;
  editingEmployer?: any;
}

interface EmployerFormData {
  name: string;
  email: string;
  employeeSize: string;
  contributionPercentage: string;
  insuranceTypes: {
    medical: boolean;
    dental: boolean;
    vision: boolean;
  };
}

const initialFormData: EmployerFormData = {
  name: '',
  email: '',
  employeeSize: '',
  contributionPercentage: '',
  insuranceTypes: {
    medical: false,
    dental: false,
    vision: false
  }
};

export const AddEmployerModal: React.FC<AddEmployerModalProps> = ({ open, onClose, onEmployerAdded, editingEmployer }) => {
  const [formData, setFormData] = useState<EmployerFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof EmployerFormData | 'insuranceTypes', string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (editingEmployer) {
      setFormData({
        name: editingEmployer.name,
        email: editingEmployer.email,
        employeeSize: editingEmployer.employeeSize,
        contributionPercentage: editingEmployer.contributionPercentage,
        insuranceTypes: {
          medical: editingEmployer.insuranceTypes.includes('medical'),
          dental: editingEmployer.insuranceTypes.includes('dental'),
          vision: editingEmployer.insuranceTypes.includes('vision')
        }
      });
    } else {
      setFormData(initialFormData);
    }
    setErrors({});
  }, [editingEmployer]);

  const employeeSizeOptions = [
    { value: '1-10', label: '1-10 employees' },
    { value: '11-50', label: '11-50 employees' },
    { value: '51-100', label: '51-100 employees' },
    { value: '101-500', label: '101-500 employees' },
    { value: '501-1000', label: '501-1000 employees' },
    { value: '1000+', label: '1000+ employees' }
  ];

  const handleInputChange = (field: keyof EmployerFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleInsuranceChange = (type: keyof typeof formData.insuranceTypes, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      insuranceTypes: {
        ...prev.insuranceTypes,
        [type]: checked
      }
    }));
    // Clear insurance types error if at least one is selected
    if (checked && errors.insuranceTypes) {
      setErrors(prev => ({ ...prev, insuranceTypes: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof EmployerFormData | 'insuranceTypes', string>> = {};

    // Required field validations
    if (!formData.name.trim()) {
      newErrors.name = 'Employer name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.employeeSize) {
      newErrors.employeeSize = 'Employee size is required';
    }

    if (!formData.contributionPercentage.trim()) {
      newErrors.contributionPercentage = 'Contribution percentage is required';
    } else {
      const percentage = parseFloat(formData.contributionPercentage);
      if (isNaN(percentage) || percentage < 0 || percentage > 100) {
        newErrors.contributionPercentage = 'Please enter a valid percentage (0-100)';
      }
    }

    // At least one insurance type must be selected
    const hasInsuranceSelected = Object.values(formData.insuranceTypes).some(selected => selected);
    if (!hasInsuranceSelected) {
      newErrors.insuranceTypes = 'Please select at least one insurance type';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Log the form data (in real app, this would be sent to backend)
      console.log('New Employer Data:', formData);
      
      // Create employer object (new or updated)
      const employerData = {
        id: editingEmployer ? editingEmployer.id : `emp-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        employeeSize: formData.employeeSize,
        contributionPercentage: formData.contributionPercentage,
        insuranceTypes: Object.entries(formData.insuranceTypes)
          .filter(([, selected]) => selected)
          .map(([type]) => type),
        createdAt: editingEmployer ? editingEmployer.createdAt : new Date().toISOString(),
        status: editingEmployer ? editingEmployer.status : 'Active'
      };
      
      // Call the callback to add/update employer in dashboard
      if (onEmployerAdded) {
        onEmployerAdded(employerData);
      }
      
      // Reset form and close modal
      setFormData(initialFormData);
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Error adding employer:', error);
      alert('Failed to add employer. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData(initialFormData);
      setErrors({});
      onClose();
    }
  };

  const selectedInsuranceTypes = Object.values(formData.insuranceTypes).filter(Boolean).length;

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="md" 
      fullWidth
      scroll="body"
      PaperProps={{
        sx: {
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          margin: 2,
          width: 'calc(100% - 32px)',
          maxHeight: 'calc(100vh - 32px)'
        }
      }}
      sx={{
        '& .MuiDialog-container': {
          alignItems: 'center'
        }
      }}
    >
      <DialogTitle 
        sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          bgcolor: '#f8f9fa',
          borderBottom: '1px solid #e9ecef',
          pb: 2
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Business sx={{ color: '#17a2b8', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 600, color: '#2c3e50' }}>
            {editingEmployer ? 'Edit Employer' : 'Add New Employer'}
          </Typography>
        </Box>
        <IconButton onClick={handleClose} disabled={isSubmitting}>
          <Close />
        </IconButton>
      </DialogTitle>
      
      <DialogContent sx={{ p: 3, pt: 5 }}>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {/* Employer Name */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Employer Name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              error={!!errors.name}
              helperText={errors.name}
              disabled={isSubmitting}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Business sx={{ color: '#6c757d' }} />
                  </InputAdornment>
                ),
              }}
              placeholder="e.g., TechCorp Inc."
              required
            />
          </Grid>

          {/* Email */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="email"
              label="Contact Email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              error={!!errors.email}
              helperText={errors.email}
              disabled={isSubmitting}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: '#6c757d' }} />
                  </InputAdornment>
                ),
              }}
              placeholder="contact@employer.com"
              required
            />
          </Grid>

          {/* Employee Size */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth error={!!errors.employeeSize} disabled={isSubmitting}>
              <InputLabel>Employee Size</InputLabel>
              <Select
                value={formData.employeeSize}
                onChange={(e) => handleInputChange('employeeSize', e.target.value)}
                label="Employee Size"
                startAdornment={
                  <InputAdornment position="start">
                    <People sx={{ color: '#6c757d', ml: 1, mr: -1 }} />
                  </InputAdornment>
                }
              >
                {employeeSizeOptions.map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              {errors.employeeSize && (
                <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                  {errors.employeeSize}
                </Typography>
              )}
            </FormControl>
          </Grid>

          {/* Contribution Percentage */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Contribution Percentage"
              value={formData.contributionPercentage}
              onChange={(e) => handleInputChange('contributionPercentage', e.target.value)}
              error={!!errors.contributionPercentage}
              helperText={errors.contributionPercentage || "Percentage of premium the employer will contribute"}
              disabled={isSubmitting}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Percent sx={{ color: '#6c757d' }} />
                  </InputAdornment>
                ),
                endAdornment: <InputAdornment position="end">%</InputAdornment>,
              }}
              placeholder="80"
              inputProps={{
                min: 0,
                max: 100,
                step: 1
              }}
              required
            />
          </Grid>

          {/* Insurance Types */}
          <Grid item xs={12}>
            <Typography variant="h6" sx={{ mb: 2, color: '#2c3e50' }}>
              Insurance Types *
            </Typography>
            <FormGroup row>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.insuranceTypes.medical}
                    onChange={(e) => handleInsuranceChange('medical', e.target.checked)}
                    disabled={isSubmitting}
                    sx={{
                      color: '#17a2b8',
                      '&.Mui-checked': {
                        color: '#17a2b8',
                      },
                    }}
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <span>🏥</span>
                    <Typography>Medical Insurance</Typography>
                  </Box>
                }
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.insuranceTypes.dental}
                    onChange={(e) => handleInsuranceChange('dental', e.target.checked)}
                    disabled={isSubmitting}
                    sx={{
                      color: '#17a2b8',
                      '&.Mui-checked': {
                        color: '#17a2b8',
                      },
                    }}
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <span>🦷</span>
                    <Typography>Dental Insurance</Typography>
                  </Box>
                }
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.insuranceTypes.vision}
                    onChange={(e) => handleInsuranceChange('vision', e.target.checked)}
                    disabled={isSubmitting}
                    sx={{
                      color: '#17a2b8',
                      '&.Mui-checked': {
                        color: '#17a2b8',
                      },
                    }}
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <span>👁️</span>
                    <Typography>Vision Insurance</Typography>
                  </Box>
                }
              />
            </FormGroup>
            {errors.insuranceTypes && (
              <Alert severity="error" sx={{ mt: 1 }}>
                {errors.insuranceTypes}
              </Alert>
            )}
            {selectedInsuranceTypes > 0 && (
              <Typography variant="body2" sx={{ mt: 1, color: '#6c757d' }}>
                {selectedInsuranceTypes} insurance type{selectedInsuranceTypes !== 1 ? 's' : ''} selected
              </Typography>
            )}
          </Grid>
        </Grid>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, bgcolor: '#f8f9fa', borderTop: '1px solid #e9ecef' }}>
        <Button 
          onClick={handleClose} 
          disabled={isSubmitting}
          sx={{ 
            textTransform: 'none',
            color: '#6c757d',
            fontWeight: 500
          }}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained"
          disabled={isSubmitting}
          sx={{ 
            bgcolor: '#17a2b8', 
            '&:hover': { bgcolor: '#138a9e' },
            textTransform: 'none',
            fontWeight: 600,
            px: 4
          }}
        >
          {isSubmitting 
            ? (editingEmployer ? 'Updating Employer...' : 'Adding Employer...')
            : (editingEmployer ? 'Update Employer' : 'Add Employer')
          }
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddEmployerModal;