import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Menu,
  MenuItem
} from '@mui/material';
import { ShoppingCart, LocalGroceryStore, Menu as MenuIcon } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = ({ onCartClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getTotalItems } = useCart();
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);

  const menuItems = [
    { label: 'Inicio', path: '/' },
  { label: 'Productos', path: '/products' },
    { label: 'Contacto', path: '/contact' }
  ];

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleMobileMenuItemClick = (path) => {
    navigate(path);
    handleMobileMenuClose();
  };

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

        {/* Menú hamburguesa para móviles */}
        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
          <IconButton
            onClick={handleMobileMenuOpen}
            sx={{
              color: 'var(--primary-color)',
              '&:hover': {
                backgroundColor: 'rgba(46, 125, 50, 0.1)'
              }
            }}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        <Menu
          anchorEl={mobileMenuAnchor}
          open={Boolean(mobileMenuAnchor)}
          onClose={handleMobileMenuClose}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiPaper-root': {
              backgroundColor: 'var(--background-white)',
              border: '1px solid var(--border-color)',
              borderRadius: 2,
              minWidth: 200
            }
          }}
        >
          {menuItems.map((item) => (
            <MenuItem
              key={item.path}
              onClick={() => handleMobileMenuItemClick(item.path)}
              sx={{
                color: location.pathname === item.path ? 'var(--primary-color)' : 'var(--text-dark)',
                backgroundColor: location.pathname === item.path ? 'rgba(46, 125, 50, 0.1)' : 'transparent',
                fontWeight: location.pathname === item.path ? 600 : 400,
                '&:hover': {
                  backgroundColor: 'rgba(46, 125, 50, 0.1)',
                  color: 'var(--primary-color)'
                }
              }}
            >
              {item.label}
            </MenuItem>
          ))}
        </Menu>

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