import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  CloudUpload,
  Download,
  CheckCircle,
  Error,
  Warning,
  Visibility,
  Delete,
  ArrowBack,
  ArrowForward,
  Person,
  Email,
  Assignment
} from '@mui/icons-material';

interface ImportRecord {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  position: string;
  status: 'valid' | 'error' | 'warning';
  errors: string[];
  warnings: string[];
}

const steps = ['Upload File', 'Review Data', 'Import Results'];

const mockImportData: ImportRecord[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@company.com',
    department: 'Engineering',
    position: 'Software Developer',
    status: 'valid',
    errors: [],
    warnings: []
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    department: 'Marketing',
    position: 'Marketing Manager',
    status: 'valid',
    errors: [],
    warnings: []
  },
  {
    id: '3',
    firstName: 'Mike',
    lastName: '',
    email: 'mike.wilson@company.com',
    department: 'Sales',
    position: 'Sales Representative',
    status: 'error',
    errors: ['Last name is required'],
    warnings: []
  },
  {
    id: '4',
    firstName: 'Lisa',
    lastName: 'Davis',
    email: 'lisa.davis@company',
    department: 'HR',
    position: 'HR Specialist',
    status: 'warning',
    errors: [],
    warnings: ['Invalid email format']
  },
  {
    id: '5',
    firstName: 'Robert',
    lastName: 'Brown',
    email: 'robert.brown@company.com',
    department: '',
    position: 'Project Manager',
    status: 'warning',
    errors: [],
    warnings: ['Department is missing']
  }
];

export const ImportEmployeesPage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [importData, setImportData] = useState<ImportRecord[]>([]);
  const [importProgress, setImportProgress] = useState(0);
  const [isImporting, setIsImporting] = useState(false);
  const [importResults, setImportResults] = useState<{
    total: number;
    successful: number;
    errors: number;
    warnings: number;
  } | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Simulate file processing
      setTimeout(() => {
        setImportData(mockImportData);
        setActiveStep(1);
      }, 1000);
    }
  };

  const handleImport = async () => {
    setIsImporting(true);
    setActiveStep(2);
    
    // Simulate import process
    for (let i = 0; i <= 100; i += 20) {
      setImportProgress(i);
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    const results = {
      total: importData.length,
      successful: importData.filter(r => r.status === 'valid').length,
      errors: importData.filter(r => r.status === 'error').length,
      warnings: importData.filter(r => r.status === 'warning').length
    };
    
    setImportResults(results);
    setIsImporting(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid': return 'success';
      case 'error': return 'error';
      case 'warning': return 'warning';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string): React.ReactElement => {
    switch (status) {
      case 'valid': return <CheckCircle />;
      case 'error': return <Error />;
      case 'warning': return <Warning />;
      default: return <CheckCircle />;
    }
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <CloudUpload sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      Upload Employee Data
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Select a CSV or Excel file containing employee information
                    </Typography>
                    
                    <input
                      accept=".csv,.xlsx,.xls"
                      style={{ display: 'none' }}
                      id="file-upload"
                      type="file"
                      onChange={handleFileUpload}
                    />
                    <label htmlFor="file-upload">
                      <Button variant="contained" component="span" size="large">
                        Choose File
                      </Button>
                    </label>
                    
                    {uploadedFile && (
                      <Alert severity="success" sx={{ mt: 2 }}>
                        File selected: {uploadedFile.name}
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      File Requirements
                    </Typography>
                    
                    <List>
                      <ListItem>
                        <ListItemIcon>
                          <Assignment />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Supported formats"
                          secondary="CSV, Excel (.xlsx, .xls)"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <Person />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Required fields"
                          secondary="First Name, Last Name, Email"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <Email />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Optional fields"
                          secondary="Department, Position, Phone, Hire Date"
                        />
                      </ListItem>
                    </List>
                    
                    <Divider sx={{ my: 2 }} />
                    
                    <Button
                      variant="outlined"
                      startIcon={<Download />}
                      fullWidth
                    >
                      Download Template
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        );
        
      case 1:
        return (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6">
                Review Import Data ({importData.length} records)
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip
                  icon={<CheckCircle />}
                  label={`${importData.filter(r => r.status === 'valid').length} Valid`}
                  color="success"
                  size="small"
                />
                <Chip
                  icon={<Warning />}
                  label={`${importData.filter(r => r.status === 'warning').length} Warnings`}
                  color="warning"
                  size="small"
                />
                <Chip
                  icon={<Error />}
                  label={`${importData.filter(r => r.status === 'error').length} Errors`}
                  color="error"
                  size="small"
                />
              </Box>
            </Box>
            
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Status</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Position</TableCell>
                    <TableCell>Issues</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {importData.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        <Chip
                          label={record.status}
                          color={getStatusColor(record.status) as any}
                          size="small"
                          sx={{ textTransform: 'capitalize' }}
                        />
                      </TableCell>
                      <TableCell>
                        {record.firstName} {record.lastName}
                      </TableCell>
                      <TableCell>{record.email}</TableCell>
                      <TableCell>{record.department}</TableCell>
                      <TableCell>{record.position}</TableCell>
                      <TableCell>
                        {record.errors.length > 0 && (
                          <Alert severity="error" sx={{ mb: 1, py: 0 }}>
                            {record.errors.join(', ')}
                          </Alert>
                        )}
                        {record.warnings.length > 0 && (
                          <Alert severity="warning" sx={{ py: 0 }}>
                            {record.warnings.join(', ')}
                          </Alert>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            
            {importData.filter(r => r.status === 'error').length > 0 && (
              <Alert severity="error" sx={{ mt: 2 }}>
                Please fix all errors before proceeding with the import.
              </Alert>
            )}
          </Box>
        );
        
      case 2:
        return (
          <Box>
            {isImporting ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="h6" sx={{ mb: 3 }}>
                  Importing Employee Data...
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={importProgress}
                  sx={{ width: '100%', maxWidth: 400, mx: 'auto', mb: 2 }}
                />
                <Typography variant="body2" color="text.secondary">
                  {importProgress}% Complete
                </Typography>
              </Box>
            ) : importResults ? (
              <Box>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                  <CheckCircle sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
                  <Typography variant="h5" sx={{ mb: 2 }}>
                    Import Completed!
                  </Typography>
                </Box>
                
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                      <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 600 }}>
                        {importResults.total}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Total Records
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                      <Typography variant="h4" sx={{ color: 'success.main', fontWeight: 600 }}>
                        {importResults.successful}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Successfully Imported
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                      <Typography variant="h4" sx={{ color: 'warning.main', fontWeight: 600 }}>
                        {importResults.warnings}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        With Warnings
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                      <Typography variant="h4" sx={{ color: 'error.main', fontWeight: 600 }}>
                        {importResults.errors}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Failed
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
                
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                  <Button variant="contained" onClick={() => window.location.href = '/employees'}>
                    View Employee List
                  </Button>
                  <Button variant="outlined" onClick={() => window.location.reload()}>
                    Import More Employees
                  </Button>
                </Box>
              </Box>
            ) : null}
          </Box>
        );
        
      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (activeStep) {
      case 0:
        return uploadedFile !== null;
      case 1:
        return importData.filter(r => r.status === 'error').length === 0;
      case 2:
        return true;
      default:
        return false;
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Import Employees
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Upload and import employee data from CSV or Excel files
        </Typography>
      </Box>

      {/* Stepper */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </CardContent>
      </Card>

      {/* Content */}
      <Card>
        <CardContent sx={{ p: 4 }}>
          {renderStepContent(activeStep)}
        </CardContent>
        
        {/* Navigation */}
        {activeStep < 2 && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 3, pt: 0 }}>
            <Button
              disabled={activeStep === 0}
              onClick={() => setActiveStep(activeStep - 1)}
              startIcon={<ArrowBack />}
            >
              Back
            </Button>
            
            <Button
              variant="contained"
              onClick={activeStep === 1 ? handleImport : () => setActiveStep(activeStep + 1)}
              disabled={!canProceed()}
              endIcon={activeStep === 1 ? <CloudUpload /> : <ArrowForward />}
            >
              {activeStep === 1 ? 'Import Employees' : 'Next'}
            </Button>
          </Box>
        )}
      </Card>
    </Box>
  );
};

export default ImportEmployeesPage;