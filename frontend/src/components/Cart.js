import React from 'react';
import {
  Drawer,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  IconButton,
  Button,
  Box,
  Divider
} from '@mui/material';
import { Delete, Add, Remove, WhatsApp, Close } from '@mui/icons-material';
import { useCart } from '../context/CartContext';

const Cart = ({ open, onClose }) => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getTotalPrice 
  } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    const message = [
      '¡Hola! Quiero hacer este pedido:',
      '',
      ...cartItems.map(item =>
        `- ${item.name}\n  ${parseFloat(item.quantity).toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} x $${item.price.toFixed(2)} ${item.unitType === 'kg' ? 'kg' : 'unidad'} = $${(item.price * item.quantity).toFixed(2)}`
      ),
      '',
      `Total: $${getTotalPrice().toFixed(2)}`,
      '',
      'Gracias.'
    ].join('\n');
    
    const whatsappUrl = `https://wa.me/5491234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '90vw', sm: 400 },
          maxWidth: '400px',
          padding: 3,
          backgroundColor: 'var(--background-white)',
          color: 'var(--text-dark)',
          borderLeft: '1px solid var(--border-color)'
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ color: 'var(--text-dark)', fontWeight: 500 }}>
          Carrito de Compras
        </Typography>
        <IconButton
          onClick={onClose}
          sx={{
            color: 'var(--text-light)',
            '&:hover': {
              color: 'var(--text-dark)',
              backgroundColor: 'var(--background-light)'
            }
          }}
        >
          <Close />
        </IconButton>
      </Box>
      
      {cartItems.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="h6" sx={{ mb: 2, color: 'var(--text-light)' }}>
            Tu carrito está vacío
          </Typography>
          <Typography variant="body2" sx={{ color: 'var(--text-light)' }}>
            Agregá productos al carrito para hacer tu pedido
          </Typography>
        </Box>
      ) : (
        <>
          <List sx={{ mb: 3 }}>
            {cartItems.map((item) => (
              <ListItem key={item.id} sx={{ 
                px: 0, 
                backgroundColor: 'var(--background-light)',
                borderRadius: 2,
                mb: 2,
                border: '1px solid var(--border-color)',
                transition: 'var(--transition)',
                '&:hover': {
                  boxShadow: 'var(--shadow-light)'
                }
              }}>
                <ListItemAvatar sx={{ ml: 2 }}>
                  <Avatar 
                    src={item.image} 
                    alt={item.name}
                    sx={{ border: '1px solid var(--border-color)' }}
                  />
                </ListItemAvatar>
                <ListItemText
                  primary={item.name}
                  secondary={`$${item.price.toFixed(2)} c/u`}
                  sx={{
                    '& .MuiListItemText-primary': { color: 'var(--text-dark)', fontWeight: 500 },
                    '& .MuiListItemText-secondary': { color: 'var(--primary-color)' }
                  }}
                />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pr: 2 }}>
                  <IconButton 
                    size="small"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    sx={{ 
                      color: 'var(--text-dark)',
                      backgroundColor: 'var(--background-white)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 1,
                      transition: 'var(--transition)',
                      '&:hover': { 
                        backgroundColor: 'var(--background-light)',
                        transform: 'scale(1.1)'
                      }
                    }}
                  >
                    <Remove />
                  </IconButton>
                  <Typography sx={{ 
                    minWidth: 30, 
                    textAlign: 'center',
                    color: 'var(--text-dark)',
                    fontWeight: 600
                  }}>
                    {item.quantity}
                  </Typography>
                  <IconButton 
                    size="small"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    sx={{ 
                      color: 'var(--background-white)',
                      backgroundColor: 'var(--primary-color)',
                      borderRadius: 1,
                      transition: 'var(--transition)',
                      '&:hover': { 
                        backgroundColor: 'var(--accent-color)',
                        transform: 'scale(1.1)'
                      }
                    }}
                  >
                    <Add />
                  </IconButton>
                  <IconButton 
                    size="small"
                    onClick={() => removeFromCart(item.id)}
                    sx={{ 
                      color: '#f44336',
                      backgroundColor: 'var(--background-white)',
                      border: '1px solid #f44336',
                      borderRadius: 1,
                      transition: 'var(--transition)',
                      '&:hover': { 
                        backgroundColor: '#f44336',
                        color: 'white',
                        transform: 'scale(1.1)'
                      }
                    }}
                  >
                    <Delete />
                  </IconButton>
                </Box>
              </ListItem>
            ))}
          </List>
          
          <Divider sx={{ my: 2, backgroundColor: 'var(--border-color)' }} />
          
          <Typography variant="h6" gutterBottom sx={{ color: 'var(--primary-color)', fontWeight: 600 }}>
            Total: ${getTotalPrice().toFixed(2)}
          </Typography>
          
          <Box sx={{ mt: 2, display: 'flex', gap: 1, flexDirection: 'column' }}>
            <Button
              variant="contained"
              fullWidth
              onClick={handleCheckout}
              startIcon={<WhatsApp />}
              sx={{ 
                py: 1.5, 
                backgroundColor: '#25D366', 
                fontWeight: 500,
                textTransform: 'none',
                borderRadius: 2,
                transition: 'var(--transition)',
                '&:hover': { 
                  backgroundColor: '#20a85a',
                  transform: 'translateY(-2px)',
                  boxShadow: 'var(--shadow-medium)'
                } 
              }}
            >
              Realizar Pedido por WhatsApp
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={clearCart}
              sx={{
                color: '#f44336',
                borderColor: '#f44336',
                textTransform: 'none',
                borderRadius: 2,
                transition: 'var(--transition)',
                '&:hover': {
                  backgroundColor: 'rgba(244, 67, 54, 0.05)',
                  borderColor: '#f44336',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              Vaciar Carrito
            </Button>
          </Box>
        </>
      )}
    </Drawer>
  );
};

export default Cart;