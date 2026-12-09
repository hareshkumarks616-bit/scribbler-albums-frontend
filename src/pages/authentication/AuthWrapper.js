import PropTypes from 'prop-types';

// material-ui
import { Box, Grid, IconButton, Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';

// project import
import AuthCard from './AuthCard';
import Logo from 'components/Logo';
import AuthFooter from 'components/cards/AuthFooter';

// Theme Context and Icon
import { useThemeContext } from 'contexts/ThemeContext';
import { BgColorsOutlined } from '@ant-design/icons';

// ==============================|| AUTHENTICATION - WRAPPER ||============================== //

const AuthWrapper = ({ children }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { toggleTheme } = useThemeContext();

  return (
    <Box 
      sx={{ 
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: 'url("/images/background.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark Mode Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.3)',
          zIndex: 0
        }}
      />

      {/* Floating Theme Toggle Button */}
      <Box sx={{ position: 'absolute', top: 24, right: 24, zIndex: 2 }}>
        <Tooltip title="Toggle Dark Mode">
          <IconButton 
            onClick={toggleTheme}
            size="large"
            sx={{
              bgcolor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
              color: isDark ? 'white' : 'black',
              '&:hover': {
                bgcolor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)'
              }
            }}
          >
            <BgColorsOutlined />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Main Layout Container */}
      <Grid
        container
        direction="column"
        sx={{
          minHeight: '100vh',
          position: 'relative', 
          zIndex: 1 
        }}
      >
        {/* Top: Logo */}
        <Grid item xs={12} sx={{ ml: 3, mt: 3 }}>
          <Logo />
        </Grid>
        
        {/* Middle: Auth Card */}
        <Grid 
          item 
          xs={12} 
          container 
          justifyContent="center" 
          alignItems="center" 
          sx={{ flexGrow: 1 }}
        >
          <Grid item>
            <AuthCard>{children}</AuthCard>
          </Grid>
        </Grid>

        {/* ✅ Bottom: Footer - mt: 'auto' forces it to the very bottom */}
        <Grid item xs={12} sx={{ m: 3, mt: 'auto' }}>
          <AuthFooter />
        </Grid>
      </Grid>
    </Box>
  );
};

AuthWrapper.propTypes = {
  children: PropTypes.node
};

export default AuthWrapper;