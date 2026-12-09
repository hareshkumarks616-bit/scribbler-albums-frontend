import React, { useEffect, useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchDataWithAuth, fetchPostData } from '../../client/client';

const AlbumEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [album, setAlbum] = useState({
    name: '',
    description: ''
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchAlbum = async () => {
      try {
        const response = await fetchDataWithAuth(`/albums/${id}`);
        setAlbum(response);
      } catch (error) {
        console.error('Error fetching album:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlbum();
  }, [id]);

  const handleChange = (e) => {
    setAlbum({
      ...album,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async () => {
    setUpdating(true);
    try {
      // ✅ FIXED: Changed to POST and added /update to match Swagger
      await fetchPostData(`/albums/${id}/update`, album);
      alert('Album updated successfully!');
      navigate(-1);
    } catch (error) {
      console.error('Update failed:', error);
      alert('Failed to update album');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box maxWidth={400} mx="auto" mt={5}>
      <Typography variant="h5" gutterBottom align="center">
        Edit Album
      </Typography>

      <TextField
        fullWidth
        label="Album Name"
        name="name"
        value={album.name}
        onChange={handleChange}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Description"
        name="description"
        value={album.description}
        onChange={handleChange}
        margin="normal"
        multiline
        rows={3}
      />

      <Button
        fullWidth
        variant="contained"
        color="primary"
        onClick={handleUpdate}
        disabled={updating}
        sx={{ mt: 2 }}
      >
        {updating ? 'Updating...' : 'Update Album'}
      </Button>
    </Box>
  );
};

export default AlbumEdit;