import { Button, TextField, Container } from '@mui/material';
import { fetchPostData } from 'client/client';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthRegister = () => {
  const [email, setEmail] = useState(''); // ✅ Fixed casing
  const [password, setPassword] = useState(''); // ✅ Fixed casing
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [registerError, setRegisterError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedin = localStorage.getItem('token');
    if (isLoggedin) {
      navigate('/', { replace: true }); // ✅ Removed window.location.reload()
    }
  }, [navigate]);

  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = () => {
    return password.length >= 6 && password.length <= 15;
  };

  const handleRegister = async () => {
    // ✅ Renamed for clarity
    setErrors({ email: '', password: '' });

    if (!validateEmail()) {
      setErrors((prevErrors) => ({ ...prevErrors, email: 'Invalid email format' }));
      return;
    }

    if (!validatePassword()) {
      setErrors((prevErrors) => ({ ...prevErrors, password: 'Password must be at least 6 characters' }));
      return;
    }

    fetchPostData('/auth/users/add', { email, password })
      .then(() => {
        setRegisterError('');
        navigate('/login'); // ✅ Fixed capitalization (was Navigate)
      })
      .catch((error) => {
        console.error('Registration error:', error);
        setRegisterError('An error occurred during registration');
      });
  };

  return (
    <Container component="main" maxWidth="xs">
      <TextField
        variant="outlined"
        margin="normal"
        fullWidth
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={!!errors.email}
        helperText={errors.email}
      />
      <TextField
        variant="outlined"
        margin="normal"
        fullWidth
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={!!errors.password} // ✅ Fixed (was errors.email)
        helperText={errors.password} // ✅ Fixed (was errors.email)
      />
      <Button variant="contained" color="primary" fullWidth onClick={handleRegister} sx={{ mt: 2 }}>
        Register
      </Button>
      {registerError && <p style={{ color: 'red' }}> {registerError}</p>}
    </Container>
  );
};

export default AuthRegister;
