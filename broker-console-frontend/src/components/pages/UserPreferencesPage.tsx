import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Divider,
  Alert,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Avatar,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Person,
  Notifications,
  Security,
  Palette,
  Language,
  Save,
  AccountCircle,
  Email,
  Phone,
  VpnKey,
  DarkMode,
  LightMode,
  Schedule,
  CheckCircle
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface UserPreferences {
  profile: {
    displayName: string;
    email: string;
    phone: string;
    timezone: string;
    language: string;
  };
  notifications: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
    weeklyReports: boolean;
    enrollmentReminders: boolean;
    systemUpdates: boolean;
  };
  appearance: {
    theme: 'light' | 'dark' | 'auto';
    compactMode: boolean;
    showDetailedStats: boolean;
  };
  privacy: {
    profileVisibility: 'public' | 'private' | 'organization';
    shareAnalytics: boolean;
    cookiePreferences: boolean;
  };
}

const timezones = [
  'Pacific/Honolulu',
  'America/Anchorage', 
  'America/Los_Angeles',
  'America/Denver',
  'America/Chicago',
  'America/New_York',
  'America/Halifax',
  'UTC'
];

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'pt', name: 'Portuguese' }
];

export const UserPreferencesPage: React.FC = () => {
  const { user } = useAuth();
  const [preferences, setPreferences] = useState<UserPreferences>({
    profile: {
      displayName: user ? `${user.firstName} ${user.lastName}` : '',
      email: user?.email || '',
      phone: '+1 (555) 123-4567',
      timezone: 'America/New_York',
      language: 'en'
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      weeklyReports: true,
      enrollmentReminders: true,
      systemUpdates: false
    },
    appearance: {
      theme: 'light',
      compactMode: false,
      showDetailedStats: true
    },
    privacy: {
      profileVisibility: 'organization',
      shareAnalytics: true,
      cookiePreferences: true
    }
  });

  const [saveSuccess, setSaveSuccess] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handleSave = () => {
    // Simulate saving preferences
    console.log('Saving preferences:', preferences);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handlePreferenceChange = (section: keyof UserPreferences, field: string, value: any) => {
    setPreferences(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handlePasswordChange = () => {
    if (passwords.new !== passwords.confirm) {
      alert('New passwords do not match');
      return;
    }
    
    // Simulate password change
    console.log('Changing password');
    setChangePasswordOpen(false);
    setPasswords({ current: '', new: '', confirm: '' });
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          User Preferences
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your personal settings and preferences
        </Typography>
      </Box>

      {saveSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          <CheckCircle sx={{ mr: 1 }} />
          Your preferences have been saved successfully!
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Profile Settings */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Person sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Profile Settings
                </Typography>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Display Name"
                    value={preferences.profile.displayName}
                    onChange={(e) => handlePreferenceChange('profile', 'displayName', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    value={preferences.profile.email}
                    onChange={(e) => handlePreferenceChange('profile', 'email', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={preferences.profile.phone}
                    onChange={(e) => handlePreferenceChange('profile', 'phone', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Timezone</InputLabel>
                    <Select
                      value={preferences.profile.timezone}
                      onChange={(e) => handlePreferenceChange('profile', 'timezone', e.target.value)}
                      label="Timezone"
                    >
                      {timezones.map((tz) => (
                        <MenuItem key={tz} value={tz}>
                          {tz.replace(/_/g, ' ')}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Language</InputLabel>
                    <Select
                      value={preferences.profile.language}
                      onChange={(e) => handlePreferenceChange('profile', 'language', e.target.value)}
                      label="Language"
                    >
                      {languages.map((lang) => (
                        <MenuItem key={lang.code} value={lang.code}>
                          {lang.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
              
              <Divider sx={{ my: 3 }} />
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Security sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  Security
                </Typography>
              </Box>
              
              <Button
                variant="outlined"
                startIcon={<VpnKey />}
                onClick={() => setChangePasswordOpen(true)}
                fullWidth
              >
                Change Password
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Notification Settings */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Notifications sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Notification Settings
                </Typography>
              </Box>
              
              <List>
                <ListItem>
                  <ListItemIcon>
                    <Email />
                  </ListItemIcon>
                  <ListItemText
                    primary="Email Notifications"
                    secondary="Receive notifications via email"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={preferences.notifications.emailNotifications}
                      onChange={(e) => handlePreferenceChange('notifications', 'emailNotifications', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemIcon>
                    <Phone />
                  </ListItemIcon>
                  <ListItemText
                    primary="SMS Notifications"
                    secondary="Receive text message alerts"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={preferences.notifications.smsNotifications}
                      onChange={(e) => handlePreferenceChange('notifications', 'smsNotifications', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemIcon>
                    <Notifications />
                  </ListItemIcon>
                  <ListItemText
                    primary="Push Notifications"
                    secondary="Browser and mobile notifications"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={preferences.notifications.pushNotifications}
                      onChange={(e) => handlePreferenceChange('notifications', 'pushNotifications', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <Divider />
                
                <ListItem>
                  <ListItemIcon>
                    <Schedule />
                  </ListItemIcon>
                  <ListItemText
                    primary="Weekly Reports"
                    secondary="Receive weekly summary reports"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={preferences.notifications.weeklyReports}
                      onChange={(e) => handlePreferenceChange('notifications', 'weeklyReports', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemIcon>
                    <AccountCircle />
                  </ListItemIcon>
                  <ListItemText
                    primary="Enrollment Reminders"
                    secondary="Reminders for pending enrollments"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={preferences.notifications.enrollmentReminders}
                      onChange={(e) => handlePreferenceChange('notifications', 'enrollmentReminders', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemIcon>
                    <Notifications />
                  </ListItemIcon>
                  <ListItemText
                    primary="System Updates"
                    secondary="Notifications about system changes"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={preferences.notifications.systemUpdates}
                      onChange={(e) => handlePreferenceChange('notifications', 'systemUpdates', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Appearance Settings */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Palette sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Appearance
                </Typography>
              </Box>
              
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Theme</InputLabel>
                    <Select
                      value={preferences.appearance.theme}
                      onChange={(e) => handlePreferenceChange('appearance', 'theme', e.target.value)}
                      label="Theme"
                    >
                      <MenuItem value="light">
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <LightMode sx={{ mr: 1 }} />
                          Light Theme
                        </Box>
                      </MenuItem>
                      <MenuItem value="dark">
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <DarkMode sx={{ mr: 1 }} />
                          Dark Theme
                        </Box>
                      </MenuItem>
                      <MenuItem value="auto">
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Schedule sx={{ mr: 1 }} />
                          System Default
                        </Box>
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.appearance.compactMode}
                        onChange={(e) => handlePreferenceChange('appearance', 'compactMode', e.target.checked)}
                      />
                    }
                    label="Compact Mode"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Reduce spacing and use smaller components
                  </Typography>
                </Grid>
                
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.appearance.showDetailedStats}
                        onChange={(e) => handlePreferenceChange('appearance', 'showDetailedStats', e.target.checked)}
                      />
                    }
                    label="Show Detailed Statistics"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Display additional metrics and charts in dashboards
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Privacy Settings */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Security sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Privacy & Data
                </Typography>
              </Box>
              
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Profile Visibility</InputLabel>
                    <Select
                      value={preferences.privacy.profileVisibility}
                      onChange={(e) => handlePreferenceChange('privacy', 'profileVisibility', e.target.value)}
                      label="Profile Visibility"
                    >
                      <MenuItem value="public">
                        <Box>
                          <Typography>Public</Typography>
                          <Typography variant="body2" color="text.secondary">
                            Visible to all users
                          </Typography>
                        </Box>
                      </MenuItem>
                      <MenuItem value="organization">
                        <Box>
                          <Typography>Organization Only</Typography>
                          <Typography variant="body2" color="text.secondary">
                            Visible to your organization members
                          </Typography>
                        </Box>
                      </MenuItem>
                      <MenuItem value="private">
                        <Box>
                          <Typography>Private</Typography>
                          <Typography variant="body2" color="text.secondary">
                            Only visible to you
                          </Typography>
                        </Box>
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.privacy.shareAnalytics}
                        onChange={(e) => handlePreferenceChange('privacy', 'shareAnalytics', e.target.checked)}
                      />
                    }
                    label="Share Usage Analytics"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Help improve the platform by sharing anonymous usage data
                  </Typography>
                </Grid>
                
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.privacy.cookiePreferences}
                        onChange={(e) => handlePreferenceChange('privacy', 'cookiePreferences', e.target.checked)}
                      />
                    }
                    label="Accept Performance Cookies"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Allow performance and analytics cookies to improve your experience
                  </Typography>
                </Grid>
              </Grid>
              
              <Alert severity="info" sx={{ mt: 2 }}>
                Your data privacy is important to us. View our Privacy Policy for more information.
              </Alert>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Save Button */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <Button
          variant="contained"
          size="large"
          startIcon={<Save />}
          onClick={handleSave}
          sx={{ px: 4 }}
        >
          Save All Preferences
        </Button>
      </Box>

      {/* Change Password Dialog */}
      <Dialog open={changePasswordOpen} onClose={() => setChangePasswordOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Change Password</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Current Password"
                type="password"
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="New Password"
                type="password"
                value={passwords.new}
                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Confirm New Password"
                type="password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setChangePasswordOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handlePasswordChange}
            disabled={!passwords.current || !passwords.new || !passwords.confirm}
          >
            Change Password
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserPreferencesPage;