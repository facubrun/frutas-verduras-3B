import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  BottomNavigation, 
  BottomNavigationAction, 
  Paper, 
  Box, 
  Typography, 
  Chip,
  IconButton 
} from '@mui/material';
import { Home, Calculate, Inventory, Receipt, Settings, Logout, AccessTime } from '@mui/icons-material';
import authService from '../services/authService';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [daysRemaining, setDaysRemaining] = useState(0);

  useEffect(() => {
    const currentUser = authService.getUser();
    setUser(currentUser);
    setDaysRemaining(authService.getDaysRemaining());
  }, []);
  
  const getValueFromPath = (path) => {
    switch (path) {
      case '/': return 0;
      case '/calculadora': return 1;
      case '/productos': return 2;
      case '/ventas': return 3;
      case '/configuracion': return 4;
      default: return 0;
    }
  };

  const handleChange = (event, newValue) => {
    const paths = ['/', '/calculadora', '/productos', '/ventas', '/configuracion'];
    navigate(paths[newValue]);
  };

  const handleLogout = () => {
    authService.logout();
  };

  return (
    <>
      {/* Barra superior con info de suscripción */}
      <Paper 
        sx={{ 
          position: 'fixed', 
          top: 0, 
          left: 0,
          right: 0,
          zIndex: 1001,
          padding: '0.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: user?.es_admin ? '#4caf50' : (daysRemaining > 0 ? '#2196f3' : '#f44336')
        }} 
        elevation={2}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="body2" style={{ color: 'white' }}>
            {user?.nombre_completo || user?.username}
          </Typography>
          
          {!user?.es_admin && (
            <Chip 
              icon={<AccessTime />}
              label={daysRemaining > 0 ? `${daysRemaining} días` : 'Expirado'}
              size="small"
              style={{ 
                backgroundColor: 'rgba(255,255,255,0.2)', 
                color: 'white' 
              }}
            />
          )}
        </Box>

        <IconButton onClick={handleLogout} size="small" style={{ color: 'white' }}>
          <Logout />
        </IconButton>
      </Paper>

      {/* Navegación inferior */}
      <Paper 
        sx={{ 
          position: 'fixed', 
          bottom: 0, 
          left: '50%', 
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '400px',
          zIndex: 1000
        }} 
        elevation={3}
      >
        <BottomNavigation
          value={getValueFromPath(location.pathname)}
          onChange={handleChange}
          showLabels
        >
          <BottomNavigationAction label="Inicio" icon={<Home />} />
          <BottomNavigationAction label="Calculadora" icon={<Calculate />} />
          <BottomNavigationAction label="Productos" icon={<Inventory />} />
          <BottomNavigationAction label="Ventas" icon={<Receipt />} />
          <BottomNavigationAction label="Config" icon={<Settings />} />
        </BottomNavigation>
      </Paper>
    </>
  );
};

export default Navigation;