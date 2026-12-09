import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { fetchPostData } from '../../client/client';

const PhotoEdit = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { photo, albumId } = location.state || {}; 

  const [formData, setFormData] = useState({
    name: photo?.name || ''
  });
  const [updating, setUpdating] = useState(false);

  if (!photo || !albumId) {
    return <Typography color="error" mt={5} align="center">Error: Photo data not found.</Typography>;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async () => {
    setUpdating(true);
    try {
      await fetchPostData(`/albums/${albumId}/photos/${photo.id}/update`, formData);
      alert('Photo updated successfully!');
      navigate(-1); 
    } catch (error) {
      console.error('Update failed:', error);
      alert('Failed to update photo');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Box maxWidth={400} mx="auto" mt={5}>
      <Typography variant="h5" gutterBottom align="center">Edit Photo Details</Typography>
      
      <Box mb={2} textAlign="center">
        <img src={photo.image || photo.url} alt="preview" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: '8px' }} />
      </Box>

      <TextField fullWidth label="Photo Name" name="name" value={formData.name} onChange={handleChange} margin="normal" />
      
      <Button fullWidth variant="contained" color="primary" onClick={handleUpdate} disabled={updating} sx={{ mt: 2 }}>
        {updating ? 'Updating...' : 'Update Photo'}
      </Button>
    </Box>
  );
};

export default PhotoEdit;