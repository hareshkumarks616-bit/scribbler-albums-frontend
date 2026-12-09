import { Link as RouterLink } from 'react-router-dom';

// material-ui
import { useMediaQuery, Container, Link, Typography, Stack } from '@mui/material';

// ==============================|| FOOTER - AUTHENTICATION ||============================== //

const AuthFooter = () => {
  const matchDownSM = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  return (
    <Container maxWidth="xl">
      <Stack
        direction={matchDownSM ? 'column' : 'row'}
        justifyContent={matchDownSM ? 'center' : 'space-between'}
        spacing={2}
        textAlign={matchDownSM ? 'center' : 'inherit'}
      >
        <Typography variant="subtitle2" color="secondary" component="span">
          &copy; React Dashboard Template By&nbsp;
          {/* ✅ Changed to a standard href pointing to your public offline.html file */}
          <Link href="/offline.html" target="_blank" variant="subtitle2" underline="hover">
            ScribblerBlogs
          </Link>
        </Typography>

        <Stack direction={matchDownSM ? 'column' : 'row'} spacing={matchDownSM ? 1 : 3} textAlign={matchDownSM ? 'center' : 'inherit'}>
          <Link
            variant="subtitle2"
            color="secondary"
            component={RouterLink}
            to="/privacy-policy"
            underline="hover"
          >
            Privacy Policy
          </Link>
          <Link
            variant="subtitle2"
            color="secondary"
            component={RouterLink}
            to="/about"
            underline="hover"
          >
            About
          </Link>
        </Stack>
      </Stack>
    </Container>
  );
};

export default AuthFooter;