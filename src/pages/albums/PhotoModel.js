import React from 'react';
import {
  Modal,
  Box,
  Typography,
  Button
} from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '90%',
  maxWidth: 600,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 2,
  borderRadius: 2,
  textAlign: 'center'
};

const PhotoModel = ({ open, handleClose, photo }) => {
  const downloadPhoto = (url) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = 'photo.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!photo) return null;

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <img
          src={photo.url}
          alt={photo.title}
          style={{ width: '100%', maxHeight: 400, objectFit: 'cover' }}
        />
        <Typography mt={2} variant="h6">
          {photo.title}
        </Typography>
        <Box mt={2} display="flex" justifyContent="center" gap={2}>
          <Button
            variant="contained"
            onClick={() => downloadPhoto(photo.url)}
          >
            Download
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={handleClose}
          >
            Close
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default PhotoModel;