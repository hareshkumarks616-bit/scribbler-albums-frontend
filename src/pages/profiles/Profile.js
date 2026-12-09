import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography, Grid, CircularProgress, Divider } from '@mui/material';
import MainCard from 'components/MainCard';
import { fetchGetData, fetchPutData, fetchDeleteData } from '../../client/client';

const Profile = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Password state
  const [newPassword, setNewPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState('');

  useEffect(() => {
    const getProfile = async () => {
      try {
        const data = await fetchGetData('/auth/profile');
        setUserData(data);
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setLoading(false);
      }
    };
    getProfile();
  }, []);

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setPasswordStatus('Password must be at least 6 characters.');
      return;
    }

    try {
      await fetchPutData('/auth/profile/update-password', { password: newPassword });
      setPasswordStatus('Password updated successfully!');
      setNewPassword('');
    } catch (error) {
      console.error('Failed to update password:', error);
      setPasswordStatus('Failed to update password.');
    }
  };

  const handleDeleteProfile = async () => {
    const confirmDelete = window.confirm('Are you sure you want to delete your account? This action is permanent.');
    if (!confirmDelete) return;

    try {
      await fetchDeleteData('/auth/profile/delete');
      localStorage.clear();
      navigate('/login');
    } catch (error) {
      console.error('Failed to delete profile:', error);
      alert('Failed to delete profile.');
    }
  };

  // ✅ SAFE ROLE PARSER: Handles both Arrays and Strings
  const renderRoles = () => {
    if (!userData?.authorities) return 'USER';

    if (Array.isArray(userData.authorities)) {
      // If it's an array of objects
      return userData.authorities.map((auth) => auth.authority || auth).join(', ');
    }

    // If it's just a raw string like "ADMIN USER"
    return userData.authorities;
  };

  if (loading)
    return (
      <Box textAlign="center" mt={4}>
        <CircularProgress />
      </Box>
    );

  return (
    <MainCard title="My Profile">
      <Grid container spacing={3}>
        {/* User Info Section */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>
            Account Details
          </Typography>
          <Box mb={2}>
            <Typography variant="subtitle1" color="textSecondary">
              Email
            </Typography>
            <Typography variant="body1">{userData?.email || 'Unknown'}</Typography>
          </Box>
          <Box mb={2}>
            <Typography variant="subtitle1" color="textSecondary">
              Roles
            </Typography>
            <Typography variant="body1">
              {/* ✅ Call the safe render function here */}
              {renderRoles()}
            </Typography>
          </Box>
        </Grid>

        {/* Actions Section */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>
            Update Password
          </Typography>
          <form onSubmit={handleUpdatePassword}>
            <TextField
              fullWidth
              type="password"
              label="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              margin="normal"
            />
            {passwordStatus && (
              <Typography color={passwordStatus.includes('success') ? 'success.main' : 'error'} variant="body2" sx={{ mt: 1 }}>
                {passwordStatus}
              </Typography>
            )}
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
              Update Password
            </Button>
          </form>
          <Divider sx={{ my: 4 }} />
          <Typography variant="h5" color="error" gutterBottom>
            Delete Profile
          </Typography>
          {/* ✅ Check if the user is an ADMIN */}
          {userData?.authorities?.includes('ADMIN') || localStorage.getItem('role')?.includes('ADMIN') ? (
            <Typography variant="body1" color="error" sx={{ fontWeight: 'bold' }}>
              Forbidden: Admin profiles cannot be deleted.
            </Typography>
          ) : (
            <>
              <Typography variant="body2" color="textSecondary" paragraph>
                Once you delete your account, there is no going back. Please be certain.
              </Typography>
              <Button variant="outlined" color="error" onClick={handleDeleteProfile}>
                Delete Account
              </Button>
            </>
          )}{' '}
        </Grid>
      </Grid>
    </MainCard>
  );
};

export default Profile;
