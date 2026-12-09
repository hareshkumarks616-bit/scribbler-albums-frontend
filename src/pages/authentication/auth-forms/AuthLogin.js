import { Button, TextField, Container, Typography } from '@mui/material';
import { fetchPostData } from 'client/client';
import React, { useState, useEffect } from 'react';

const AuthLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    const isLoggedin = localStorage.getItem('token');
    if (isLoggedin) {
      // Force a hard redirect to the Albums page so the sidebar updates
      window.location.href = '/'; 
    }
  }, []);

  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = () => {
    return password.length >= 6 && password.length <= 15;
  };

  const handleLogin = async (e) => {
    e.preventDefault(); 

    setErrors({ email: '', password: '' });
    setLoginError('');

    if (!validateEmail()) {
      setErrors((prev) => ({ ...prev, email: 'Invalid email format' }));
      return;
    }

    if (!validatePassword()) {
      setErrors((prev) => ({ ...prev, password: 'Password must be at least 6 characters' }));
      return;
    }

fetchPostData('/auth/token', { email, password })
      .then((response) => {
        const { token } = response;

        // 1. Decode the hidden payload inside the JWT token
        const payload = JSON.parse(atob(token.split('.')[1]));
        const userEmail = payload.sub; // e.g., "admin@admin.com"
        const userRole = payload.scope; // e.g., "ADMIN USER"

        // 2. Format the email into a nice username (e.g., "admin@admin.com" -> "Admin")
        let displayUsername = userEmail.split('@')[0]; 
        displayUsername = displayUsername.charAt(0).toUpperCase() + displayUsername.slice(1);

        // 3. Save the actual extracted data
        localStorage.setItem('token', token);
        localStorage.setItem('role', userRole || 'user'); 
        localStorage.setItem('username', displayUsername);

        // Force a hard reload to update the static sidebar menu
        window.location.href = '/';
      });
  };

  return (
    <Container component="main" maxWidth="xs" sx={{ mt: 8 }}>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <TextField
          label="Email"
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          error={!!errors.email} 
          helperText={errors.email} 
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={!!errors.password}
          helperText={errors.password}
        />

        {loginError && (
          <Typography color="error" variant="body2" align="center">
            {loginError}
          </Typography>
        )}

        <Button type="submit" variant="contained" color="primary" fullWidth>
          Login
        </Button>
      </form>
    </Container> 
  );
};

export default AuthLogin;