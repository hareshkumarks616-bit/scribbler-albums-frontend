import { useRef, useState, useEffect } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
  Avatar,
  Box,
  ButtonBase,
  CardContent,
  ClickAwayListener,
  Grid,
  Paper,
  Popper,
  Stack,
  Typography,
  Divider,
  Switch,
  FormControlLabel
} from '@mui/material';

// project import
import MainCard from 'components/MainCard';
import Transitions from 'components/@extended/Transitions';
import { useThemeContext } from 'contexts/ThemeContext';

// icons
import { BgColorsOutlined, LogoutOutlined } from '@ant-design/icons';

// assets
import avatar1 from 'assets/images/users/avatar-1.png';
import avatarGroup from 'assets/images/users/avatar-group.png';

const Profile = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  // Hook into the dark mode state
  const { isDarkMode, toggleTheme } = useThemeContext();

  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);

  const [username, setUsername] = useState('Guest');
  const [role, setRole] = useState('user');

  useEffect(() => {
    const storedName = localStorage.getItem('username');
    const storedRole = localStorage.getItem('role');
    if (storedName) setUsername(storedName);
    if (storedRole) setRole(storedRole);
  }, []);

  // ✅ Determine which avatar to show based on the role
  const currentAvatar = role.includes('ADMIN') ? avatarGroup : avatar1;

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleLogout = async () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }
    setOpen(false);
  };


  return (
    <Box sx={{ flexShrink: 0, ml: 0.75 }}>
      <ButtonBase
        sx={{
          p: 0.25,
          // ✅ Dynamic dark mode background logic
          bgcolor: isDark
            ? open
              ? '#262626'
              : 'transparent'
            : open
            ? 'grey.300'
            : 'grey.100',
          borderRadius: 1,
          '&:hover': {
            bgcolor: isDark ? '#262626' : 'secondary.lighter'
          },
          '&:focus-visible': {
            outline: `2px solid ${theme.palette.secondary.dark}`,
            outlineOffset: 2
          }
        }}
        aria-label="open profile"
        ref={anchorRef}
        aria-controls={open ? 'profile-grow' : undefined}
        aria-haspopup="true"
        onClick={handleToggle}
      >
        {/* ✅ THE FIX: Put the Avatar and Username back inside the button! */}
        <Stack direction="row" spacing={1.25} alignItems="center" sx={{ p: 0.5 }}>
          <Avatar alt="profile user" src={currentAvatar} sx={{ width: 32, height: 32 }} />
          <Typography variant="subtitle1" sx={{ color: 'text.primary' }}>
            {username}
          </Typography>
        </Stack>
      </ButtonBase>
      
      <Popper
        placement="bottom-end"
        open={open}
        anchorEl={anchorRef.current}
        transition
        disablePortal
        popperOptions={{
          modifiers: [{ name: 'offset', options: { offset: [0, 9] } }]
        }}
      >
        {({ TransitionProps }) => (
          <Transitions type="fade" in={open} {...TransitionProps}>
            {open && (
              <Paper sx={{ boxShadow: theme.customShadows.z1, width: 290, minWidth: 240, maxWidth: 290 }}>
                <ClickAwayListener onClickAway={handleClose}>
                  <MainCard elevation={0} border={false} content={false}>
                    <CardContent sx={{ px: 2.5, pt: 3, pb: 3 }}>
                      <Grid container justifyContent="center" alignItems="center">
                        <Grid item>
                          <Stack direction="row" spacing={2} alignItems="center">
                            {/* Big dropdown avatar */}
                            <Avatar alt="profile user" src={currentAvatar} sx={{ width: 48, height: 48 }} />
                            <Stack>
                              <Typography variant="h5">{username}</Typography>
                              <Typography variant="body2" color="textSecondary" sx={{ textTransform: 'capitalize' }}>
                                {role}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Grid>
                      </Grid>
                    </CardContent>

                    <Divider />
                    <Box sx={{ p: 2, pb: 0 }}>
                      <FormControlLabel
                        control={<Switch checked={isDarkMode} onChange={toggleTheme} color="primary" />}
                        label={
                          <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <BgColorsOutlined /> Dark Mode
                          </Typography>
                        }
                      />
                    </Box>

                    {/* Logout Button */}
                    <Divider sx={{ mt: 2 }} />
                    <Box sx={{ p: 2 }}>
                      <ButtonBase
                        sx={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-start',
                          p: 1.25,
                          borderRadius: 1,
                          '&:hover': { bgcolor: isDark ? '#262626' : 'primary.lighter' }
                        }}
                        onClick={handleLogout}
                      >
                        <LogoutOutlined style={{ marginRight: 12, fontSize: '1.25rem' }} />
                        <Typography variant="body1">Logout</Typography>
                      </ButtonBase>
                    </Box>
                  </MainCard>
                </ClickAwayListener>
              </Paper>
            )}
          </Transitions>
        )}
      </Popper>
    </Box>
  );
};

export default Profile;