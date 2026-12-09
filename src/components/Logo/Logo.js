import { Typography, Box } from '@mui/material';
import scribblerLogo from 'assets/images/scribbler-logo.png'; 

const Logo = () => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      {/* Renders your custom tile image */}
      <img src={scribblerLogo} alt="Scribbler Logo" style={{ width: '40px', borderRadius: '4px' }} />
      
      {/* Renders the updated text */}
      <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
        Scribbler <span style={{ color: '#1890ff' }}>Albums</span>
      </Typography>
    </Box>
  );
};

export default Logo;