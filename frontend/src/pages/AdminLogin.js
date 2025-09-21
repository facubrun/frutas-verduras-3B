import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import { validateAdminToken } from '../config/admin';

const AdminLogin = ({ onLogin }) => {
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateAdminToken(token)) {
      localStorage.setItem('admin_token', token);
      setError('');
      onLogin();
    } else {
      setError('Token incorrecto');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background-light)' }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2, minWidth: 320 }}>
        <Typography variant="h5" sx={{ mb: 2, color: 'var(--primary-color)', fontWeight: 600 }}>
          Acceso Administrador
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Token de acceso"
            variant="outlined"
            fullWidth
            value={token}
            onChange={e => setToken(e.target.value)}
            sx={{ mb: 2 }}
            autoFocus
          />
          {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Ingresar
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default AdminLogin;
