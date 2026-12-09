import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import { AppBar, IconButton, Toolbar, useMediaQuery } from '@mui/material';

// project import
import AppBarStyled from './AppBarStyled';
import HeaderContent from './HeaderContent';

// assets
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';

// ==============================|| MAIN LAYOUT - HEADER ||============================== //

const Header = ({ open, handleDrawerToggle }) => {
  const theme = useTheme();
  const matchDownMD = useMediaQuery(theme.breakpoints.down('lg'));

  // ✅ Here is where the dark mode logic belongs!
  const isDark = theme.palette.mode === 'dark';
  const iconBackColor = isDark ? 'transparent' : 'grey.100'; 
  const iconBackColorOpen = isDark ? '#262626' : 'grey.200';

  const iconProps = {
    color: 'text.primary',
    bgcolor: open ? iconBackColorOpen : iconBackColor,
    ml: { xs: 0, lg: -2 },
    '&:hover': {
      bgcolor: isDark ? '#262626' : 'grey.200'
    }
  };

  const mainHeader = (
    <Toolbar>
      <IconButton
        disableRipple
        aria-label="open drawer"
        onClick={handleDrawerToggle}
        edge="start"
        color="secondary"
        sx={iconProps} // ✅ Applies our fixed colors
      >
        {!open ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
      </IconButton>
      
      {/* This renders the Profile/Search component we fixed above */}
      <HeaderContent /> 
    </Toolbar>
  );

  return (
    <>
      {!matchDownMD ? (
        <AppBarStyled open={open} {...theme}>
          {mainHeader}
        </AppBarStyled>
      ) : (
        <AppBar {...theme}>
          {mainHeader}
        </AppBar>
      )}
    </>
  );
};

Header.propTypes = {
  open: PropTypes.bool,
  handleDrawerToggle: PropTypes.func
};

export default Header;