import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Alert,
  FormControl,
  InputLabel,
  Select,
  Tabs,
  Tab,
  Avatar,
  LinearProgress
} from '@mui/material';
import {
  Business,
  Add,
  Search,
  FilterList,
  MoreVert,
  Edit,
  Delete,
  Visibility,
  Download,
  People,
  Assessment,
  CheckCircle,
  Warning,
  Error
} from '@mui/icons-material';

interface Employer {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  employeeCount: number;
  status: 'active' | 'pending' | 'suspended';
  industry: string;
  setupProgress: number;
  lastActivity: string;
  location: string;
}

const mockEmployers: Employer[] = [
  {
    id: '1',
    companyName: 'TechStartup Solutions',
    contactPerson: 'David Thompson',
    email: 'david.thompson@techstartup.io',
    phone: '+1 (555) 123-4567',
    employeeCount: 45,
    status: 'active',
    industry: 'Technology',
    setupProgress: 100,
    lastActivity: '2024-01-15',
    location: 'San Francisco, CA'
  },
  {
    id: '2',
    companyName: 'GreenTech Solutions',
    contactPerson: 'Robert Garcia',
    email: 'robert.garcia@greentechsolutions.com',
    phone: '+1 (555) 234-5678',
    employeeCount: 78,
    status: 'active',
    industry: 'Clean Energy',
    setupProgress: 100,
    lastActivity: '2024-01-14',
    location: 'Austin, TX'
  },
  {
    id: '3',
    companyName: 'Healthcare Plus',
    contactPerson: 'Maria Rodriguez',
    email: 'maria.rodriguez@healthcareplus.org',
    phone: '+1 (555) 345-6789',
    employeeCount: 156,
    status: 'active',
    industry: 'Healthcare',
    setupProgress: 85,
    lastActivity: '2024-01-13',
    location: 'Denver, CO'
  },
  {
    id: '4',
    companyName: 'Innovative LLC',
    contactPerson: 'James Williams',
    email: 'james.williams@innovativellc.com',
    phone: '+1 (555) 456-7890',
    employeeCount: 23,
    status: 'pending',
    industry: 'Consulting',
    setupProgress: 60,
    lastActivity: '2024-01-12',
    location: 'Chicago, IL'
  },
  {
    id: '5',
    companyName: 'Manufacturing Corp',
    contactPerson: 'Sarah Wilson',
    email: 'sarah.wilson@manufacturingcorp.com',
    phone: '+1 (555) 567-8901',
    employeeCount: 234,
    status: 'suspended',
    industry: 'Manufacturing',
    setupProgress: 100,
    lastActivity: '2024-01-08',
    location: 'Detroit, MI'
  }
];

export const EmployerListPage: React.FC = () => {
  const [employers] = useState<Employer[]>(mockEmployers);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTab, setSelectedTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedEmployer, setSelectedEmployer] = useState<Employer | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'pending': return 'warning';
      case 'suspended': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string): React.ReactElement => {
    switch (status) {
      case 'active': return <CheckCircle />;
      case 'pending': return <Warning />;
      case 'suspended': return <Error />;
      default: return <CheckCircle />;
    }
  };

  const filteredEmployers = employers.filter(employer => {
    const matchesSearch = employer.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employer.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || employer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, employer: Employer) => {
    setAnchorEl(event.currentTarget);
    setSelectedEmployer(employer);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedEmployer(null);
  };

  const getEmployerStats = () => {
    const total = employers.length;
    const active = employers.filter(e => e.status === 'active').length;
    const pending = employers.filter(e => e.status === 'pending').length;
    const totalEmployees = employers.reduce((sum, e) => sum + e.employeeCount, 0);
    
    return { total, active, pending, totalEmployees };
  };

  const stats = getEmployerStats();

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
            Employer Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage and monitor all employers in your network
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          size="large"
        >
          Add New Employer
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                  <Business />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    {stats.total}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Employers
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: 'success.main', mr: 2 }}>
                  <CheckCircle />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    {stats.active}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: 'warning.main', mr: 2 }}>
                  <Warning />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    {stats.pending}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pending Setup
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: 'info.main', mr: 2 }}>
                  <People />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    {stats.totalEmployees.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Employees
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search employers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Status Filter</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  label="Status Filter"
                >
                  <MenuItem value="all">All Statuses</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="suspended">Suspended</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={5} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button variant="outlined" startIcon={<FilterList />}>
                More Filters
              </Button>
              <Button variant="outlined" startIcon={<Download />}>
                Export List
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Employers Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Employers ({filteredEmployers.length})
          </Typography>
          
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Company</TableCell>
                  <TableCell>Contact Person</TableCell>
                  <TableCell>Industry</TableCell>
                  <TableCell>Employees</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Setup Progress</TableCell>
                  <TableCell>Last Activity</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredEmployers.map((employer) => (
                  <TableRow key={employer.id} hover>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {employer.companyName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {employer.location}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2">
                          {employer.contactPerson}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {employer.email}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={employer.industry} 
                        size="small" 
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <People sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2">
                          {employer.employeeCount}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={employer.status}
                        size="small"
                        color={getStatusColor(employer.status) as any}
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 120 }}>
                        <LinearProgress
                          variant="determinate"
                          value={employer.setupProgress}
                          sx={{ flexGrow: 1, height: 6, borderRadius: 3 }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          {employer.setupProgress}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(employer.lastActivity).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuClick(e, employer)}
                      >
                        <MoreVert />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {filteredEmployers.length === 0 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              No employers found matching your search criteria.
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>
          <Visibility sx={{ mr: 1 }} />
          View Details
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <Edit sx={{ mr: 1 }} />
          Edit Employer
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <Assessment sx={{ mr: 1 }} />
          View Reports
        </MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} />
          Suspend Employer
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default EmployerListPage;