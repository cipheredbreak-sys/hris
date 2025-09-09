import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  Grid,
  Button,
  IconButton,
  Divider,
  Stack,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Alert,
  Paper,
  Tabs,
  Tab
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  Person,
  Email,
  Phone,
  Business,
  LocationOn,
  CalendarToday,
  Badge,
  Group,
  ContactEmergency,
  Receipt,
  Security,
  Assignment,
  Check,
  Close,
  Warning
} from '@mui/icons-material';
import { Employee, EmploymentStatus, DependentRelationship } from '../../types/employee';
import { getEmployeeById } from '../../data/mockEmployees';
import DependentManagement from './DependentManagement';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`employee-tabpanel-${index}`}
      aria-labelledby={`employee-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

export const EmployeeProfile: React.FC = () => {
  const { employeeId } = useParams<{ employeeId: string }>();
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState(0);

  const employee = useMemo(() => {
    return employeeId ? getEmployeeById(employeeId) : undefined;
  }, [employeeId]);

  // Get census data for this employee
  const censusData = useMemo(() => {
    if (!employee) return null;
    try {
      const submissions = JSON.parse(localStorage.getItem('censusSubmissions') || '[]');
      return submissions.find((sub: any) => sub.employee.id === employee.id) || null;
    } catch (error) {
      console.error('Error parsing census submissions:', error);
      return null;
    }
  }, [employee]);

  // Loading state
  if (!employeeId) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="warning">
          No employee ID provided in the URL.
        </Alert>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/employees')}
          sx={{ mt: 2 }}
        >
          Back to Directory
        </Button>
      </Box>
    );
  }

  if (!employee) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">
          Employee not found with ID: {employeeId}. Please check the employee ID and try again.
        </Alert>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/employees')}
          sx={{ mt: 2 }}
        >
          Back to Directory
        </Button>
      </Box>
    );
  }

  const getEmploymentStatusColor = (status: EmploymentStatus) => {
    switch (status) {
      case EmploymentStatus.ACTIVE:
        return 'success';
      case EmploymentStatus.ON_LEAVE:
        return 'warning';
      case EmploymentStatus.TERMINATED:
        return 'error';
      case EmploymentStatus.INACTIVE:
        return 'default';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatSalary = (salary?: number, frequency?: string) => {
    if (!salary) return 'Not specified';
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
    
    if (frequency === 'hourly') {
      return `${formatter.format(salary)}/hour`;
    }
    return `${formatter.format(salary)}/year`;
  };

  const getRelationshipDisplayName = (relationship: DependentRelationship) => {
    return relationship.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton 
          onClick={() => navigate('/employees')}
          sx={{ mr: 2 }}
        >
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" sx={{ flexGrow: 1 }}>
          Employee Profile
        </Typography>
        <Button
          variant="outlined"
          startIcon={<Edit />}
          onClick={() => navigate(`/employees/${employee.id}/edit`)}
        >
          Edit Employee
        </Button>
      </Box>

      {/* Employee Header Card */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
            <Avatar 
              src={employee.avatar}
              sx={{ width: 80, height: 80, mr: 3 }}
            >
              {employee.firstName[0]}{employee.lastName[0]}
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h5" gutterBottom>
                {employee.displayName}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {employee.jobTitle}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Chip
                  label={employee.employmentStatus.replace('_', ' ')}
                  color={getEmploymentStatusColor(employee.employmentStatus) as any}
                />
                <Chip
                  label={employee.employmentType.replace('_', ' ')}
                  variant="outlined"
                />
                <Chip
                  label={`ID: ${employee.employeeId}`}
                  variant="outlined"
                />
              </Box>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Business sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">{employee.department}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <LocationOn sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">{employee.location}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <CalendarToday sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    Hired {formatDate(employee.hireDate)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={currentTab} onChange={handleTabChange}>
          <Tab label="Personal Information" icon={<Person />} iconPosition="start" />
          <Tab label="Census Data" icon={<Assignment />} iconPosition="start" />
          <Tab label="Dependents" icon={<Group />} iconPosition="start" />
          <Tab label="Benefits" icon={<Receipt />} iconPosition="start" />
          <Tab label="Documents" icon={<Security />} iconPosition="start" />
        </Tabs>
      </Paper>

      {/* Tab Panels */}
      <TabPanel value={currentTab} index={0}>
        <Grid container spacing={3}>
          {/* Contact Information */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Contact Information
                </Typography>
                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Email sx={{ mr: 2, color: 'text.secondary' }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary">Email</Typography>
                      <Typography>{employee.contactInfo.email}</Typography>
                    </Box>
                  </Box>
                  {employee.contactInfo.phone && (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Phone sx={{ mr: 2, color: 'text.secondary' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">Phone</Typography>
                        <Typography>{employee.contactInfo.phone}</Typography>
                      </Box>
                    </Box>
                  )}
                  {employee.contactInfo.mobile && (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Phone sx={{ mr: 2, color: 'text.secondary' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">Mobile</Typography>
                        <Typography>{employee.contactInfo.mobile}</Typography>
                      </Box>
                    </Box>
                  )}
                  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                    <LocationOn sx={{ mr: 2, color: 'text.secondary', mt: 0.5 }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary">Address</Typography>
                      <Typography>
                        {employee.contactInfo.address.street}<br />
                        {employee.contactInfo.address.city}, {employee.contactInfo.address.state} {employee.contactInfo.address.zipCode}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Employment Details */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Employment Details
                </Typography>
                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Badge sx={{ mr: 2, color: 'text.secondary' }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary">Employee ID</Typography>
                      <Typography>{employee.employeeId}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Person sx={{ mr: 2, color: 'text.secondary' }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary">Job Title</Typography>
                      <Typography>{employee.jobTitle}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Business sx={{ mr: 2, color: 'text.secondary' }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary">Department</Typography>
                      <Typography>{employee.department}</Typography>
                    </Box>
                  </Box>
                  {employee.managerName && (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Person sx={{ mr: 2, color: 'text.secondary' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">Manager</Typography>
                        <Typography>{employee.managerName}</Typography>
                      </Box>
                    </Box>
                  )}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CalendarToday sx={{ mr: 2, color: 'text.secondary' }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary">Hire Date</Typography>
                      <Typography>{formatDate(employee.hireDate)}</Typography>
                    </Box>
                  </Box>
                  {employee.salary && (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Receipt sx={{ mr: 2, color: 'text.secondary' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">Salary</Typography>
                        <Typography>{formatSalary(employee.salary, employee.salaryFrequency)}</Typography>
                      </Box>
                    </Box>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Emergency Contacts */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Emergency Contacts
                </Typography>
                {employee.emergencyContacts.length > 0 ? (
                  <List>
                    {employee.emergencyContacts.map((contact, index) => (
                      <React.Fragment key={contact.id}>
                        <ListItem>
                          <ListItemIcon>
                            <ContactEmergency />
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography>{contact.name}</Typography>
                                {contact.isPrimary && (
                                  <Chip label="Primary" size="small" color="primary" />
                                )}
                              </Box>
                            }
                            secondary={
                              <Box>
                                <Typography variant="body2">
                                  {contact.relationship} • {contact.phone}
                                </Typography>
                                {contact.email && (
                                  <Typography variant="body2" color="text.secondary">
                                    {contact.email}
                                  </Typography>
                                )}
                              </Box>
                            }
                          />
                        </ListItem>
                        {index < employee.emergencyContacts.length - 1 && <Divider />}
                      </React.Fragment>
                    ))}
                  </List>
                ) : (
                  <Typography color="text.secondary">
                    No emergency contacts on file
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={currentTab} index={1}>
        {/* Census Data Tab */}
        {censusData ? (
          <Grid container spacing={3}>
            {/* Census Status */}
            <Grid item xs={12}>
              <Alert severity="success" sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Census Data Submitted
                    </Typography>
                    <Typography variant="body2">
                      Submitted on {new Date(censusData.submittedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit'
                      })}
                    </Typography>
                  </Box>
                  <Check sx={{ color: 'success.main', fontSize: 28 }} />
                </Box>
              </Alert>
            </Grid>

            {/* Employee Information */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Person sx={{ mr: 1 }} />
                    Employee Information
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="body2" color="text.secondary">Full Name</Typography>
                      <Typography variant="body1">
                        {censusData.employee.firstName} {censusData.employee.lastName}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">Email Address</Typography>
                      <Typography variant="body1">{censusData.employee.email}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">Employee ID</Typography>
                      <Typography variant="body1">{employee.employeeId}</Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            {/* Insurance Preferences */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Receipt sx={{ mr: 1 }} />
                    Insurance Preferences
                  </Typography>
                  <Stack spacing={2}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Typography variant="body1">Medical Insurance</Typography>
                      {censusData.insuranceSelection.medical ? (
                        <Chip label="Selected" color="success" icon={<Check />} size="small" />
                      ) : (
                        <Chip label="Not Selected" color="default" icon={<Close />} size="small" />
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Typography variant="body1">Dental Insurance</Typography>
                      {censusData.insuranceSelection.dental ? (
                        <Chip label="Selected" color="success" icon={<Check />} size="small" />
                      ) : (
                        <Chip label="Not Selected" color="default" icon={<Close />} size="small" />
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Typography variant="body1">Vision Insurance</Typography>
                      {censusData.insuranceSelection.vision ? (
                        <Chip label="Selected" color="success" icon={<Check />} size="small" />
                      ) : (
                        <Chip label="Not Selected" color="default" icon={<Close />} size="small" />
                      )}
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            {/* Dependents */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Group sx={{ mr: 1 }} />
                    Dependents ({censusData.dependents.length})
                  </Typography>
                  {censusData.dependents.length > 0 ? (
                    <List>
                      {censusData.dependents.map((dependent: any, index: number) => (
                        <React.Fragment key={index}>
                          <ListItem sx={{ pl: 0 }}>
                            <ListItemIcon>
                              <Person />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="subtitle1">
                                  {dependent.firstName} {dependent.lastName}
                                </Typography>
                              }
                              secondary={
                                <Box>
                                  <Typography variant="body2" color="text.secondary">
                                    {dependent.relationship} • Born: {dependent.dateOfBirth} • {dependent.sex}
                                  </Typography>
                                </Box>
                              }
                            />
                          </ListItem>
                          {index < censusData.dependents.length - 1 && <Divider />}
                        </React.Fragment>
                      ))}
                    </List>
                  ) : (
                    <Box sx={{ textAlign: 'center', py: 3 }}>
                      <Group sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
                      <Typography variant="body1" color="text.secondary">
                        No dependents listed
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        ) : (
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Warning sx={{ fontSize: 48, color: 'warning.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom color="warning.main">
                Census Data Not Submitted
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                This employee has not yet completed their census data submission.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Census data includes employee personal information, insurance preferences, and dependent details required for benefits enrollment.
              </Typography>
            </CardContent>
          </Card>
        )}
      </TabPanel>

      <TabPanel value={currentTab} index={2}>
        <DependentManagement employee={employee} />
      </TabPanel>

      <TabPanel value={currentTab} index={3}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Benefits Enrollment
            </Typography>
            {employee.benefitElections && employee.benefitElections.length > 0 ? (
              <List>
                {employee.benefitElections.map((planId, index) => (
                  <ListItem key={planId}>
                    <ListItemIcon>
                      <Receipt />
                    </ListItemIcon>
                    <ListItemText
                      primary={`Benefit Plan ${planId}`}
                      secondary="Active enrollment"
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography color="text.secondary">
                No active benefit enrollments
              </Typography>
            )}
          </CardContent>
        </Card>
      </TabPanel>

      <TabPanel value={currentTab} index={4}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Documents
            </Typography>
            <Typography color="text.secondary">
              Document management feature coming soon
            </Typography>
          </CardContent>
        </Card>
      </TabPanel>
    </Box>
  );
};

export default EmployeeProfile;