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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Tabs,
  Tab,
  Alert,
  LinearProgress,
  Avatar,
  IconButton,
  Menu,
  MenuList,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  Download,
  Visibility,
  Share,
  Email,
  Print,
  CheckCircle,
  Warning,
  Error,
  People,
  Assignment,
  TrendingUp,
  FilterList,
  DateRange,
  MoreVert
} from '@mui/icons-material';

interface CensusEmployee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  position: string;
  hireDate: string;
  censusStatus: 'completed' | 'pending' | 'overdue';
  lastUpdated: string;
  completionRate: number;
}

interface DepartmentSummary {
  department: string;
  totalEmployees: number;
  completed: number;
  pending: number;
  overdue: number;
  completionRate: number;
}

const mockEmployees: CensusEmployee[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@company.com',
    department: 'Engineering',
    position: 'Software Developer',
    hireDate: '2022-03-15',
    censusStatus: 'completed',
    lastUpdated: '2024-01-20T10:30:00',
    completionRate: 100
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    department: 'Marketing',
    position: 'Marketing Manager',
    hireDate: '2021-08-10',
    censusStatus: 'completed',
    lastUpdated: '2024-01-19T14:20:00',
    completionRate: 100
  },
  {
    id: '3',
    firstName: 'Mike',
    lastName: 'Wilson',
    email: 'mike.wilson@company.com',
    department: 'Sales',
    position: 'Sales Representative',
    hireDate: '2023-01-20',
    censusStatus: 'pending',
    lastUpdated: '2024-01-18T09:15:00',
    completionRate: 75
  },
  {
    id: '4',
    firstName: 'Lisa',
    lastName: 'Davis',
    email: 'lisa.davis@company.com',
    department: 'HR',
    position: 'HR Specialist',
    hireDate: '2020-11-05',
    censusStatus: 'overdue',
    lastUpdated: '2024-01-15T16:45:00',
    completionRate: 45
  },
  {
    id: '5',
    firstName: 'Robert',
    lastName: 'Brown',
    email: 'robert.brown@company.com',
    department: 'Engineering',
    position: 'Senior Developer',
    hireDate: '2019-06-12',
    censusStatus: 'completed',
    lastUpdated: '2024-01-20T11:30:00',
    completionRate: 100
  }
];

const departmentSummaries: DepartmentSummary[] = [
  {
    department: 'Engineering',
    totalEmployees: 15,
    completed: 12,
    pending: 2,
    overdue: 1,
    completionRate: 80
  },
  {
    department: 'Marketing',
    totalEmployees: 8,
    completed: 7,
    pending: 1,
    overdue: 0,
    completionRate: 88
  },
  {
    department: 'Sales',
    totalEmployees: 12,
    completed: 9,
    pending: 2,
    overdue: 1,
    completionRate: 75
  },
  {
    department: 'HR',
    totalEmployees: 5,
    completed: 3,
    pending: 1,
    overdue: 1,
    completionRate: 60
  },
  {
    department: 'Finance',
    totalEmployees: 6,
    completed: 6,
    pending: 0,
    overdue: 0,
    completionRate: 100
  }
];

export const CensusReportsPage: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'overdue': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle />;
      case 'pending': return <Warning />;
      case 'overdue': return <Error />;
      default: return <Assignment />;
    }
  };

  const filteredEmployees = mockEmployees.filter(employee => {
    const matchesStatus = statusFilter === 'all' || employee.censusStatus === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || employee.department === departmentFilter;
    return matchesStatus && matchesDepartment;
  });

  const getTotalStats = () => {
    const total = mockEmployees.length;
    const completed = mockEmployees.filter(e => e.censusStatus === 'completed').length;
    const pending = mockEmployees.filter(e => e.censusStatus === 'pending').length;
    const overdue = mockEmployees.filter(e => e.censusStatus === 'overdue').length;
    const completionRate = Math.round((completed / total) * 100);
    
    return { total, completed, pending, overdue, completionRate };
  };

  const stats = getTotalStats();

  const renderEmployeeTable = () => (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Employee</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Position</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Completion Rate</TableCell>
            <TableCell>Last Updated</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredEmployees.map((employee) => (
            <TableRow key={employee.id}>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                    {employee.firstName[0]}{employee.lastName[0]}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2">
                      {employee.firstName} {employee.lastName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {employee.email}
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Chip label={employee.department} size="small" variant="outlined" />
              </TableCell>
              <TableCell>{employee.position}</TableCell>
              <TableCell>
                <Chip
                  icon={getStatusIcon(employee.censusStatus)}
                  label={employee.censusStatus}
                  color={getStatusColor(employee.censusStatus) as any}
                  size="small"
                  sx={{ textTransform: 'capitalize' }}
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LinearProgress
                    variant="determinate"
                    value={employee.completionRate}
                    sx={{ width: 80, height: 8, borderRadius: 4 }}
                    color={employee.completionRate === 100 ? 'success' : employee.completionRate > 75 ? 'warning' : 'error'}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {employee.completionRate}%
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Typography variant="body2">
                  {new Date(employee.lastUpdated).toLocaleDateString()}
                </Typography>
              </TableCell>
              <TableCell>
                <IconButton size="small" color="primary">
                  <Visibility />
                </IconButton>
                <IconButton size="small">
                  <Email />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const renderDepartmentSummary = () => (
    <Grid container spacing={3}>
      {departmentSummaries.map((dept) => (
        <Grid item xs={12} md={6} lg={4} key={dept.department}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                {dept.department}
              </Typography>
              
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Total</Typography>
                  <Typography variant="h4">{dept.totalEmployees}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Completion Rate</Typography>
                  <Typography variant="h4" color="primary.main">{dept.completionRate}%</Typography>
                </Grid>
              </Grid>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Chip icon={<CheckCircle />} label={`${dept.completed} Completed`} color="success" size="small" />
                <Chip icon={<Warning />} label={`${dept.pending} Pending`} color="warning" size="small" />
                <Chip icon={<Error />} label={`${dept.overdue} Overdue`} color="error" size="small" />
              </Box>
              
              <LinearProgress
                variant="determinate"
                value={dept.completionRate}
                sx={{ height: 8, borderRadius: 4, mt: 2 }}
                color={dept.completionRate === 100 ? 'success' : dept.completionRate > 80 ? 'info' : 'warning'}
              />
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
            Census Reports
          </Typography>
          <Typography variant="body1" color="text.secondary">
            View and generate census reports for your organization
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<FilterList />}>
            Advanced Filters
          </Button>
          <Button variant="outlined" startIcon={<Download />}>
            Export Report
          </Button>
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
            <MoreVert />
          </IconButton>
        </Box>
      </Box>

      {/* Stats Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                  <People />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    {stats.total}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Employees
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
                    {stats.completed}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Completed Census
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
                    Pending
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
                  <TrendingUp />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: 'primary.main' }}>
                    {stats.completionRate}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Completion Rate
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
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Status Filter</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  label="Status Filter"
                >
                  <MenuItem value="all">All Statuses</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="overdue">Overdue</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Department Filter</InputLabel>
                <Select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  label="Department Filter"
                >
                  <MenuItem value="all">All Departments</MenuItem>
                  {departmentSummaries.map((dept) => (
                    <MenuItem key={dept.department} value={dept.department}>
                      {dept.department}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Start Date"
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="End Date"
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Content Tabs */}
      <Card>
        <CardContent>
          <Tabs value={selectedTab} onChange={(e, newValue) => setSelectedTab(newValue)} sx={{ mb: 3 }}>
            <Tab label="Employee Details" />
            <Tab label="Department Summary" />
          </Tabs>

          {selectedTab === 0 && (
            <Box>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Employee Census Status ({filteredEmployees.length})
              </Typography>
              {renderEmployeeTable()}
              
              {filteredEmployees.length === 0 && (
                <Alert severity="info" sx={{ mt: 2 }}>
                  No employees found matching your filter criteria.
                </Alert>
              )}
            </Box>
          )}

          {selectedTab === 1 && (
            <Box>
              <Typography variant="h6" sx={{ mb: 3 }}>
                Department Summary
              </Typography>
              {renderDepartmentSummary()}
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Actions Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuList>
          <MenuItem>
            <ListItemIcon><Download /></ListItemIcon>
            <ListItemText>Download PDF</ListItemText>
          </MenuItem>
          <MenuItem>
            <ListItemIcon><Email /></ListItemIcon>
            <ListItemText>Email Report</ListItemText>
          </MenuItem>
          <MenuItem>
            <ListItemIcon><Print /></ListItemIcon>
            <ListItemText>Print Report</ListItemText>
          </MenuItem>
          <MenuItem>
            <ListItemIcon><Share /></ListItemIcon>
            <ListItemText>Share Report</ListItemText>
          </MenuItem>
        </MenuList>
      </Menu>
    </Box>
  );
};

export default CensusReportsPage;