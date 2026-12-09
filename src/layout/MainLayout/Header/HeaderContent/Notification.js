import { useRef, useState, useEffect } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
  Avatar,
  Badge,
  Box,
  ClickAwayListener,
  IconButton,
  List,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Paper,
  Popper,
  Typography,
  useMediaQuery
} from '@mui/material';

// project import
import MainCard from 'components/MainCard';
import Transitions from 'components/@extended/Transitions';

// assets
import { BellOutlined, CloseOutlined, UserOutlined } from '@ant-design/icons';

const Notification = () => {
  const theme = useTheme();
  const matchesXs = useMediaQuery(theme.breakpoints.down('md'));
  const isDark = theme.palette.mode === 'dark';

  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState('user');
  const [username, setUsername] = useState('Guest');
  
  // Track the notification count
  const [badgeCount, setBadgeCount] = useState(1); 

  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    const storedName = localStorage.getItem('username');

    if (storedRole) setRole(storedRole);
    if (storedName) setUsername(storedName);
  }, []);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
    setBadgeCount(0); 
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }
    setOpen(false);
  };

  // ✅ Swapped out static light greys for dynamic theme colors
  const iconBackColorOpen = isDark ? '#262626' : 'grey.300';
  const iconBackColor = isDark ? '#141414' : 'grey.100';

  return (
    <Box sx={{ flexShrink: 0, ml: 0.75 }}>
      <IconButton
        disableRipple
        color="secondary"
        sx={{ 
          color: 'text.primary', 
          bgcolor: open ? iconBackColorOpen : iconBackColor,
          '&:hover': {
            bgcolor: isDark ? '#262626' : 'grey.200'
          }
        }}
        ref={anchorRef}
        onClick={handleToggle}
      >
        <Badge badgeContent={badgeCount} color="primary">
          <BellOutlined />
        </Badge>
      </IconButton>
      <Popper
        placement={matchesXs ? 'bottom' : 'bottom-end'}
        open={open}
        anchorEl={anchorRef.current}
        transition
        disablePortal
        popperOptions={{
          modifiers: [{ name: 'offset', options: { offset: [matchesXs ? -5 : 0, 9] } }]
        }}
      >
        {({ TransitionProps }) => (
          <Transitions type="fade" in={open} {...TransitionProps}>
            <Paper sx={{ boxShadow: theme.customShadows.z1, width: '100%', minWidth: 285, maxWidth: 420 }}>
              <ClickAwayListener onClickAway={handleClose}>
                <MainCard
                  title="Notifications"
                  elevation={0}
                  border={false}
                  content={false}
                  secondary={
                    <IconButton size="small" onClick={handleToggle}>
                      <CloseOutlined />
                    </IconButton>
                  }
                >
                  <List component="nav" sx={{ p: 0 }}>
                    <ListItemButton>
                      <ListItemAvatar>
                        <Avatar sx={{ color: 'primary.main', bgcolor: isDark ? '#262626' : 'primary.lighter' }}>
                          <UserOutlined />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: role === 'admin' ? 'bold' : 'normal',
                              color: role === 'admin' ? 'primary.main' : 'text.primary'
                            }}
                          >
                            {role === 'admin'
                              ? `Welcome ADMIN! Good to see you, ${username}.`
                              : `Welcome to the Dashboard, ${username}!`}
                          </Typography>
                        }
                      />
                    </ListItemButton>
                  </List>
                </MainCard>
              </ClickAwayListener>
            </Paper>
          </Transitions>
        )}
      </Popper>
    </Box>
  );
};

export default Notification;