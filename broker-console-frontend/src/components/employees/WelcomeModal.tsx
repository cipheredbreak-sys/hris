import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
  Paper,
  Chip
} from '@mui/material';
import {
  Assignment,
  Schedule,
  CheckCircle
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
  onCompleteCensus: () => void;
  dueDate?: string;
  censusStatus?: 'not_started' | 'in_progress' | 'submitted';
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  open,
  onClose,
  onCompleteCensus,
  dueDate = '2024-12-31',
  censusStatus = 'not_started'
}) => {
  const { user } = useAuth();

  const getStatusColor = () => {
    switch (censusStatus) {
      case 'submitted':
        return 'success';
      case 'in_progress':
        return 'warning';
      default:
        return 'error';
    }
  };

  const getStatusText = () => {
    switch (censusStatus) {
      case 'submitted':
        return 'Submitted';
      case 'in_progress':
        return 'In Progress';
      default:
        return 'Not Started';
    }
  };

  const formatDueDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleCompleteCensus = () => {
    onCompleteCensus();
    onClose();
  };

  const handleSkipForNow = () => {
    // Set a flag to not show the modal again for this session
    sessionStorage.setItem('welcomeModalShown', 'true');
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleSkipForNow}
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
        }
      }}
    >
      <DialogTitle sx={{ textAlign: 'center', pb: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <Assignment sx={{ fontSize: 48, color: 'primary.main' }} />
          <Typography variant="h4" sx={{ fontWeight: 600, color: 'primary.main' }}>
            Welcome, {user?.firstName || 'Employee'}!
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ textAlign: 'center', px: 4 }}>
        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
          Let's get your census data completed
        </Typography>
        
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          To ensure accurate benefits enrollment, we need to collect your personal and dependent information. 
          This process only takes a few minutes to complete.
        </Typography>

        {/* Status Card */}
        <Paper sx={{ p: 3, mb: 3, bgcolor: 'grey.50', border: '1px solid', borderColor: 'grey.200' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Census Status
            </Typography>
            <Chip 
              label={getStatusText()}
              color={getStatusColor() as any}
              size="small"
              sx={{ fontWeight: 500 }}
            />
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
            <Schedule sx={{ color: 'warning.main', fontSize: 20 }} />
            <Typography variant="body2" color="text.secondary">
              <strong>Due Date:</strong> {formatDueDate(dueDate)}
            </Typography>
          </Box>
          
          {censusStatus === 'submitted' && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center', mt: 1 }}>
              <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />
              <Typography variant="body2" color="success.main" sx={{ fontWeight: 500 }}>
                Thank you! Your census has been submitted.
              </Typography>
            </Box>
          )}
        </Paper>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          What you'll need to provide:
        </Typography>
        
        <Box component="ul" sx={{ textAlign: 'left', pl: 2, mb: 0 }}>
          <Typography component="li" variant="body2" color="text.secondary">
            Personal information (name, date of birth, contact details)
          </Typography>
          <Typography component="li" variant="body2" color="text.secondary">
            Dependent information (if applicable)
          </Typography>
          <Typography component="li" variant="body2" color="text.secondary">
            Emergency contact details
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 2, justifyContent: 'center' }}>
        <Button 
          onClick={handleSkipForNow}
          variant="outlined"
          sx={{ minWidth: 120 }}
        >
          Skip for Now
        </Button>
        <Button 
          onClick={handleCompleteCensus}
          variant="contained"
          size="large"
          sx={{ 
            minWidth: 180,
            bgcolor: 'primary.main',
            '&:hover': { bgcolor: 'primary.dark' },
            fontWeight: 600
          }}
        >
          {censusStatus === 'submitted' ? 'Review Census' : 'Complete Census'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WelcomeModal;