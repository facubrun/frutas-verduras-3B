import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box
} from '@mui/material';
import { ShoppingCart, LocalGroceryStore } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = ({ onCartClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getTotalItems } = useCart();

  const menuItems = [
    { label: 'Inicio', path: '/' },
  { label: 'Productos', path: '/products' },
    { label: 'Contacto', path: '/contact' }
  ];

  return (
    <AppBar position="fixed" sx={{ 
      backgroundColor: 'var(--background-white)',
      borderBottom: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-light)'
    }}>
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          onClick={() => navigate('/')}
          sx={{ 
            mr: 2,
            color: 'var(--primary-color)',
            '&:hover': {
              backgroundColor: 'rgba(46, 125, 50, 0.1)'
            }
          }}
        >
          <LocalGroceryStore />
        </IconButton>
        
        <Typography variant="h6" component="div" sx={{ 
          flexGrow: 1,
          color: 'var(--text-dark)',
          fontWeight: 600
        }}>
          Frutas y Verduras 3B
        </Typography>

        <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
          {menuItems.map((item) => (
            <Button
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{
                color: location.pathname === item.path ? 'var(--primary-color)' : 'var(--text-light)',
                backgroundColor: location.pathname === item.path ? 'rgba(46, 125, 50, 0.1)' : 'transparent',
                mx: 1,
                fontWeight: 500,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(46, 125, 50, 0.1)',
                  color: 'var(--primary-color)'
                }
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        <IconButton
          onClick={onCartClick}
          sx={{ 
            ml: 1,
            color: 'var(--primary-color)',
            '&:hover': {
              backgroundColor: 'rgba(46, 125, 50, 0.1)'
            }
          }}
        >
          <Badge 
            badgeContent={getTotalItems()} 
            sx={{
              '& .MuiBadge-badge': {
                backgroundColor: 'var(--primary-color)',
                color: 'white'
              }
            }}
          >
            <ShoppingCart />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;