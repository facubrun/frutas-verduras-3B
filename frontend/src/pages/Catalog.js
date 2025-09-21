import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Box,
  TextField,
  InputAdornment,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton
} from '@mui/material';
import { Search, Add, Remove } from '@mui/icons-material';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

const Catalog = () => {
  const { getCategories, getProductsByCategory, searchProducts } = useProducts();
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Todas');
  const [quantities, setQuantities] = useState({});

  const categories = getCategories();
  
  const filteredProducts = searchTerm 
    ? searchProducts(searchTerm).filter(product => 
        categoryFilter === 'Todas' || product.category === categoryFilter
      )
    : getProductsByCategory(categoryFilter);


  const handleQuantityInput = (product, value) => {
    let val = value;
    if (product.unitType === 'kg') {
      val = val.replace(',', '.');
      if (!/^\d*\.?\d*$/.test(val)) return;
      setQuantities(prev => ({ ...prev, [product.id]: val }));
    } else {
      // Solo enteros positivos
      if (!/^\d*$/.test(val)) return;
      setQuantities(prev => ({ ...prev, [product.id]: val }));
    }
  };

  const handleQuantityBlur = (product) => {
    let val = quantities[product.id];
    if (product.unitType === 'kg') {
      val = parseFloat(val);
      if (isNaN(val) || val <= 0) val = 0.5;
      setQuantities(prev => ({ ...prev, [product.id]: val }));
    } else {
      val = parseInt(val);
      if (isNaN(val) || val <= 0) val = 1;
      setQuantities(prev => ({ ...prev, [product.id]: val }));
    }
  };

  const handleQuantityChange = (productId, change) => {
    setQuantities(prev => {
      const current = parseFloat(prev[productId] || 1);
      let next = current + change;
      if (next < 0.5) next = 0.5;
      return { ...prev, [productId]: productId in prev ? next : 1 };
    });
  };

  const getQuantity = (productId, unitType) => {
    let val = quantities[productId];
    if (unitType === 'kg') {
      val = parseFloat(val);
      if (isNaN(val) || val <= 0) return 0.5;
      return val;
    } else {
      val = parseInt(val);
      if (isNaN(val) || val <= 0) return 1;
      return val;
    }
  };

  const handleAddToCart = (product) => {
    const quantity = getQuantity(product.id, product.unitType);
    addToCart(product, quantity);
    setQuantities(prev => ({
      ...prev,
      [product.id]: product.unitType === 'kg' ? 0.5 : 1
    }));
  };

  return (
    <Box sx={{ 
      backgroundColor: 'var(--background-light)',
      minHeight: '100vh'
    }}>
      {/* Hero Section */}
      {/* Hero Section eliminada por estar vacía */}

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Filtros */}
        <Box 
          sx={{ 
            backgroundColor: 'var(--background-white)',
            borderRadius: 2,
            p: 4,
            mb: 6,
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-light)'
          }}
        >
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'var(--background-light)',
                    borderRadius: 2,
                    color: 'var(--text-dark)',
                    transition: 'var(--transition)',
                    '& fieldset': {
                      borderColor: 'var(--border-color)'
                    },
                    '&:hover fieldset': {
                      borderColor: 'var(--primary-color)'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: 'var(--primary-color)'
                    }
                  },
                  '& .MuiInputBase-input::placeholder': {
                    color: 'var(--text-light)'
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: 'var(--primary-color)' }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl 
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'var(--background-light)',
                    borderRadius: 2,
                    color: 'var(--text-dark)',
                    transition: 'var(--transition)',
                    '& fieldset': {
                      borderColor: 'var(--border-color)'
                    },
                    '&:hover fieldset': {
                      borderColor: 'var(--primary-color)'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: 'var(--primary-color)'
                    }
                  },
                  '& .MuiInputLabel-root': {
                    color: 'var(--text-light)',
                    '&.Mui-focused': {
                      color: 'var(--primary-color)'
                    }
                  }
                }}
              >
                <InputLabel>Categoría</InputLabel>
                <Select
                  value={categoryFilter}
                  label="Categoría"
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  sx={{
                    '& .MuiSelect-icon': {
                      color: 'var(--primary-color)'
                    }
                  }}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        backgroundColor: 'var(--background-white)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 2,
                        '& .MuiMenuItem-root': {
                          color: 'var(--text-dark)',
                          transition: 'var(--transition)',
                          '&:hover': {
                            backgroundColor: 'rgba(46, 125, 50, 0.1)'
                          },
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(46, 125, 50, 0.15)',
                            color: 'var(--primary-color)'
                          }
                        }
                      }
                    }
                  }}
                >
                  {categories.map(category => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        {/* Productos Grid */}
        {filteredProducts.length === 0 ? (
          <Box 
            textAlign="center" 
            py={8}
            sx={{
              backgroundColor: 'var(--background-white)',
              borderRadius: 2,
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-light)'
            }}
          >
            <Typography variant="h5" sx={{ mb: 2, color: 'var(--text-dark)', fontWeight: 500 }}>
              No se encontraron productos
            </Typography>
            <Typography variant="body1" sx={{ color: 'var(--text-light)' }}>
              Probá con otra búsqueda o categoría diferente
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {filteredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    borderRadius: 2,
                    backgroundColor: 'var(--background-white)',
                    border: '1px solid var(--border-color)',
                    boxShadow: 'var(--shadow-light)',
                    transition: 'var(--transition)',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 'var(--shadow-medium)',
                    }
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={product.image}
                      alt={product.name}
                      sx={{ 
                        objectFit: 'cover',
                      }}
                    />
                    <Chip 
                      label={product.category} 
                      size="small" 
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        fontWeight: 500,
                        borderRadius: 1
                      }}
                    />
                  </Box>
                  
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                    <Typography 
                      variant="h6" 
                      component="h3" 
                      gutterBottom
                      sx={{ 
                        fontWeight: 500,
                        mb: 1,
                        lineHeight: 1.3,
                        color: 'var(--text-dark)'
                      }}
                    >
                      {product.name}
                    </Typography>
                    
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        mb: 2, 
                        flexGrow: 1,
                        lineHeight: 1.5,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        color: 'var(--text-light)'
                      }}
                    >
                      {product.description}
                    </Typography>
                    
                    <Typography>
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <Typography 
                        variant="h6" 
                        fontWeight="600"
                        sx={{ color: 'var(--primary-color)' }}
                      >
                        ${product.price.toFixed(2)}
                      </Typography>
                      <Typography 
                        variant="body2"
                        sx={{ color: 'var(--text-light)', fontWeight: 400 }}
                      >
                        / {product.unitType === 'kg' ? 'kg' : 'unidad'}
                      </Typography>
                    </Box>

                    {/* Selector de cantidad y unidad */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3, gap: 1 }}>
                      <IconButton
                        size="small"
                        onClick={() => handleQuantityChange(product.id, product.unitType === 'kg' ? -0.5 : -1)}
                        sx={{ 
                          backgroundColor: 'var(--background-light)',
                          color: 'var(--text-dark)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 1,
                          transition: 'var(--transition)',
                          '&:hover': { 
                            backgroundColor: 'var(--border-color)',
                            transform: 'scale(1.1)'
                          }
                        }}
                      >
                        <Remove />
                      </IconButton>
                      <TextField
                        value={quantities[product.id] ?? (product.unitType === 'kg' ? 0.5 : 1)}
                        onChange={e => handleQuantityInput(product, e.target.value)}
                        onBlur={() => handleQuantityBlur(product)}
                        inputProps={{
                          style: { textAlign: 'center', width: 50, fontWeight: 500, color: 'var(--text-dark)' },
                          min: product.unitType === 'kg' ? 0.5 : 1,
                          step: product.unitType === 'kg' ? 0.1 : 1,
                          type: 'text',
                          inputMode: product.unitType === 'kg' ? 'decimal' : 'numeric',
                        }}
                        size="small"
                        sx={{
                          width: 60,
                          mx: 1,
                          '& .MuiInputBase-root': {
                            borderRadius: 1,
                            backgroundColor: 'var(--background-light)',
                            fontWeight: 500,
                          },
                          '& input': {
                            textAlign: 'center',
                            fontWeight: 500,
                            color: 'var(--text-dark)'
                          }
                        }}
                      />
                      <Typography sx={{ color: 'var(--text-light)', fontWeight: 400, minWidth: 40, textAlign: 'left' }}>
                        {product.unitType === 'kg' ? 'kg' : 'unidad'}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => handleQuantityChange(product.id, product.unitType === 'kg' ? 0.5 : 1)}
                        sx={{ 
                          backgroundColor: 'var(--primary-color)',
                          color: 'white',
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
                    </Box>

                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() => handleAddToCart(product)}
                      sx={{
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        fontWeight: 600,
                        textTransform: 'none',
                        borderRadius: 2,
                        py: 1.5,
                        transition: 'var(--transition)',
                        '&:hover': {
                          backgroundColor: 'var(--accent-color)',
                          transform: 'translateY(-2px)',
                          boxShadow: 'var(--shadow-medium)'
                        }
                      }}
                    >
                      Agregar al Carrito
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Catalog;