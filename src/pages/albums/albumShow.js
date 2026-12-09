import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import Header from './Header'; 
import PhotoGrid from './PhotoGrid';
import ErrorBoundary from './ErrorBoundary';

import { Typography, Box, CircularProgress } from '@mui/material';
import { fetchDataWithAuth, fetchDeleteData } from '../../client/client';

const AlbumShow = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [album, setAlbum] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getAlbumData = async () => {
      try {
        setLoading(true);
        const response = await fetchDataWithAuth(`/albums/${id}`);
        setAlbum(response);
        setPhotos(response?.photos || []);
      } catch (err) {
        console.error(err);
        setError('Failed to load album data');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      getAlbumData();
    }
  }, [id]);

  const handleUploadClick = () => {
    navigate(`/album/${id}/upload`);
  };

 const handleDeleteAlbum = async () => {
    const confirmDelete = window.confirm('Are you sure you want to delete this entire album? This cannot be undone.');
    if (!confirmDelete) return;

    try {
      await fetchDeleteData(`/albums/${id}/delete`);
      alert('Album deleted successfully');
      navigate('/'); 
    } catch (err) {
      console.error('Delete failed:', err);
      // ✅ Now it will show the ACTUAL error sent from Java, not our hardcoded guess
      const errorMessage = typeof err.response?.data === 'string' 
        ? err.response.data 
        : err.message || 'Unknown error occurred';
      
      alert(`Backend Error: ${errorMessage}`);
    }
  };


  if (loading) {
    return (
      <Box textAlign="center" mt={4}>
        <CircularProgress />
        <Typography mt={2}>Loading album...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center">
        {error}
      </Typography>
    );
  }

  return (
    <div>
      <Header
        title={album?.name || 'Album'}
        albumId={id} 
        onUploadClick={handleUploadClick}
        onDeleteClick={handleDeleteAlbum} 
      />

      <Box p={2}>
        <Typography variant="h5" mb={2}>
          Album: {album?.name || 'Untitled'}
        </Typography>

        <ErrorBoundary>
          {photos.length === 0 ? (
            <Typography align="center">
              No photos in this album yet.
            </Typography>
          ) : (
            <PhotoGrid
              photos={photos}
              setPhotos={setPhotos}
              albumId={id}
            />
          )}
        </ErrorBoundary>
      </Box>
    </div>
  );
};

export default AlbumShow;