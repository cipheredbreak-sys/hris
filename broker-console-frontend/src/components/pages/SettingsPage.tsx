import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  TextField,
  Switch,
  FormControlLabel,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip
} from '@mui/material';
import {
  Business,
  Person,
  Notifications,
  Security,
  IntegrationInstructions,
  Save,
  Edit,
  Email,
  Phone,
  LocationOn,
  Schedule,
  Language
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface CompanySetting {
  id: string;
  label: string;
  value: string;
  type: 'text' | 'email' | 'phone' | 'select' | 'switch';
  options?: string[];
  editable: boolean;
}

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  method: 'email' | 'sms' | 'both';
}

const companySettings: CompanySetting[] = [
  { id: 'name', label: 'Company Name', value: 'TechStart Solutions', type: 'text', editable: true },
  { id: 'email', label: 'Company Email', value: 'hr@techstart.io', type: 'email', editable: true },
  { id: 'phone', label: 'Company Phone', value: '(555) 123-4567', type: 'phone', editable: true },
  { id: 'address', label: 'Company Address', value: '123 Tech Street, San Francisco, CA', type: 'text', editable: true },
  { id: 'size', label: 'Company Size', value: '51-100', type: 'select', options: ['1-10', '11-50', '51-100', '101-500', '500+'], editable: true },
  { id: 'timezone', label: 'Timezone', value: 'PST', type: 'select', options: ['PST', 'EST', 'CST', 'MST'], editable: true },
];

const notificationSettings: NotificationSetting[] = [
  {
    id: 'census-reminders',
    label: 'Census Reminders',
    description: 'Send reminders to employees who haven\'t completed their census',
    enabled: true,
    method: 'email'
  },
  {
    id: 'enrollment-deadlines',
    label: 'Enrollment Deadlines',
    description: 'Notify about upcoming enrollment deadlines',
    enabled: true,
    method: 'both'
  },
  {
    id: 'plan-changes',
    label: 'Plan Changes',
    description: 'Notifications when benefit plans are modified',
    enabled: false,
    method: 'email'
  },
  {
    id: 'system-updates',
    label: 'System Updates',
    description: 'Important system announcements and updates',
    enabled: true,
    method: 'email'
  }
];

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [companyData, setCompanyData] = useState(companySettings);
  const [notifications, setNotifications] = useState(notificationSettings);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [tempValue, setTempValue] = useState('');

  const handleEditField = (fieldId: string, currentValue: string) => {
    setEditingField(fieldId);
    setTempValue(currentValue);
  };

  const handleSaveField = (fieldId: string) => {
    setCompanyData(prev => prev.map(setting => 
      setting.id === fieldId 
        ? { ...setting, value: tempValue }
        : setting
    ));
    setEditingField(null);
    setTempValue('');
  };

  const handleCancelEdit = () => {
    setEditingField(null);
    setTempValue('');
  };

  const toggleNotification = (notificationId: string) => {
    setNotifications(prev => prev.map(notif =>
      notif.id === notificationId
        ? { ...notif, enabled: !notif.enabled }
        : notif
    ));
  };

  const changeNotificationMethod = (notificationId: string, method: 'email' | 'sms' | 'both') => {
    setNotifications(prev => prev.map(notif =>
      notif.id === notificationId
        ? { ...notif, method }
        : notif
    ));
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Configure your company settings and preferences
        </Typography>
      </Box>

      {/* Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab icon={<Business />} label="Company Settings" />
          <Tab icon={<Notifications />} label="Notifications" />
          <Tab icon={<Person />} label="User Preferences" />
          <Tab icon={<IntegrationInstructions />} label="Integrations" />
        </Tabs>
      </Card>

      {/* Company Settings Tab */}
      {tabValue === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Company Information
                </Typography>
                
                {companyData.map((setting) => (
                  <Box key={setting.id} sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        {setting.label}
                      </Typography>
                      {setting.editable && editingField !== setting.id && (
                        <Button
                          size="small"
                          startIcon={<Edit />}
                          onClick={() => handleEditField(setting.id, setting.value)}
                        >
                          Edit
                        </Button>
                      )}
                    </Box>

                    {editingField === setting.id ? (
                      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                        {setting.type === 'select' ? (
                          <FormControl size="small" sx={{ minWidth: 200 }}>
                            <Select
                              value={tempValue}
                              onChange={(e) => setTempValue(e.target.value)}
                            >
                              {setting.options?.map((option) => (
                                <MenuItem key={option} value={option}>
                                  {option}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        ) : (
                          <TextField
                            size="small"
                            value={tempValue}
                            onChange={(e) => setTempValue(e.target.value)}
                            type={setting.type}
                            sx={{ flexGrow: 1 }}
                          />
                        )}
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => handleSaveField(setting.id)}
                        >
                          Save
                        </Button>
                        <Button
                          size="small"
                          onClick={handleCancelEdit}
                        >
                          Cancel
                        </Button>
                      </Box>
                    ) : (
                      <Typography variant="body1">{setting.value}</Typography>
                    )}
                    <Divider sx={{ mt: 2 }} />
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Quick Actions
                </Typography>
                
                <List>
                  <ListItem>
                    <ListItemIcon><Business /></ListItemIcon>
                    <ListItemText 
                      primary="Update Company Logo"
                      secondary="Upload your company logo"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><Schedule /></ListItemIcon>
                    <ListItemText 
                      primary="Business Hours"
                      secondary="Set your operating hours"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><Language /></ListItemIcon>
                    <ListItemText 
                      primary="Language & Region"
                      secondary="Configure localization"
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Notifications Tab */}
      {tabValue === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Notification Preferences
                </Typography>
                
                {notifications.map((notification) => (
                  <Box key={notification.id} sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                          {notification.label}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {notification.description}
                        </Typography>
                      </Box>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={notification.enabled}
                            onChange={() => toggleNotification(notification.id)}
                          />
                        }
                        label=""
                      />
                    </Box>

                    {notification.enabled && (
                      <Box sx={{ ml: 2, mt: 1 }}>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          Delivery Method:
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          {(['email', 'sms', 'both'] as const).map((method) => (
                            <Chip
                              key={method}
                              label={method.toUpperCase()}
                              clickable
                              color={notification.method === method ? 'primary' : 'default'}
                              onClick={() => changeNotificationMethod(notification.id, method)}
                              size="small"
                              sx={{ textTransform: 'capitalize' }}
                            />
                          ))}
                        </Box>
                      </Box>
                    )}
                    <Divider sx={{ mt: 2 }} />
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Alert severity="info" sx={{ mb: 2 }}>
              Changes to notification settings take effect immediately.
            </Alert>
            
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Email Templates
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Customize the email templates used for notifications.
                </Typography>
                <Button variant="outlined" size="small" fullWidth>
                  Manage Templates
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* User Preferences Tab */}
      {tabValue === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Personal Preferences
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Display Name"
                      value={`${user?.firstName} ${user?.lastName}`}
                      InputProps={{ readOnly: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      value={user?.email}
                      InputProps={{ readOnly: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Preferred Language</InputLabel>
                      <Select defaultValue="en" label="Preferred Language">
                        <MenuItem value="en">English</MenuItem>
                        <MenuItem value="es">Spanish</MenuItem>
                        <MenuItem value="fr">French</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Date Format</InputLabel>
                      <Select defaultValue="MM/dd/yyyy" label="Date Format">
                        <MenuItem value="MM/dd/yyyy">MM/dd/yyyy</MenuItem>
                        <MenuItem value="dd/MM/yyyy">dd/MM/yyyy</MenuItem>
                        <MenuItem value="yyyy-MM-dd">yyyy-MM-dd</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>

                <Box sx={{ mt: 3 }}>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 500 }}>
                    Dashboard Preferences
                  </Typography>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Show welcome message on dashboard"
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Display recent activity notifications"
                  />
                  <FormControlLabel
                    control={<Switch />}
                    label="Auto-refresh dashboard data"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Account Security
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon><Security /></ListItemIcon>
                    <ListItemText 
                      primary="Change Password"
                      secondary="Update your account password"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><Phone /></ListItemIcon>
                    <ListItemText 
                      primary="Two-Factor Authentication"
                      secondary="Enable 2FA for added security"
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Integrations Tab */}
      {tabValue === 3 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Alert severity="info" sx={{ mb: 3 }}>
              Integrations allow you to connect external services and automate workflows.
            </Alert>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Available Integrations
                </Typography>
                
                <List>
                  <ListItem>
                    <ListItemIcon><Email /></ListItemIcon>
                    <ListItemText 
                      primary="Email Service (SMTP)"
                      secondary="Configure email delivery settings"
                    />
                    <Button size="small" variant="outlined">Configure</Button>
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemIcon><Schedule /></ListItemIcon>
                    <ListItemText 
                      primary="Calendar Integration"
                      secondary="Sync enrollment deadlines with calendar"
                    />
                    <Button size="small" variant="outlined">Connect</Button>
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemIcon><IntegrationInstructions /></ListItemIcon>
                    <ListItemText 
                      primary="Payroll System"
                      secondary="Connect with your payroll provider"
                    />
                    <Button size="small" variant="outlined">Setup</Button>
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  API Access
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Generate API keys to integrate with external systems.
                </Typography>
                <Button variant="outlined" fullWidth sx={{ mb: 2 }}>
                  Generate API Key
                </Button>
                <Button variant="outlined" fullWidth>
                  View Documentation
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Save Button */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button
          variant="contained"
          startIcon={<Save />}
          onClick={() => setConfirmDialog(true)}
          size="large"
        >
          Save All Changes
        </Button>
      </Box>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)}>
        <DialogTitle>Confirm Changes</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to save all changes? This will update your company settings and preferences.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => {
              setConfirmDialog(false);
              // Here you would typically save to backend
              alert('Settings saved successfully!');
            }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SettingsPage;