import React, { useState, useMemo, useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  InputAdornment,
  Chip,
  IconButton,
  Button,
  Stack,
  Divider,
  TableSortLabel,
  Tooltip,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import {
  Search,
  Download,
  Clear,
  FilterList,
  Person,
  Business,
  Group,
  TrendingUp,
  People as PeopleIcon
} from '@mui/icons-material';
import { Employee, EmploymentStatus, EmploymentType, EmployeeFilters } from '../../types/employee';
import { mockEmployees, mockDepartments, mockLocations } from '../../data/mockEmployees';

interface CensusRow {
  id: string;
  employeeId: string;
  fullName: string;
  department: string;
  jobTitle: string;
  hireDate: string;
  employmentStatus: EmploymentStatus;
  employmentType: EmploymentType;
  salary: number;
  location: string;
  dependentCount: number;
  benefitElectionCount: number;
  email: string;
  phone?: string;
}

interface CensusSummary {
  totalEmployees: number;
  activeEmployees: number;
  totalDependents: number;
  averageSalary: number;
  departmentBreakdown: { [key: string]: number };
  benefitParticipation: number;
}

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

export const EmployeeCensus: React.FC = () => {
  const [filters, setFilters] = useState<EmployeeFilters>({});
  const [sortField, setSortField] = useState<keyof CensusRow>('fullName');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [showFilters, setShowFilters] = useState(false);

  // Transform employees to census rows
  const censusData = useMemo((): CensusRow[] => {
    return mockEmployees.map(emp => ({
      id: emp.id,
      employeeId: emp.employeeId,
      fullName: `${emp.lastName}, ${emp.firstName}`,
      department: emp.department,
      jobTitle: emp.jobTitle,
      hireDate: emp.hireDate,
      employmentStatus: emp.employmentStatus,
      employmentType: emp.employmentType,
      salary: emp.salary || 0,
      location: emp.location,
      dependentCount: emp.dependents.length,
      benefitElectionCount: emp.benefitElections?.length || 0,
      email: emp.contactInfo.email,
      phone: emp.contactInfo.phone
    }));
  }, []);

  // Filter data
  const filteredData = useMemo(() => {
    let result = [...censusData];

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(row => 
        row.fullName.toLowerCase().includes(query) ||
        row.employeeId.toLowerCase().includes(query) ||
        row.email.toLowerCase().includes(query) ||
        row.jobTitle.toLowerCase().includes(query) ||
        row.department.toLowerCase().includes(query)
      );
    }

    if (filters.department) {
      result = result.filter(row => row.department === filters.department);
    }

    if (filters.location) {
      result = result.filter(row => row.location === filters.location);
    }

    if (filters.employmentStatus) {
      result = result.filter(row => row.employmentStatus === filters.employmentStatus);
    }

    if (filters.employmentType) {
      result = result.filter(row => row.employmentType === filters.employmentType);
    }

    // Sort data
    result.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      let comparison = 0;
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue);
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
      }
      
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [censusData, filters, sortField, sortDirection]);

  // Calculate summary statistics
  const summary = useMemo((): CensusSummary => {
    const activeEmployees = filteredData.filter(emp => emp.employmentStatus === EmploymentStatus.ACTIVE);
    const totalSalary = activeEmployees.reduce((sum, emp) => sum + emp.salary, 0);
    const departmentBreakdown = filteredData.reduce((acc, emp) => {
      acc[emp.department] = (acc[emp.department] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });
    
    const employeesWithBenefits = filteredData.filter(emp => emp.benefitElectionCount > 0);

    return {
      totalEmployees: filteredData.length,
      activeEmployees: activeEmployees.length,
      totalDependents: filteredData.reduce((sum, emp) => sum + emp.dependentCount, 0),
      averageSalary: activeEmployees.length > 0 ? totalSalary / activeEmployees.length : 0,
      departmentBreakdown,
      benefitParticipation: filteredData.length > 0 ? (employeesWithBenefits.length / filteredData.length) * 100 : 0
    };
  }, [filteredData]);

  // Pagination
  const paginatedData = useMemo(() => {
    const startIndex = currentPage * rowsPerPage;
    return filteredData.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredData, currentPage, rowsPerPage]);

  const handleSort = (field: keyof CensusRow) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleFilterChange = useCallback((key: keyof EmployeeFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(0);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({});
    setCurrentPage(0);
  }, []);

  const handleExport = () => {
    // Create CSV export
    const headers = ['Employee ID', 'Full Name', 'Department', 'Job Title', 'Hire Date', 'Status', 'Type', 'Salary', 'Location', 'Dependents', 'Benefits', 'Email', 'Phone'];
    const csvContent = [
      headers.join(','),
      ...filteredData.map(row => [
        row.employeeId,
        `"${row.fullName}"`,
        row.department,
        `"${row.jobTitle}"`,
        row.hireDate,
        row.employmentStatus,
        row.employmentType,
        row.salary,
        row.location,
        row.dependentCount,
        row.benefitElectionCount,
        row.email,
        row.phone || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `employee-census-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: EmploymentStatus) => {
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const activeFilterCount = Object.keys(filters).filter(key => filters[key as keyof EmployeeFilters]).length;

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Employee Census
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Comprehensive view of employee demographics and statistics
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            onClick={handleExport}
          >
            Export CSV
          </Button>
        </Stack>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <PeopleIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Box>
                  <Typography variant="h5">{summary.totalEmployees}</Typography>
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
                <TrendingUp sx={{ mr: 1, color: 'success.main' }} />
                <Box>
                  <Typography variant="h5">{summary.activeEmployees}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Employees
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
                <Group sx={{ mr: 1, color: 'secondary.main' }} />
                <Box>
                  <Typography variant="h5">{summary.totalDependents}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Dependents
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
                <Business sx={{ mr: 1, color: 'warning.main' }} />
                <Box>
                  <Typography variant="h5">{formatCurrency(summary.averageSalary)}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Average Salary
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search and Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack spacing={2}>
          <TextField
            fullWidth
            placeholder="Search employees by name, ID, email, or department..."
            value={filters.searchQuery || ''}
            onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
              endAdornment: filters.searchQuery && (
                <InputAdornment position="end">
                  <IconButton onClick={() => handleFilterChange('searchQuery', '')}>
                    <Clear />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button
              variant="outlined"
              startIcon={<FilterList />}
              onClick={() => setShowFilters(!showFilters)}
            >
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </Button>
            {activeFilterCount > 0 && (
              <Button
                variant="text"
                startIcon={<Clear />}
                onClick={handleClearFilters}
                size="small"
              >
                Clear All Filters
              </Button>
            )}
          </Box>

          {showFilters && (
            <Box>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Department</InputLabel>
                    <Select
                      value={filters.department || ''}
                      onChange={(e) => handleFilterChange('department', e.target.value)}
                      label="Department"
                    >
                      <MenuItem value="">All Departments</MenuItem>
                      {mockDepartments.map(dept => (
                        <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Location</InputLabel>
                    <Select
                      value={filters.location || ''}
                      onChange={(e) => handleFilterChange('location', e.target.value)}
                      label="Location"
                    >
                      <MenuItem value="">All Locations</MenuItem>
                      {mockLocations.map(location => (
                        <MenuItem key={location} value={location}>{location}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Employment Status</InputLabel>
                    <Select
                      value={filters.employmentStatus || ''}
                      onChange={(e) => handleFilterChange('employmentStatus', e.target.value)}
                      label="Employment Status"
                    >
                      <MenuItem value="">All Statuses</MenuItem>
                      {Object.values(EmploymentStatus).map(status => (
                        <MenuItem key={status} value={status}>
                          {status.replace('_', ' ').toUpperCase()}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Employment Type</InputLabel>
                    <Select
                      value={filters.employmentType || ''}
                      onChange={(e) => handleFilterChange('employmentType', e.target.value)}
                      label="Employment Type"
                    >
                      <MenuItem value="">All Types</MenuItem>
                      {Object.values(EmploymentType).map(type => (
                        <MenuItem key={type} value={type}>
                          {type.replace('_', ' ').toUpperCase()}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Box>
          )}
        </Stack>
      </Paper>

      {/* Census Table */}
      <Paper sx={{ mb: 3 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'employeeId'}
                    direction={sortDirection}
                    onClick={() => handleSort('employeeId')}
                  >
                    Employee ID
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'fullName'}
                    direction={sortDirection}
                    onClick={() => handleSort('fullName')}
                  >
                    Full Name
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'department'}
                    direction={sortDirection}
                    onClick={() => handleSort('department')}
                  >
                    Department
                  </TableSortLabel>
                </TableCell>
                <TableCell>Job Title</TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'hireDate'}
                    direction={sortDirection}
                    onClick={() => handleSort('hireDate')}
                  >
                    Hire Date
                  </TableSortLabel>
                </TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'salary'}
                    direction={sortDirection}
                    onClick={() => handleSort('salary')}
                  >
                    Salary
                  </TableSortLabel>
                </TableCell>
                <TableCell>Location</TableCell>
                <TableCell align="center">Dependents</TableCell>
                <TableCell align="center">Benefits</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.employeeId}</TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" fontWeight={500}>
                        {row.fullName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {row.email}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{row.department}</TableCell>
                  <TableCell>{row.jobTitle}</TableCell>
                  <TableCell>{new Date(row.hireDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.employmentStatus.replace('_', ' ')}
                      size="small"
                      color={getStatusColor(row.employmentStatus) as any}
                    />
                  </TableCell>
                  <TableCell>
                    {row.employmentType.replace('_', ' ').toUpperCase()}
                  </TableCell>
                  <TableCell>{formatCurrency(row.salary)}</TableCell>
                  <TableCell>{row.location}</TableCell>
                  <TableCell align="center">
                    {row.dependentCount > 0 ? (
                      <Chip label={row.dependentCount} size="small" color="primary" />
                    ) : (
                      '-'
                    )}
                  </TableCell>
                  <TableCell align="center">
                    {row.benefitElectionCount > 0 ? (
                      <Chip label={row.benefitElectionCount} size="small" color="success" />
                    ) : (
                      <Chip label="None" size="small" color="default" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination Controls */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Showing {currentPage * rowsPerPage + 1} to {Math.min((currentPage + 1) * rowsPerPage, filteredData.length)} of {filteredData.length} employees
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <FormControl size="small">
              <InputLabel>Rows per page</InputLabel>
              <Select
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setCurrentPage(0);
                }}
                label="Rows per page"
              >
                {ROWS_PER_PAGE_OPTIONS.map(option => (
                  <MenuItem key={option} value={option}>{option}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                size="small"
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
              >
                Previous
              </Button>
              <Button
                size="small"
                onClick={() => setCurrentPage(Math.min(Math.floor(filteredData.length / rowsPerPage), currentPage + 1))}
                disabled={currentPage >= Math.floor(filteredData.length / rowsPerPage)}
              >
                Next
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Empty State */}
      {filteredData.length === 0 && (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Person sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            No employees found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Try adjusting your search criteria or filters
          </Typography>
          <Button variant="outlined" onClick={handleClearFilters}>
            Clear Filters
          </Button>
        </Paper>
      )}
    </Box>
  );
};

export default EmployeeCensus;