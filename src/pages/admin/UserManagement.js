import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Avatar } from '@mui/material';
import { useTheme } from '@mui/material/styles'; // ✅ Added useTheme
import MainCard from 'components/MainCard';
import { fetchGetData, fetchDeleteData } from '../../client/client';

// Import the avatar group image
import avatarGroup from 'assets/images/users/avatar-group.png'; 

const UserManagement = () => {
  const theme = useTheme();
  // ✅ Check if we are currently in dark mode
  const isDark = theme.palette.mode === 'dark';

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await fetchGetData('/auth/users');
      setUsers(data || []);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    const confirm = window.confirm('Are you sure you want to permanently delete this user?');
    if (!confirm) return;

    try {
      await fetchDeleteData(`/auth/users/${userId}/delete`);
      alert('User deleted successfully');
      setUsers(users.filter(u => u.id !== userId));
    } catch (error) {
      console.error('Failed to delete user:', error);
      alert(error.response?.data || 'Failed to delete user.');
    }
  };

  if (loading) return <Box textAlign="center" mt={4}><CircularProgress /></Box>;

  return (
    <MainCard title="Admin Panel: User Management">
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="user table">
          <TableHead>
            {/* ✅ Dynamic Header Background */}
            <TableRow sx={{ 
                backgroundColor: isDark ? '#0a0a0a' : 'grey.100', 
                borderBottom: isDark ? '1px solid #262626' : '1px solid #e0e0e0' 
            }}>
              {/* ✅ Dynamic Text Colors */}
              <TableCell sx={{ color: isDark ? '#ffffff' : 'text.primary' }}><b>Avatar</b></TableCell>
              <TableCell sx={{ color: isDark ? '#ffffff' : 'text.primary' }}><b>ID</b></TableCell>
              <TableCell sx={{ color: isDark ? '#ffffff' : 'text.primary' }}><b>Email</b></TableCell>
              <TableCell sx={{ color: isDark ? '#ffffff' : 'text.primary' }}><b>Roles</b></TableCell>
              <TableCell align="right" sx={{ color: isDark ? '#ffffff' : 'text.primary' }}><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => {
              const roles = Array.isArray(user.authorities) 
                ? user.authorities.map(a => a.authority || a).join(', ') 
                : user.authorities;

              const isThisAdmin = roles?.includes('ADMIN');

              return (
                <TableRow key={user.id}>
                  <TableCell>
                    <Avatar alt="User Group" src={avatarGroup} />
                  </TableCell>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{roles || 'USER'}</TableCell>
                  <TableCell align="right">
                    <Button 
                      variant="outlined" 
                      color="error" 
                      onClick={() => handleDeleteUser(user.id)}
                      disabled={isThisAdmin} 
                    >
                      {isThisAdmin ? 'Protected' : 'Delete User'}
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
            
            {users.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">No users found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </MainCard>
  );
};

export default UserManagement;