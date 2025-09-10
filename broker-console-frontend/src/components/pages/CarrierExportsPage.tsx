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
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  LinearProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import {
  Download,
  Refresh,
  Schedule,
  CheckCircle,
  Error,
  Pending,
  Visibility,
  Email,
  FilePresent,
  CloudDownload,
  Settings,
  Add,
  PlayArrow
} from '@mui/icons-material';

interface ExportRecord {
  id: string;
  carrier: string;
  exportType: string;
  fileName: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  recordCount: number;
  createdDate: string;
  completedDate?: string;
  downloadUrl?: string;
  errorMessage?: string;
}

const mockExports: ExportRecord[] = [
  {
    id: '1',
    carrier: 'Aetna',
    exportType: 'New Enrollments',
    fileName: 'aetna_enrollments_2024-01-20.csv',
    status: 'completed',
    recordCount: 45,
    createdDate: '2024-01-20T10:30:00',
    completedDate: '2024-01-20T10:32:15',
    downloadUrl: '/downloads/aetna_enrollments_2024-01-20.csv'
  },
  {
    id: '2',
    carrier: 'Blue Cross Blue Shield',
    exportType: 'Changes',
    fileName: 'bcbs_changes_2024-01-20.xml',
    status: 'processing',
    recordCount: 23,
    createdDate: '2024-01-20T11:00:00'
  },
  {
    id: '3',
    carrier: 'UnitedHealthcare',
    exportType: 'Terminations',
    fileName: 'uhc_terminations_2024-01-19.csv',
    status: 'completed',
    recordCount: 8,
    createdDate: '2024-01-19T16:45:00',
    completedDate: '2024-01-19T16:46:30',
    downloadUrl: '/downloads/uhc_terminations_2024-01-19.csv'
  },
  {
    id: '4',
    carrier: 'Cigna',
    exportType: 'Full Census',
    fileName: 'cigna_census_2024-01-18.csv',
    status: 'failed',
    recordCount: 0,
    createdDate: '2024-01-18T09:15:00',
    errorMessage: 'Connection timeout to Cigna API'
  },
  {
    id: '5',
    carrier: 'Kaiser Permanente',
    exportType: 'New Enrollments',
    fileName: 'kaiser_enrollments_2024-01-20.csv',
    status: 'pending',
    recordCount: 12,
    createdDate: '2024-01-20T12:00:00'
  }
];

const carriers = [
  'Aetna',
  'Blue Cross Blue Shield', 
  'Cigna',
  'UnitedHealthcare',
  'Humana',
  'Kaiser Permanente'
];

const exportTypes = [
  'New Enrollments',
  'Changes',
  'Terminations',
  'Full Census',
  'Dependents',
  'Premium Billing'
];

export const CarrierExportsPage: React.FC = () => {
  const [exports, setExports] = useState<ExportRecord[]>(mockExports);
  const [selectedCarrier, setSelectedCarrier] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newExport, setNewExport] = useState({
    carrier: '',
    exportType: '',
    includeHistory: false
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'processing': return 'info';
      case 'pending': return 'warning';
      case 'failed': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle />;
      case 'processing': return <Pending />;
      case 'pending': return <Schedule />;
      case 'failed': return <Error />;
      default: return <Schedule />;
    }
  };

  const filteredExports = exports.filter(exportRecord => {
    const matchesCarrier = selectedCarrier === 'all' || exportRecord.carrier === selectedCarrier;
    const matchesStatus = selectedStatus === 'all' || exportRecord.status === selectedStatus;
    return matchesCarrier && matchesStatus;
  });

  const handleCreateExport = () => {
    const newExportRecord: ExportRecord = {
      id: Date.now().toString(),
      carrier: newExport.carrier,
      exportType: newExport.exportType,
      fileName: `${newExport.carrier.toLowerCase().replace(/\s+/g, '_')}_${newExport.exportType.toLowerCase().replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`,
      status: 'pending',
      recordCount: Math.floor(Math.random() * 100) + 1,
      createdDate: new Date().toISOString()
    };

    setExports([newExportRecord, ...exports]);
    setCreateDialogOpen(false);
    setNewExport({ carrier: '', exportType: '', includeHistory: false });
  };

  const getExportStats = () => {
    const total = exports.length;
    const completed = exports.filter(e => e.status === 'completed').length;
    const processing = exports.filter(e => e.status === 'processing').length;
    const failed = exports.filter(e => e.status === 'failed').length;
    
    return { total, completed, processing, failed };
  };

  const stats = getExportStats();

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
            Carrier Exports
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Export enrollment data to carrier systems
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
          >
            Refresh Status
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setCreateDialogOpen(true)}
          >
            Create Export
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: 'primary.main' }}>
                    {stats.total}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Exports
                  </Typography>
                </Box>
                <FilePresent sx={{ fontSize: 40, color: 'primary.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: 'success.main' }}>
                    {stats.completed}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Completed
                  </Typography>
                </Box>
                <CheckCircle sx={{ fontSize: 40, color: 'success.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: 'info.main' }}>
                    {stats.processing}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Processing
                  </Typography>
                </Box>
                <Pending sx={{ fontSize: 40, color: 'info.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: 'error.main' }}>
                    {stats.failed}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Failed
                  </Typography>
                </Box>
                <Error sx={{ fontSize: 40, color: 'error.main' }} />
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
                <InputLabel>Carrier Filter</InputLabel>
                <Select
                  value={selectedCarrier}
                  onChange={(e) => setSelectedCarrier(e.target.value)}
                  label="Carrier Filter"
                >
                  <MenuItem value="all">All Carriers</MenuItem>
                  {carriers.map((carrier) => (
                    <MenuItem key={carrier} value={carrier}>
                      {carrier}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Status Filter</InputLabel>
                <Select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  label="Status Filter"
                >
                  <MenuItem value="all">All Statuses</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="processing">Processing</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="failed">Failed</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <Alert severity="info">
                Exports are processed automatically based on your configured schedules. 
                Manual exports can be created using the "Create Export" button.
              </Alert>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Exports Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Export History ({filteredExports.length})
          </Typography>
          
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Status</TableCell>
                  <TableCell>Carrier</TableCell>
                  <TableCell>Export Type</TableCell>
                  <TableCell>File Name</TableCell>
                  <TableCell>Records</TableCell>
                  <TableCell>Created</TableCell>
                  <TableCell>Completed</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredExports.map((exportRecord) => (
                  <TableRow key={exportRecord.id}>
                    <TableCell>
                      <Chip
                        icon={getStatusIcon(exportRecord.status)}
                        label={exportRecord.status}
                        color={getStatusColor(exportRecord.status) as any}
                        size="small"
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {exportRecord.carrier}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={exportRecord.exportType} 
                        size="small" 
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {exportRecord.fileName}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {exportRecord.recordCount.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(exportRecord.createdDate).toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {exportRecord.completedDate ? (
                        <Typography variant="body2">
                          {new Date(exportRecord.completedDate).toLocaleString()}
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          {exportRecord.status === 'processing' ? 'Processing...' : '-'}
                        </Typography>
                      )}
                      {exportRecord.status === 'processing' && (
                        <LinearProgress sx={{ mt: 1, width: 100 }} />
                      )}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        {exportRecord.downloadUrl && (
                          <IconButton size="small" color="primary">
                            <Download />
                          </IconButton>
                        )}
                        <IconButton size="small">
                          <Visibility />
                        </IconButton>
                        {exportRecord.status === 'failed' && (
                          <IconButton size="small" color="warning">
                            <Refresh />
                          </IconButton>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {filteredExports.length === 0 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              No exports found matching your criteria.
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Create Export Dialog */}
      <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Export</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Carrier</InputLabel>
                <Select
                  value={newExport.carrier}
                  onChange={(e) => setNewExport({ ...newExport, carrier: e.target.value })}
                  label="Carrier"
                >
                  {carriers.map((carrier) => (
                    <MenuItem key={carrier} value={carrier}>
                      {carrier}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Export Type</InputLabel>
                <Select
                  value={newExport.exportType}
                  onChange={(e) => setNewExport({ ...newExport, exportType: e.target.value })}
                  label="Export Type"
                >
                  {exportTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Alert severity="info">
                This export will include all active enrollments for the selected carrier and type.
                The file will be generated automatically and available for download once completed.
              </Alert>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleCreateExport}
            disabled={!newExport.carrier || !newExport.exportType}
            startIcon={<PlayArrow />}
          >
            Create Export
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CarrierExportsPage;