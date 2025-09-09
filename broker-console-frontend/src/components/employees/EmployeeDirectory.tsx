import React, { useState, useMemo, useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  IconButton,
  InputAdornment,
  Pagination,
  Button,
  Stack,
  Divider,
  Paper
} from '@mui/material';
import {
  Search,
  FilterList,
  Person,
  Email,
  Phone,
  Business,
  LocationOn,
  Clear,
  Group,
  Add
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { 
  Employee, 
  EmployeeFilters, 
  EmploymentStatus, 
  EmploymentType,
  EmployeeSortField,
  EmployeeSortConfig
} from '../../types/employee';
import { mockEmployees, mockDepartments, mockLocations } from '../../data/mockEmployees';

const ITEMS_PER_PAGE = 12;

export const EmployeeDirectory: React.FC = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<EmployeeFilters>({});
  const [sortConfig, setSortConfig] = useState<EmployeeSortConfig>({
    field: EmployeeSortField.LAST_NAME,
    direction: 'asc'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // Filter and search employees
  const filteredEmployees = useMemo(() => {
    let result = [...mockEmployees];

    // Apply search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(emp => 
        emp.firstName.toLowerCase().includes(query) ||
        emp.lastName.toLowerCase().includes(query) ||
        emp.displayName.toLowerCase().includes(query) ||
        emp.employeeId.toLowerCase().includes(query) ||
        emp.contactInfo.email.toLowerCase().includes(query) ||
        emp.jobTitle.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query)
      );
    }

    // Apply filters
    if (filters.department) {
      result = result.filter(emp => emp.department === filters.department);
    }

    if (filters.location) {
      result = result.filter(emp => emp.location === filters.location);
    }

    if (filters.employmentStatus) {
      result = result.filter(emp => emp.employmentStatus === filters.employmentStatus);
    }

    if (filters.employmentType) {
      result = result.filter(emp => emp.employmentType === filters.employmentType);
    }

    if (filters.hasActiveBenefits !== undefined) {
      result = result.filter(emp => 
        filters.hasActiveBenefits ? 
        (emp.benefitElections && emp.benefitElections.length > 0) :
        (!emp.benefitElections || emp.benefitElections.length === 0)
      );
    }

    if (filters.hasDependents !== undefined) {
      result = result.filter(emp => 
        filters.hasDependents ? 
        emp.dependents.length > 0 :
        emp.dependents.length === 0
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      let aValue: any = a[sortConfig.field];
      let bValue: any = b[sortConfig.field];

      // Handle nested properties
      if (sortConfig.field === EmployeeSortField.FIRST_NAME) {
        aValue = a.firstName;
        bValue = b.firstName;
      } else if (sortConfig.field === EmployeeSortField.LAST_NAME) {
        aValue = a.lastName;
        bValue = b.lastName;
      }

      // Convert to strings for comparison
      aValue = String(aValue).toLowerCase();
      bValue = String(bValue).toLowerCase();

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [filters, sortConfig]);

  // Paginate results
  const paginatedEmployees = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredEmployees.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredEmployees, currentPage]);

  const totalPages = Math.ceil(filteredEmployees.length / ITEMS_PER_PAGE);

  // Handle filter changes
  const handleFilterChange = useCallback((key: keyof EmployeeFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to first page when filtering
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({});
    setCurrentPage(1);
  }, []);

  const handleSortChange = useCallback((field: EmployeeSortField) => {
    setSortConfig(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  }, []);

  const handleEmployeeClick = useCallback((employeeId: string) => {
    navigate(`/employees/${employeeId}`);
  }, [navigate]);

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

  const activeFilterCount = Object.keys(filters).filter(key => filters[key as keyof EmployeeFilters]).length;

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Employee Directory
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {filteredEmployees.length} employee{filteredEmployees.length !== 1 ? 's' : ''} found
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/employees/new')}
        >
          Add Employee
        </Button>
      </Box>

      {/* Search and Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack spacing={2}>
          {/* Search Bar */}
          <TextField
            fullWidth
            placeholder="Search employees by name, ID, email, or job title..."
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

          {/* Filter Toggle */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button
              variant="outlined"
              startIcon={<FilterList />}
              onClick={() => setShowFilters(!showFilters)}
              sx={{ mr: 2 }}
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

          {/* Filter Controls */}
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

      {/* Employee Grid */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {paginatedEmployees.map((employee) => (
          <Grid item xs={12} sm={6} md={4} key={employee.id}>
            <Card 
              sx={{ 
                height: '100%',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 4
                }
              }}
              onClick={() => handleEmployeeClick(employee.id)}
            >
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                  <Avatar 
                    src={employee.avatar}
                    sx={{ width: 56, height: 56, mr: 2 }}
                  >
                    {employee.firstName[0]}{employee.lastName[0]}
                  </Avatar>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography variant="h6" sx={{ fontSize: '1rem', lineHeight: 1.2 }}>
                      {employee.displayName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {employee.employeeId}
                    </Typography>
                    <Chip
                      label={employee.employmentStatus.replace('_', ' ')}
                      size="small"
                      color={getEmploymentStatusColor(employee.employmentStatus) as any}
                      sx={{ mb: 1 }}
                    />
                  </Box>
                </Box>

                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Person sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" noWrap>
                      {employee.jobTitle}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Business sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" noWrap>
                      {employee.department}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <LocationOn sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" noWrap>
                      {employee.location}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Email sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" noWrap>
                      {employee.contactInfo.email}
                    </Typography>
                  </Box>
                  {employee.dependents.length > 0 && (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Group sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2">
                        {employee.dependents.length} dependent{employee.dependents.length !== 1 ? 's' : ''}
                      </Typography>
                    </Box>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Empty State */}
      {filteredEmployees.length === 0 && (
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

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, page) => setCurrentPage(page)}
            color="primary"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Box>
  );
};

export default EmployeeDirectory;