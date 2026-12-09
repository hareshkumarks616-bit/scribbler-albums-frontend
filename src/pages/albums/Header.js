import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Header = ({ title = 'Albums', albumId, onUploadClick, onDeleteClick }) => {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('role') || '';
  const isAdmin = userRole.includes('ADMIN');

  return (
    <AppBar position="static" sx={{ mb: 2 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {title}
        </Typography>
        <Box display="flex" gap={2}>
          {/* ✅ Edit Album Button */}
          {isAdmin && albumId && (
            <Button color="primary" variant="contained" onClick={() => navigate(`/album/edit/${albumId}`)}>
              Edit Album
            </Button>
          )}

          {/* Delete Album Button */}
          {isAdmin && onDeleteClick && (
            <Button color="error" variant="contained" onClick={onDeleteClick}>
              Delete Album
            </Button>
          )}

          <Button
            color="inherit"
            variant="outlined"
            sx={{ borderColor: 'white', color: 'white' }}
            onClick={onUploadClick}
            disabled={!onUploadClick}
          >
            Upload Photos
          </Button>

          <Button color="inherit" variant="contained" onClick={() => navigate('/')}>
            Cancel
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
