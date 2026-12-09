import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useParams, useNavigate } from 'react-router-dom';

// Material UI components
import {
  Box,
  Grid,
  Typography,
  Button,
  Card,
  CardMedia,
  IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

// ✅ FIXED: Import the specific file upload fetch function
import { fetchPostBufferData } from '../../client/client';

const AlbumUpload = () => {
  const [images, setImages] = useState([]);
  
  // ✅ FIXED: Use useParams to grab the ID directly from the URL path (/album/3152/upload)
  const { id } = useParams(); 
  const navigate = useNavigate();

  const onDrop = useCallback((acceptedFiles) => {
    const mappedFiles = acceptedFiles.map((file) =>
      Object.assign(file, {
        preview: URL.createObjectURL(file)
      })
    );
    setImages((prev) => [...prev, ...mappedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    multiple: true,
    onDrop
  });

  const removeImage = (file) => {
    setImages((prev) => prev.filter((img) => img !== file));
  };

  const handleUpload = async () => {
    if (!images.length) {
      alert('Please select images first!');
      return;
    }

    const formData = new FormData();
    images.forEach((file) => {
      formData.append('files', file); // Appending file to form data
    });

    try {
      // ✅ FIXED: Use fetchPostBufferData for file uploads
      await fetchPostBufferData(`/albums/${id}/upload-photos`, formData);

      alert('Images uploaded successfully!');
      setImages([]);

      // ✅ FIXED: Redirect back to the specific album page
      navigate(`/album/${id}`);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed!');
    }
  };

  return (
    <Box>
      <Box
        {...getRootProps()}
        sx={{
          border: '2px dashed #ccc',
          borderRadius: 2,
          p: 4,
          textAlign: 'center',
          cursor: 'pointer',
          backgroundColor: isDragActive ? '#f0f0f0' : 'transparent'
        }}
      >
        <input {...getInputProps()} />
        <Typography variant="h6">
          {isDragActive
            ? 'Drop images here...'
            : 'Drag & drop images here, or click to select'}
        </Typography>
      </Box>

      <Grid container spacing={2} mt={2}>
        {images.map((file, index) => (
          <Grid item xs={6} sm={4} md={3} key={index}>
            <Card sx={{ position: 'relative' }}>
              <CardMedia
                component="img"
                height="140"
                image={file.preview}
                alt="preview"
              />
              <IconButton
                size="small"
                onClick={() => removeImage(file)}
                sx={{
                  position: 'absolute',
                  top: 5,
                  right: 5,
                  backgroundColor: 'rgba(255,255,255,0.7)'
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Card>
          </Grid>
        ))}
      </Grid>

      {images.length > 0 && (
        <Box mt={3} textAlign="center">
          <Button variant="contained" onClick={handleUpload}>
            Upload Images
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default AlbumUpload;