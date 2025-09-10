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
  ListItemAvatar
} from '@mui/material';
import {
  Add,
  Search,
  Download,
  Edit,
  Visibility,
  Business,
  People,
  Email,
  Phone,
  FilterList,
  TrendingUp,
  Warning,
  CheckCircle,
  AccessTime
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface Employer {
  id: string;
  companyName: string;
  contactPersonName: string;
  contactPersonTitle: string;
  email: string;
  phone: string;
  companySize: string;
  industry: string;
  location: string;
  employeeCount: number;
  status: 'active' | 'pending' | 'inactive';
  setupStatus: 'complete' | 'partial' | 'not_started';
  enrollmentDeadline: string;
  totalPremium: number;
  createdAt: string;
  lastActivity: string;
}

const mockEmployers: Employer[] = [
  {
    id: '1',
    companyName: 'TechCorp Solutions',
    contactPersonName: 'Sarah Johnson',
    contactPersonTitle: 'HR Director',
    email: 'sarah@techcorp.com',
    phone: '(555) 123-4567',
    companySize: '50-100',
    industry: 'Technology',
    location: 'San Francisco, CA',
    employeeCount: 75,
    status: 'active',
    setupStatus: 'complete',
    enrollmentDeadline: '2024-12-15',
    totalPremium: 45000,
    createdAt: '2024-01-15',
    lastActivity: '2024-12-08'
  },
  {
    id: '2',
    companyName: 'Green Valley Manufacturing',
    contactPersonName: 'Mike Chen',
    contactPersonTitle: 'Operations Manager',
    email: 'mike@greenvalley.com',
    phone: '(555) 234-5678',
    companySize: '100-250',
    industry: 'Manufacturing',
    location: 'Austin, TX',
    employeeCount: 150,
    status: 'active',
    setupStatus: 'partial',
    enrollmentDeadline: '2024-12-20',
    totalPremium: 82500,
    createdAt: '2024-02-10',
    lastActivity: '2024-12-05'
  },
  {
    id: '3',
    companyName: 'Downtown Dental Group',
    contactPersonName: 'Lisa Wang',
    contactPersonTitle: 'Practice Manager',
    email: 'lisa@downtowndental.com',
    phone: '(555) 345-6789',
    companySize: '10-25',
    industry: 'Healthcare',
    location: 'Seattle, WA',
    employeeCount: 18,
    status: 'pending',
    setupStatus: 'not_started',
    enrollmentDeadline: '2024-12-31',
    totalPremium: 12600,
    createdAt: '2024-11-20',
    lastActivity: '2024-11-25'
  },
  {
    id: '4',
    companyName: 'Sunrise Consulting',
    contactPersonName: 'David Brown',
    contactPersonTitle: 'CEO',
    email: 'david@sunriseconsulting.com',
    phone: '(555) 456-7890',
    companySize: '25-50',
    industry: 'Consulting',
    location: 'Denver, CO',
    employeeCount: 32,
    status: 'active',
    setupStatus: 'complete',
    enrollmentDeadline: '2024-12-10',
    totalPremium: 28800,
    createdAt: '2024-03-01',
    lastActivity: '2024-12-07'
  },
  {
    id: '5',
    companyName: 'Metro Restaurant Group',
    contactPersonName: 'Jennifer Smith',
    contactPersonTitle: 'HR Manager',
    email: 'jennifer@metrorestaurants.com',
    phone: '(555) 567-8901',
    companySize: '250-500',
    industry: 'Hospitality',
    location: 'Miami, FL',
    employeeCount: 320,
    status: 'active',
    setupStatus: 'complete',
    enrollmentDeadline: '2024-12-05',
    totalPremium: 156000,
    createdAt: '2024-01-05',
    lastActivity: '2024-12-09'
  }
];

export const BrokerEmployerListPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [employers] = useState<Employer[]>(mockEmployers);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSize, setFilterSize] = useState('all');
  const [selectedEmployer, setSelectedEmployer] = useState<Employer | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'complete':
        return 'success';
      case 'pending':
      case 'partial':
        return 'warning';
      case 'inactive':
      case 'not_started':
        return 'error';
      default:
        return 'default';
    }
  };

  const filteredEmployers = employers.filter(employer => {
    const matchesSearch = 
      employer.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employer.contactPersonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employer.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employer.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || employer.status === filterStatus;
    const matchesSize = filterSize === 'all' || employer.companySize === filterSize;
    
    return matchesSearch && matchesStatus && matchesSize;
  });

  const getStats = () => {
    const total = employers.length;
    const active = employers.filter(e => e.status === 'active').length;
    const pending = employers.filter(e => e.status === 'pending').length;
    const totalEmployees = employers.reduce((sum, e) => sum + e.employeeCount, 0);
    const totalPremium = employers.reduce((sum, e) => sum + e.totalPremium, 0);

    return { total, active, pending, totalEmployees, totalPremium };
  };

  const stats = getStats();

  const handleViewDetails = (employer: Employer) => {
    setSelectedEmployer(employer);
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

  const getSetupStatusIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle color="success" />;
      case 'partial':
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
          Employer Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage all employer accounts and monitor their benefit enrollment progress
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
              Total Employers
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main" sx={{ fontWeight: 400 }}>
              {stats.active}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Active Accounts
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="info.main" sx={{ fontWeight: 400 }}>
              {stats.totalEmployees.toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Employees
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ textAlign: 'center', p: 2 }}>
            <Typography variant="h3" color="success.main" sx={{ fontWeight: 400 }}>
              {formatCurrency(stats.totalPremium)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Monthly Premium Volume
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Actions Bar */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search employers..."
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
        
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            label="Status"
            startAdornment={<FilterList sx={{ mr: 1 }} />}
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Company Size</InputLabel>
          <Select
            value={filterSize}
            onChange={(e) => setFilterSize(e.target.value)}
            label="Company Size"
          >
            <MenuItem value="all">All Sizes</MenuItem>
            <MenuItem value="1-10">1-10</MenuItem>
            <MenuItem value="10-25">10-25</MenuItem>
            <MenuItem value="25-50">25-50</MenuItem>
            <MenuItem value="50-100">50-100</MenuItem>
            <MenuItem value="100-250">100-250</MenuItem>
            <MenuItem value="250-500">250-500</MenuItem>
            <MenuItem value="500+">500+</MenuItem>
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
          onClick={() => navigate('/employers/create')}
          sx={{ minWidth: 140 }}
        >
          Add Employer
        </Button>
      </Box>

      {/* Employers Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Company</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Employees</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Setup Progress</TableCell>
                <TableCell>Monthly Premium</TableCell>
                <TableCell>Last Activity</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEmployers.map((employer) => (
                <TableRow key={employer.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                        <Business />
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {employer.companyName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {employer.industry} • {employer.location}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {employer.contactPersonName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {employer.contactPersonTitle}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                        <Email sx={{ fontSize: 14, mr: 0.5 }} />
                        {employer.email}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <People sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {employer.employeeCount}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {employer.companySize}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={employer.status.toUpperCase()}
                      color={getStatusColor(employer.status)}
                      size="small"
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {getSetupStatusIcon(employer.setupStatus)}
                      <Typography variant="body2" sx={{ ml: 1, textTransform: 'capitalize' }}>
                        {employer.setupStatus.replace('_', ' ')}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {formatCurrency(employer.totalPremium)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {formatDate(employer.lastActivity)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" color="primary" onClick={() => handleViewDetails(employer)}>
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

      {filteredEmployers.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No employers found matching your search criteria.
        </Alert>
      )}

      {/* Employer Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedEmployer?.companyName} - Details
        </DialogTitle>
        <DialogContent>
          {selectedEmployer && (
            <Box>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Company Information</Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Industry:</strong> {selectedEmployer.industry}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Location:</strong> {selectedEmployer.location}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Company Size:</strong> {selectedEmployer.companySize}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Employee Count:</strong> {selectedEmployer.employeeCount}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Created:</strong> {formatDate(selectedEmployer.createdAt)}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Contact Information</Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Contact Person:</strong> {selectedEmployer.contactPersonName}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Title:</strong> {selectedEmployer.contactPersonTitle}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Email:</strong> {selectedEmployer.email}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Phone:</strong> {selectedEmployer.phone}
                  </Typography>
                </Grid>
              </Grid>
              
              <Divider sx={{ my: 2 }} />
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Account Status</Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Status:</strong> <Chip label={selectedEmployer.status} color={getStatusColor(selectedEmployer.status)} size="small" />
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Setup Progress:</strong> <Chip label={selectedEmployer.setupStatus.replace('_', ' ')} color={getStatusColor(selectedEmployer.setupStatus)} size="small" />
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Last Activity:</strong> {formatDate(selectedEmployer.lastActivity)}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Financial Summary</Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Monthly Premium:</strong> {formatCurrency(selectedEmployer.totalPremium)}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Annual Premium:</strong> {formatCurrency(selectedEmployer.totalPremium * 12)}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Enrollment Deadline:</strong> {formatDate(selectedEmployer.enrollmentDeadline)}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsOpen(false)}>Close</Button>
          <Button variant="contained" startIcon={<Edit />}>
            Edit Employer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BrokerEmployerListPage;