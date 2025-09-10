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
  MenuItem
} from '@mui/material';
import {
  Add,
  Search,
  Download,
  Edit,
  Delete,
  Email,
  Phone,
  FilterList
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
  hireDate: string;
  censusStatus: 'not_started' | 'in_progress' | 'submitted';
  enrollmentStatus: 'pending' | 'enrolled' | 'declined';
}

const mockEmployees: Employee[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    phone: '(555) 123-4567',
    position: 'Software Engineer',
    department: 'Engineering',
    hireDate: '2023-01-15',
    censusStatus: 'submitted',
    enrollmentStatus: 'enrolled'
  },
  {
    id: '2',
    firstName: 'Mike',
    lastName: 'Chen',
    email: 'mike.chen@company.com',
    phone: '(555) 234-5678',
    position: 'Product Manager',
    department: 'Product',
    hireDate: '2022-11-20',
    censusStatus: 'in_progress',
    enrollmentStatus: 'pending'
  },
  {
    id: '3',
    firstName: 'Lisa',
    lastName: 'Wang',
    email: 'lisa.wang@company.com',
    phone: '(555) 345-6789',
    position: 'Designer',
    department: 'Design',
    hireDate: '2024-02-10',
    censusStatus: 'not_started',
    enrollmentStatus: 'pending'
  },
  {
    id: '4',
    firstName: 'David',
    lastName: 'Brown',
    email: 'david.brown@company.com',
    phone: '(555) 456-7890',
    position: 'Sales Manager',
    department: 'Sales',
    hireDate: '2023-06-01',
    censusStatus: 'submitted',
    enrollmentStatus: 'enrolled'
  }
];

export const EmployeesPage: React.FC = () => {
  const { user } = useAuth();
  const [employees] = useState<Employee[]>(mockEmployees);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [addEmployeeOpen, setAddEmployeeOpen] = useState(false);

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
      employee.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || employee.censusStatus === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const getStats = () => {
    const total = employees.length;
    const submitted = employees.filter(e => e.censusStatus === 'submitted').length;
    const inProgress = employees.filter(e => e.censusStatus === 'in_progress').length;
    const notStarted = employees.filter(e => e.censusStatus === 'not_started').length;

    return { total, submitted, inProgress, notStarted };
  };

  const stats = getStats();

  return (
    <Box sx={{ p: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Employee Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your company's employees and track their benefit enrollment progress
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
              {stats.submitted}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Census Submitted
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="warning.main" sx={{ fontWeight: 400 }}>
              {stats.inProgress}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              In Progress
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="error.main" sx={{ fontWeight: 400 }}>
              {stats.notStarted}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Not Started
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
          <InputLabel>Filter by Status</InputLabel>
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            label="Filter by Status"
            startAdornment={<FilterList sx={{ mr: 1 }} />}
          >
            <MenuItem value="all">All Employees</MenuItem>
            <MenuItem value="submitted">Census Submitted</MenuItem>
            <MenuItem value="in_progress">In Progress</MenuItem>
            <MenuItem value="not_started">Not Started</MenuItem>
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
        
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setAddEmployeeOpen(true)}
          sx={{ minWidth: 140 }}
        >
          Add Employee
        </Button>
      </Box>

      {/* Employees Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Employee</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Hire Date</TableCell>
                <TableCell>Census Status</TableCell>
                <TableCell>Enrollment Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id} hover>
                  <TableCell>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {employee.firstName} {employee.lastName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {employee.position}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                        <Email sx={{ fontSize: 16, mr: 1 }} />
                        {employee.email}
                      </Typography>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                        <Phone sx={{ fontSize: 16, mr: 1 }} />
                        {employee.phone}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell>{new Date(employee.hireDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Chip
                      label={employee.censusStatus.replace('_', ' ').toUpperCase()}
                      color={getStatusColor(employee.censusStatus)}
                      size="small"
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={employee.enrollmentStatus.toUpperCase()}
                      color={getStatusColor(employee.enrollmentStatus)}
                      size="small"
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" color="primary">
                      <Edit />
                    </IconButton>
                    <IconButton size="small" color="error">
                      <Delete />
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

      {/* Add Employee Dialog */}
      <Dialog open={addEmployeeOpen} onClose={() => setAddEmployeeOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Employee</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            This feature will be available in a future release. For now, employees can be added through the employee census process.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddEmployeeOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EmployeesPage;