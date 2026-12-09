// material-ui
import { Box, useMediaQuery } from '@mui/material';

// project import
import Search from './Search';
import Profile from './Profile';
import Notification from './Notification';
import MobileSection from './MobileSection';

// ==============================|| HEADER - CONTENT ||============================== //

const HeaderContent = () => {
  const matchesXs = useMediaQuery((theme) => theme.breakpoints.down('md'));

  return (
    <>
      {/* 1. Search Bar on the Left (Hides on very small mobile screens) */}
      {!matchesXs && <Search />}
      {matchesXs && <Box sx={{ width: '100%', ml: 1 }} />}
      
      {/* 2. The Invisible Spring: This pushes the icons to the far right */}
      <Box sx={{ flexGrow: 1 }} />

      {/* 3. Icons on the Right */}
      <Notification />
      {/* ✅ THE FIX: Removed the screen size check so the Profile NEVER hides! */}
      <Profile />
      
      {/* 4. Mobile Menu (Three dots for extra mobile options) */}
      {matchesXs && <MobileSection />}
    </>
  );
};

export default HeaderContent;