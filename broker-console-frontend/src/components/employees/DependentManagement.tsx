import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
  Stack,
  Alert,
  Divider,
  Avatar
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Person,
  Cake,
  Group,
  Close
} from '@mui/icons-material';
import { Employee, Dependent, DependentRelationship, CreateDependentRequest } from '../../types/employee';

interface DependentManagementProps {
  employee: Employee;
}

interface DependentFormData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  relationship: DependentRelationship;
  ssn?: string;
}

const initialFormData: DependentFormData = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  relationship: DependentRelationship.CHILD,
  ssn: ''
};

const DependentManagement: React.FC<DependentManagementProps> = ({ employee }) => {
  const [dependents, setDependents] = useState<Dependent[]>(employee.dependents || []);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingDependent, setEditingDependent] = useState<Dependent | null>(null);
  const [formData, setFormData] = useState<DependentFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof DependentFormData, string>>>({});

  const handleAddDependent = () => {
    setFormData(initialFormData);
    setErrors({});
    setIsAddDialogOpen(true);
  };

  const handleEditDependent = (dependent: Dependent) => {
    setFormData({
      firstName: dependent.firstName,
      lastName: dependent.lastName,
      dateOfBirth: dependent.dateOfBirth,
      relationship: dependent.relationship,
      ssn: dependent.ssn || ''
    });
    setEditingDependent(dependent);
    setErrors({});
    setIsEditDialogOpen(true);
  };

  const handleDeleteDependent = (dependentId: string) => {
    if (window.confirm('Are you sure you want to remove this dependent?')) {
      setDependents(prev => prev.filter(dep => dep.id !== dependentId));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof DependentFormData, string>> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      if (birthDate > today) {
        newErrors.dateOfBirth = 'Date of birth cannot be in the future';
      }
    }

    if (!formData.relationship) {
      newErrors.relationship = 'Relationship is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = () => {
    if (!validateForm()) {
      return;
    }

    if (editingDependent) {
      // Update existing dependent
      setDependents(prev => prev.map(dep => 
        dep.id === editingDependent.id 
          ? {
              ...dep,
              ...formData,
              updatedAt: new Date().toISOString()
            }
          : dep
      ));
      setIsEditDialogOpen(false);
    } else {
      // Add new dependent
      const newDependent: Dependent = {
        id: `dep-${Date.now()}`,
        ...formData,
        isEligibleForBenefits: true,
        documents: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setDependents(prev => [...prev, newDependent]);
      setIsAddDialogOpen(false);
    }

    setEditingDependent(null);
    setFormData(initialFormData);
  };

  const handleCloseDialog = () => {
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
    setEditingDependent(null);
    setFormData(initialFormData);
    setErrors({});
  };

  const handleFormChange = (field: keyof DependentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const getRelationshipDisplayName = (relationship: DependentRelationship) => {
    return relationship.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  const calculateAge = (dateOfBirth: string): number => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const DependentDialog = ({ open, onClose, title }: { open: boolean; onClose: () => void; title: string }) => (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {title}
        <IconButton onClick={onClose}>
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="First Name"
              value={formData.firstName}
              onChange={(e) => handleFormChange('firstName', e.target.value)}
              error={!!errors.firstName}
              helperText={errors.firstName}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => handleFormChange('lastName', e.target.value)}
              error={!!errors.lastName}
              helperText={errors.lastName}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Date of Birth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleFormChange('dateOfBirth', e.target.value)}
              error={!!errors.dateOfBirth}
              helperText={errors.dateOfBirth}
              required
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required error={!!errors.relationship}>
              <InputLabel>Relationship</InputLabel>
              <Select
                value={formData.relationship}
                onChange={(e) => handleFormChange('relationship', e.target.value)}
                label="Relationship"
              >
                {Object.values(DependentRelationship).map(relationship => (
                  <MenuItem key={relationship} value={relationship}>
                    {getRelationshipDisplayName(relationship)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Social Security Number (Optional)"
              value={formData.ssn}
              onChange={(e) => handleFormChange('ssn', e.target.value)}
              placeholder="XXX-XX-XXXX"
              helperText="Used for benefits enrollment verification"
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleFormSubmit} variant="contained">
          {editingDependent ? 'Update' : 'Add'} Dependent
        </Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <Box>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">
              Dependents ({dependents.length})
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddDependent}
            >
              Add Dependent
            </Button>
          </Box>

          {dependents.length > 0 ? (
            <List>
              {dependents.map((dependent, index) => (
                <React.Fragment key={dependent.id}>
                  <ListItem sx={{ px: 0 }}>
                    <Avatar sx={{ mr: 2, bgcolor: 'primary.light' }}>
                      <Person />
                    </Avatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Typography variant="subtitle1">
                            {dependent.firstName} {dependent.lastName}
                          </Typography>
                          <Chip
                            label={getRelationshipDisplayName(dependent.relationship)}
                            size="small"
                            color="primary"
                            variant="outlined"
                          />
                          {dependent.isEligibleForBenefits && (
                            <Chip
                              label="Benefits Eligible"
                              size="small"
                              color="success"
                            />
                          )}
                        </Box>
                      }
                      secondary={
                        <Stack spacing={0.5}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Cake sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                            <Typography variant="body2" color="text.secondary">
                              Born {formatDate(dependent.dateOfBirth)} • Age {calculateAge(dependent.dateOfBirth)}
                            </Typography>
                          </Box>
                          {dependent.benefitElections && dependent.benefitElections.length > 0 && (
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Group sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                Enrolled in {dependent.benefitElections.length} benefit{dependent.benefitElections.length !== 1 ? 's' : ''}
                              </Typography>
                            </Box>
                          )}
                        </Stack>
                      }
                    />
                    <ListItemSecondaryAction>
                      <IconButton
                        onClick={() => handleEditDependent(dependent)}
                        sx={{ mr: 1 }}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        onClick={() => handleDeleteDependent(dependent.id)}
                        color="error"
                      >
                        <Delete />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < dependents.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          ) : (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Group sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No dependents added
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Add dependents to enable benefits enrollment for family members
              </Typography>
              <Button
                variant="outlined"
                startIcon={<Add />}
                onClick={handleAddDependent}
              >
                Add First Dependent
              </Button>
            </Box>
          )}

          {dependents.length > 0 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="body2">
                <strong>Benefits Eligibility:</strong> Dependents are automatically eligible for benefits enrollment. 
                Contact HR to enroll dependents in available benefit plans.
              </Typography>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Add Dependent Dialog */}
      <DependentDialog
        open={isAddDialogOpen}
        onClose={handleCloseDialog}
        title="Add New Dependent"
      />

      {/* Edit Dependent Dialog */}
      <DependentDialog
        open={isEditDialogOpen}
        onClose={handleCloseDialog}
        title="Edit Dependent"
      />
    </Box>
  );
};

export default DependentManagement;