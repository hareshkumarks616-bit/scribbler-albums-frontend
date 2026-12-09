import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { fetchPostData } from '../../client/client';

const AddAlbum = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = 'Album name is required';
      isValid = false;
    }

    if (!formData.description.trim()) {
      tempErrors.description = 'Description is required';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) return;

    try {
      // ✅ FIXED: Updated to match your backend Swagger route exactly
      await fetchPostData('/albums/add', formData);
      navigate('/');
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          setSubmitError('Unauthorized. Please login again.');
        } else {
          setSubmitError(error.response.data?.message || 'Something went wrong');
        }
      } else {
        setSubmitError('Network error. Please try again.');
      }
    }
  };

  return (
    <Box sx={{ maxWidth: 600, margin: 'auto', padding: 3 }}>
      <Typography variant="h4" gutterBottom>
        Add New Album
      </Typography>

      {submitError && (
        <Typography color="error" sx={{ mb: 2 }}>
          {submitError}
        </Typography>
      )}

      <form onSubmit={handleSubmit}>
        <TextField
          name="name"
          label="Album Name"
          value={formData.name}
          onChange={handleInputChange}
          error={!!errors.name}
          helperText={errors.name}
          fullWidth
          margin="normal"
        />

        <TextField
          name="description"
          label="Description"
          value={formData.description}
          onChange={handleInputChange}
          error={!!errors.description}
          helperText={errors.description}
          fullWidth
          margin="normal"
          multiline
          rows={4}
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 }}
        >
          Add Album
        </Button>
      </form>
    </Box>
  );
};

export default AddAlbum;