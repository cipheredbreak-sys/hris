import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Tabs,
  Tab
} from '@mui/material';
import {
  Search,
  Download,
  Edit,
  Visibility,
  Person,
  Business,
  Email,
  Phone,
  FilterList,
  CheckCircle,
  Warning,
  AccessTime,
  Assignment,
  LocalHospital
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  employerName: string;
  employerId: string;
  hireDate: string;
  censusStatus: 'not_started' | 'in_progress' | 'submitted';
  enrollmentStatus: 'pending' | 'enrolled' | 'declined' | 'waived';
  benefits: string[];
  monthlyPremium: number;
  dependents: number;
}

const mockEmployees: Employee[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@techcorp.com',
    phone: '(555) 123-4567',
    position: 'Software Engineer',
    department: 'Engineering',
    employerName: 'TechCorp Solutions',
    employerId: '1',
    hireDate: '2023-01-15',
    censusStatus: 'submitted',
    enrollmentStatus: 'enrolled',
    benefits: ['Health Insurance', 'Dental', 'Vision'],
    monthlyPremium: 450,
    dependents: 2
  },
  {
    id: '2',
    firstName: 'Mike',
    lastName: 'Chen',
    email: 'mike.chen@techcorp.com',
    phone: '(555) 234-5678',
    position: 'Product Manager',
    department: 'Product',
    employerName: 'TechCorp Solutions',
    employerId: '1',
    hireDate: '2022-11-20',
    censusStatus: 'in_progress',
    enrollmentStatus: 'pending',
    benefits: [],
    monthlyPremium: 0,
    dependents: 1
  },
  {
    id: '3',
    firstName: 'Lisa',
    lastName: 'Wang',
    email: 'lisa.wang@greenvalley.com',
    phone: '(555) 345-6789',
    position: 'Operations Supervisor',
    department: 'Operations',
    employerName: 'Green Valley Manufacturing',
    employerId: '2',
    hireDate: '2024-02-10',
    censusStatus: 'not_started',
    enrollmentStatus: 'pending',
    benefits: [],
    monthlyPremium: 0,
    dependents: 0
  },
  {
    id: '4',
    firstName: 'David',
    lastName: 'Brown',
    email: 'david.brown@greenvalley.com',
    phone: '(555) 456-7890',
    position: 'Quality Manager',
    department: 'Quality',
    employerName: 'Green Valley Manufacturing',
    employerId: '2',
    hireDate: '2023-06-01',
    censusStatus: 'submitted',
    enrollmentStatus: 'enrolled',
    benefits: ['Health Insurance', 'Life Insurance'],
    monthlyPremium: 380,
    dependents: 3
  },
  {
    id: '5',
    firstName: 'Jennifer',
    lastName: 'Smith',
    email: 'jennifer@downtowndental.com',
    phone: '(555) 567-8901',
    position: 'Dental Hygienist',
    department: 'Clinical',
    employerName: 'Downtown Dental Group',
    employerId: '3',
    hireDate: '2023-03-15',
    censusStatus: 'submitted',
    enrollmentStatus: 'declined',
    benefits: [],
    monthlyPremium: 0,
    dependents: 0
  },
  {
    id: '6',
    firstName: 'Robert',
    lastName: 'Williams',
    email: 'robert@sunriseconsulting.com',
    phone: '(555) 678-9012',
    position: 'Senior Consultant',
    department: 'Consulting',
    employerName: 'Sunrise Consulting',
    employerId: '4',
    hireDate: '2022-08-20',
    censusStatus: 'submitted',
    enrollmentStatus: 'enrolled',
    benefits: ['Health Insurance', 'Dental', 'Vision', 'Life Insurance'],
    monthlyPremium: 520,
    dependents: 1
  },
  {
    id: '7',
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria@metrorestaurants.com',
    phone: '(555) 789-0123',
    position: 'Restaurant Manager',
    department: 'Operations',
    employerName: 'Metro Restaurant Group',
    employerId: '5',
    hireDate: '2024-01-10',
    censusStatus: 'in_progress',
    enrollmentStatus: 'pending',
    benefits: [],
    monthlyPremium: 0,
    dependents: 2
  },
  {
    id: '8',
    firstName: 'James',
    lastName: 'Taylor',
    email: 'james@metrorestaurants.com',
    phone: '(555) 890-1234',
    position: 'Kitchen Supervisor',
    department: 'Culinary',
    employerName: 'Metro Restaurant Group',
    employerId: '5',
    hireDate: '2023-09-05',
    censusStatus: 'submitted',
    enrollmentStatus: 'waived',
    benefits: [],
    monthlyPremium: 0,
    dependents: 0
  }
];

export const BrokerEmployeeListPage: React.FC = () => {
  const { user } = useAuth();
  const [employees] = useState<Employee[]>(mockEmployees);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEmployer, setFilterEmployer] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterEnrollment, setFilterEnrollment] = useState('all');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
      case 'enrolled':
        return 'success';
      case 'in_progress':
      case 'pending':
        return 'warning';
      case 'not_started':
      case 'declined':
      case 'waived':
        return 'error';
      default:
        return 'default';
    }
  };

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = 
      employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.employerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesEmployer = filterEmployer === 'all' || employee.employerId === filterEmployer;
    const matchesStatus = filterStatus === 'all' || employee.censusStatus === filterStatus;
    const matchesEnrollment = filterEnrollment === 'all' || employee.enrollmentStatus === filterEnrollment;
    
    return matchesSearch && matchesEmployer && matchesStatus && matchesEnrollment;
  });

  const getStats = () => {
    const total = employees.length;
    const censusSubmitted = employees.filter(e => e.censusStatus === 'submitted').length;
    const enrolled = employees.filter(e => e.enrollmentStatus === 'enrolled').length;
    const pending = employees.filter(e => e.enrollmentStatus === 'pending').length;
    const totalPremium = employees.reduce((sum, e) => sum + e.monthlyPremium, 0);

    return { total, censusSubmitted, enrolled, pending, totalPremium };
  };

  const stats = getStats();

  const getEmployerOptions = () => {
    const uniqueEmployers = Array.from(new Set(employees.map(e => ({ id: e.employerId, name: e.employerName })).map(e => JSON.stringify(e)))).map(e => JSON.parse(e));
    return uniqueEmployers;
  };

  const handleViewDetails = (employee: Employee) => {
    setSelectedEmployee(employee);
    setDetailsOpen(true);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCensusStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted':
        return <CheckCircle color="success" />;
      case 'in_progress':
        return <Warning color="warning" />;
      case 'not_started':
        return <AccessTime color="error" />;
      default:
        return <AccessTime />;
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Employee Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Monitor all employees across your employer accounts and track their benefit enrollment progress
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="primary.main" sx={{ fontWeight: 400 }}>
              {stats.total}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Employees
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main" sx={{ fontWeight: 400 }}>
              {stats.censusSubmitted}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Census Submitted
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="info.main" sx={{ fontWeight: 400 }}>
              {stats.enrolled}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enrolled in Benefits
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main" sx={{ fontWeight: 400 }}>
              {formatCurrency(stats.totalPremium)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Monthly Premiums
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Actions Bar */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search employees..."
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
        
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Employer</InputLabel>
          <Select
            value={filterEmployer}
            onChange={(e) => setFilterEmployer(e.target.value)}
            label="Employer"
          >
            <MenuItem value="all">All Employers</MenuItem>
            {getEmployerOptions().map(employer => (
              <MenuItem key={employer.id} value={employer.id}>
                {employer.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Census Status</InputLabel>
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            label="Census Status"
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="submitted">Submitted</MenuItem>
            <MenuItem value="in_progress">In Progress</MenuItem>
            <MenuItem value="not_started">Not Started</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Enrollment</InputLabel>
          <Select
            value={filterEnrollment}
            onChange={(e) => setFilterEnrollment(e.target.value)}
            label="Enrollment"
          >
            <MenuItem value="all">All Enrollment</MenuItem>
            <MenuItem value="enrolled">Enrolled</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="declined">Declined</MenuItem>
            <MenuItem value="waived">Waived</MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ flexGrow: 1 }} />
        
        <Button
          variant="outlined"
          startIcon={<Download />}
          sx={{ minWidth: 120 }}
        >
          Export
        </Button>
      </Box>

      {/* Employees Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Employee</TableCell>
                <TableCell>Employer</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Position</TableCell>
                <TableCell>Census Status</TableCell>
                <TableCell>Enrollment Status</TableCell>
                <TableCell>Monthly Premium</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                        <Person />
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {employee.firstName} {employee.lastName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {employee.department}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Business sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2">
                        {employee.employerName}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                        <Email sx={{ fontSize: 14, mr: 1 }} />
                        {employee.email}
                      </Typography>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                        <Phone sx={{ fontSize: 14, mr: 1 }} />
                        {employee.phone}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {employee.position}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Hired: {formatDate(employee.hireDate)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {getCensusStatusIcon(employee.censusStatus)}
                      <Chip
                        label={employee.censusStatus.replace('_', ' ').toUpperCase()}
                        color={getStatusColor(employee.censusStatus)}
                        size="small"
                        sx={{ ml: 1, textTransform: 'capitalize' }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={employee.enrollmentStatus.toUpperCase()}
                      color={getStatusColor(employee.enrollmentStatus)}
                      size="small"
                      sx={{ textTransform: 'capitalize' }}
                    />
                    {employee.benefits.length > 0 && (
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {employee.benefits.length} benefit{employee.benefits.length !== 1 ? 's' : ''}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {employee.monthlyPremium > 0 ? formatCurrency(employee.monthlyPremium) : '-'}
                    </Typography>
                    {employee.dependents > 0 && (
                      <Typography variant="body2" color="text.secondary">
                        +{employee.dependents} dependent{employee.dependents !== 1 ? 's' : ''}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" color="primary" onClick={() => handleViewDetails(employee)}>
                      <Visibility />
                    </IconButton>
                    <IconButton size="small" color="primary">
                      <Edit />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {filteredEmployees.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No employees found matching your search criteria.
        </Alert>
      )}

      {/* Employee Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedEmployee?.firstName} {selectedEmployee?.lastName} - Details
        </DialogTitle>
        <DialogContent>
          {selectedEmployee && (
            <Box>
              <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} sx={{ mb: 3 }}>
                <Tab label="Personal Information" />
                <Tab label="Employment Details" />
                <Tab label="Benefits & Enrollment" />
              </Tabs>

              {tabValue === 0 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Personal Information</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Full Name:</strong> {selectedEmployee.firstName} {selectedEmployee.lastName}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Email:</strong> {selectedEmployee.email}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Phone:</strong> {selectedEmployee.phone}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Dependents:</strong> {selectedEmployee.dependents}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Status Overview</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Census Status:</strong> <Chip label={selectedEmployee.censusStatus.replace('_', ' ')} color={getStatusColor(selectedEmployee.censusStatus)} size="small" />
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Enrollment Status:</strong> <Chip label={selectedEmployee.enrollmentStatus} color={getStatusColor(selectedEmployee.enrollmentStatus)} size="small" />
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Monthly Premium:</strong> {selectedEmployee.monthlyPremium > 0 ? formatCurrency(selectedEmployee.monthlyPremium) : 'N/A'}
                    </Typography>
                  </Grid>
                </Grid>
              )}

              {tabValue === 1 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Employment Information</Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Employer:</strong> {selectedEmployee.employerName}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Position:</strong> {selectedEmployee.position}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Department:</strong> {selectedEmployee.department}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Hire Date:</strong> {formatDate(selectedEmployee.hireDate)}
                    </Typography>
                  </Grid>
                </Grid>
              )}

              {tabValue === 2 && (
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>Enrolled Benefits</Typography>
                    {selectedEmployee.benefits.length > 0 ? (
                      <List>
                        {selectedEmployee.benefits.map((benefit, index) => (
                          <ListItem key={index}>
                            <ListItemIcon>
                              <LocalHospital color="primary" />
                            </ListItemIcon>
                            <ListItemText primary={benefit} />
                          </ListItem>
                        ))}
                      </List>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        No benefits enrolled
                      </Typography>
                    )}
                  </Grid>
                </Grid>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsOpen(false)}>Close</Button>
          <Button variant="contained" startIcon={<Edit />}>
            Edit Employee
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BrokerEmployeeListPage;