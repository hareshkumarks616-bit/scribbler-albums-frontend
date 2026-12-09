import React, { useEffect, useState } from 'react';
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CircularProgress,
  Box,
  CardActions,
  Button,
  CardActionArea
} from '@mui/material';

import { fetchDataWithAuthArrayBuffer, fetchDeleteData } from '../../client/client';
// import { useNavigate } from 'react-router-dom';
import PhotoModel from './PhotoModel'; // ✅ Import your Modal

// ✅ FIXED: Added albumId back into the props!
const PhotoGrid = ({ photos, setPhotos, albumId }) => {
  const [processedPhotos, setProcessedPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null); // State for the Modal

  // const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const processPhotos = async () => {
      try {
        setLoading(true);
        const results = await Promise.all(
          photos.map(async (photo) => {
            try {
              const arrayBuffer = await fetchDataWithAuthArrayBuffer(photo.downloadLink);
              const blob = new Blob([arrayBuffer], { type: 'image/jpeg' });
              const imageUrl = URL.createObjectURL(blob);
              return { ...photo, image: imageUrl };
            } catch {
              return { ...photo, image: photo.url || '' };
            }
          })
        );
        if (isMounted) setProcessedPhotos(results);
      } catch (err) {
        console.error('Error processing photos:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    if (photos && photos.length > 0) {
      processPhotos();
    } else {
      setProcessedPhotos([]);
      setLoading(false);
    }

    return () => {
      isMounted = false;
      processedPhotos.forEach((p) => {
        if (p.image?.startsWith('blob:')) URL.revokeObjectURL(p.image);
      });
    };
  }, [photos]);

  const handleDelete = async (photoId) => {
    const confirmDelete = window.confirm('Delete this photo?');
    if (!confirmDelete) return;

    try {
      // ✅ FIXED: albumId is now properly defined
      await fetchDeleteData(`/albums/${albumId}/photos/${photoId}/delete`);
      setPhotos((prev) => prev.filter((p) => p.id !== photoId));
    } catch (err) {
      console.error('Delete failed:', err);
      alert(err.response?.data?.message || 'Failed to delete photo. Check permissions.');
    }
  };

  const handleDownload = async (photo) => {
    try {
      const arrayBuffer = await fetchDataWithAuthArrayBuffer(photo.downloadLink);
      const blob = new Blob([arrayBuffer], { type: 'image/jpeg' });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = photo.name || 'photo.jpg';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
      alert('Failed to download image');
    }
  };

  // const handleEdit = (photo) => {
  //   ✅ FIXED: albumId is passed safely
  //   navigate(`/photo/edit/${photo.id}`, { state: { photo, albumId } });
  // };

  if (loading) {
    return (
      <Box textAlign="center" mt={4}>
        <CircularProgress />
        <Typography mt={2}>Loading photos...</Typography>
      </Box>
    );
  }

  if (!processedPhotos.length) {
    return <Typography align="center">No photos available in this album.</Typography>;
  }

  return (
    <>
      <Grid container spacing={2}>
        {processedPhotos.map((photo) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={photo.id}>
            <Card>
              {/* ✅ Clicking the image opens the modal */}
              <CardActionArea onClick={() => setSelectedPhoto(photo)}>
                <CardMedia component="img" height="180" image={photo.image} alt={photo.name} />
              </CardActionArea>

              <CardContent>
                <Typography variant="subtitle1" align="center">{photo.name}</Typography>
                <Typography variant="body2" align="center" color="text.secondary">{photo.description}</Typography>
              </CardContent>

              <CardActions sx={{ justifyContent: 'center', gap: 1 }}>
                <Button size="small" variant="contained" onClick={() => handleDownload(photo)}>Download</Button>
                <Button size="small" color="error" variant="contained" onClick={() => handleDelete(photo.id)}>Delete</Button>
                {/* <Button size="small" variant="outlined" onClick={() => handleEdit(photo)}>Edit</Button> */}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ✅ Modal integration */}
      <PhotoModel 
        open={!!selectedPhoto} 
        handleClose={() => setSelectedPhoto(null)} 
        photo={selectedPhoto ? { ...selectedPhoto, url: selectedPhoto.image } : null} 
      />
    </>
  );
};

export default PhotoGrid;