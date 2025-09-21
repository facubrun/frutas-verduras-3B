import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Grid,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Divider,
  Fab,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Store,
  Inventory
} from '@mui/icons-material';
import { useProducts } from '../context/ProductContext';
import ImageUploader from '../components/ImageUploader';

const AdminPanel = () => {
  // Estados para CRUD de productos
  const [productForm, setProductForm] = useState({
    id: '',
    name: '',
    price: '',
    originalPrice: '',
    category: '',
    unitType: 'kg',
    image: '',
    description: '',
    isFeatured: false,
    isOnSale: false,
    featuredReason: '',
    discount: 0
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const { products, addProduct, updateProduct, deleteProduct } = useProducts();

  const resetForm = () => {
    setProductForm({
      id: '',
      name: '',
      price: '',
      originalPrice: '',
      category: '',
      unitType: 'kg',
      image: '',
      description: '',
      isFeatured: false,
      isOnSale: false,
      featuredReason: '',
      discount: 0
    });
  };

  const handleOpenDialog = (product = null) => {
    if (product) {
      setProductForm(product);
      setIsEditing(true);
    } else {
      resetForm();
      setIsEditing(false);
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    resetForm();
    setIsEditing(false);
  };

  const handleSubmit = () => {
    if (!productForm.name || !productForm.price || !productForm.category) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    const productData = {
      ...productForm,
      price: parseFloat(productForm.price),
      originalPrice: productForm.originalPrice ? parseFloat(productForm.originalPrice) : null,
      discount: productForm.discount ? parseInt(productForm.discount) : 0,
      id: isEditing ? productForm.id : Date.now().toString(),
      unitType: productForm.unitType || 'kg'
    };

    if (isEditing) {
      updateProduct(productData.id, productData);
      alert('Producto actualizado exitosamente');
    } else {
      addProduct(productData);
      alert('Producto agregado exitosamente');
    }

    handleCloseDialog();
  };

  const handleDelete = (productId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      deleteProduct(productId);
      alert('Producto eliminado exitosamente');
    }
  };

  const handleInputChange = (field, value) => {
    setProductForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Box sx={{ 
      backgroundColor: 'var(--background-light)',
      minHeight: '100vh',
      py: 4,
      pt: { xs: 10, sm: 12 }
    }}>
      <Container maxWidth="lg">
        {/* Título principal */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Store sx={{ fontSize: 40, color: 'var(--primary-color)', mb: 1 }} />
          <Typography
            variant="h4"
            component="h1"
            sx={{ fontWeight: 600, color: 'var(--text-dark)', mb: 1 }}
          >
            Administración de productos
          </Typography>
          <Typography
            variant="body1"
            sx={{ fontWeight: 400, color: 'var(--text-light)', maxWidth: 500, mx: 'auto' }}
          >
            Agregá, editá o eliminá productos de tu tienda.
          </Typography>
        </Box>
        {/* Estadísticas */}
        <Grid container spacing={3} sx={{ mt: 2, mb: 4 }}>
          <Grid item xs={12} md={6}>
            <Card sx={{ backgroundColor: 'var(--background-white)', borderRadius: 2, boxShadow: 'var(--shadow-light)', p: 2 }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Inventory sx={{ fontSize: 36, color: 'var(--primary-color)', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: 'var(--text-dark)' }}>
                  {products.length}
                </Typography>
                <Typography variant="body2" sx={{ color: 'var(--text-light)', fontWeight: 400 }}>
                  Productos totales
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card sx={{ backgroundColor: 'var(--background-white)', borderRadius: 2, boxShadow: 'var(--shadow-light)', p: 2 }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Store sx={{ fontSize: 36, color: 'var(--primary-color)', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: 'var(--text-dark)' }}>
                  {new Set(products.map(p => p.category)).size}
                </Typography>
                <Typography variant="body2" sx={{ color: 'var(--text-light)', fontWeight: 400 }}>
                  Categorías
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        <Fab
          color="primary"
          aria-label="Agregar producto"
          onClick={() => handleOpenDialog()}
          sx={{
            position: 'fixed',
            bottom: 32,
            right: 32,
            zIndex: 1200,
            backgroundColor: 'var(--primary-color)',
            color: 'white',
            boxShadow: 'var(--shadow-medium)',
            transition: 'var(--transition)',
            '&:hover': {
              backgroundColor: 'var(--accent-color)',
              boxShadow: 'var(--shadow-dark)',
              transform: 'scale(1.1)'
            },
            '&:active': {
              transform: 'scale(1.05)'
            }
          }}
        >
          <Add sx={{ fontSize: 28 }} />
        </Fab>

        <Card sx={{ backgroundColor: 'var(--background-white)', borderRadius: 2, boxShadow: 'var(--shadow-light)', mb: 4 }}>
          <CardContent>
            <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid var(--border-color)' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: 'var(--background-light)' }}>
                    <TableCell sx={{ fontWeight: 500, color: 'var(--text-dark)' }}>Imagen</TableCell>
                    <TableCell sx={{ fontWeight: 500, color: 'var(--text-dark)' }}>Nombre</TableCell>
                    <TableCell sx={{ fontWeight: 500, color: 'var(--text-dark)' }}>Precio</TableCell>
                    <TableCell sx={{ fontWeight: 500, color: 'var(--text-dark)' }}>Estado</TableCell>
                    <TableCell sx={{ fontWeight: 500, color: 'var(--text-dark)' }}>Categoría</TableCell>
                    <TableCell sx={{ fontWeight: 500, color: 'var(--text-dark)' }}>Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id} sx={{ '&:hover': { backgroundColor: 'var(--background-light)' } }}>
                      <TableCell>
                        <Box
                          component="img"
                          src={product.image}
                          alt={product.name}
                          sx={{
                            width: 48,
                            height: 48,
                            objectFit: 'cover',
                            borderRadius: 2,
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'var(--background-light)',
                            display: 'block',
                            mx: 'auto',
                            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
                          }}
                          onError={e => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/48x48?text=Sin+img'; }}
                        />
                      </TableCell>
                      <TableCell sx={{ color: 'var(--text-dark)', fontWeight: 400 }}>
                        {product.name}
                      </TableCell>
                      <TableCell sx={{ color: 'var(--text-dark)', fontWeight: 400 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            ${product.price}
                          </Typography>
                          {product.isOnSale && product.originalPrice && (
                            <Typography 
                              variant="caption" 
                              sx={{ 
                                textDecoration: 'line-through', 
                                color: 'var(--text-light)',
                                fontSize: '0.75rem'
                              }}
                            >
                              ${product.originalPrice}
                            </Typography>
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                          {product.isFeatured && (
                            <Chip 
                              label="Destacado"
                              size="small"
                              sx={{ 
                                backgroundColor: 'var(--primary-color)', 
                                color: 'white',
                                fontSize: '0.75rem',
                                height: 24
                              }}
                            />
                          )}
                          {product.isOnSale && (
                            <Chip 
                              label={`Oferta -${product.discount}%`}
                              size="small"
                              sx={{ 
                                backgroundColor: '#ff4444', 
                                color: 'white',
                                fontSize: '0.75rem',
                                height: 24
                              }}
                            />
                          )}
                          {!product.isFeatured && !product.isOnSale && (
                            <Chip 
                              label="Normal"
                              size="small"
                              sx={{ 
                                backgroundColor: 'var(--background-light)', 
                                color: 'var(--text-light)',
                                fontSize: '0.75rem',
                                height: 24
                              }}
                            />
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={product.category}
                          sx={{ backgroundColor: 'var(--background-light)', color: 'var(--primary-color)', borderRadius: 1, fontWeight: 400 }}
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton
                          onClick={() => handleOpenDialog(product)}
                          sx={{ color: 'var(--primary-color)', mr: 1, '&:hover': { backgroundColor: 'var(--background-light)' } }}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          onClick={() => handleDelete(product.id)}
                          sx={{ color: '#f44336', '&:hover': { backgroundColor: 'rgba(244,67,54,0.08)' } }}
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Dialog para Agregar/Editar Producto */}
        <Dialog 
          open={openDialog} 
          onClose={handleCloseDialog}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
              boxShadow: 'var(--shadow-dark)',
              border: '1px solid var(--border-color)'
            }
          }}
        >
          <DialogTitle sx={{ 
            backgroundColor: 'var(--background-white)',
            color: 'var(--text-dark)',
            fontWeight: 600,
            fontSize: '1.5rem',
            py: 3,
            px: 3,
            borderBottom: '1px solid var(--border-color)'
          }}>
            {isEditing ? 'Editar Producto' : 'Agregar Nuevo Producto'}
          </DialogTitle>
          <DialogContent sx={{ backgroundColor: 'var(--background-white)', py: 3, px: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Nombre del Producto"
                  value={productForm.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 0,
                      '& fieldset': {
                        borderColor: '#e0e0e0'
                      },
                      '&:hover fieldset': {
                        borderColor: '#4caf50'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#4caf50'
                      }
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#4caf50'
                    }
                  }}
                />
              </Grid>
              
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Precio"
                  type="number"
                  value={productForm.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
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
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: 'var(--primary-color)'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  select
                  fullWidth
                  label="Unidad"
                  value={productForm.unitType}
                  onChange={(e) => handleInputChange('unitType', e.target.value)}
                  SelectProps={{ native: true }}
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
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
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: 'var(--primary-color)'
                    }
                  }}
                >
                  <option value="kg">kg</option>
                  <option value="unidad">unidad</option>
                </TextField>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Categoría"
                  value={productForm.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 0,
                      '& fieldset': {
                        borderColor: '#e0e0e0'
                      },
                      '&:hover fieldset': {
                        borderColor: '#4caf50'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#4caf50'
                      }
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#4caf50'
                    }
                  }}
                />
              </Grid>
              
              {/* Campos para ofertas y productos destacados */}
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mb: 2, color: 'var(--primary-color)', fontWeight: 500 }}>
                  Configuración de Destacados y Ofertas
                </Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={productForm.isFeatured}
                      onChange={(e) => handleInputChange('isFeatured', e.target.checked)}
                      sx={{
                        color: 'var(--primary-color)',
                        '&.Mui-checked': {
                          color: 'var(--primary-color)',
                        },
                      }}
                    />
                  }
                  label="Producto Destacado"
                  sx={{ color: 'var(--text-dark)' }}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={productForm.isOnSale}
                      onChange={(e) => handleInputChange('isOnSale', e.target.checked)}
                      sx={{
                        color: '#ff4444',
                        '&.Mui-checked': {
                          color: '#ff4444',
                        },
                      }}
                    />
                  }
                  label="En Oferta"
                  sx={{ color: 'var(--text-dark)' }}
                />
              </Grid>
              
              {productForm.isFeatured && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Razón de destacado (ej: Más vendido, Recién cosechado)"
                    value={productForm.featuredReason}
                    onChange={(e) => handleInputChange('featuredReason', e.target.value)}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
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
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: 'var(--primary-color)'
                      }
                    }}
                  />
                </Grid>
              )}
              
              {productForm.isOnSale && (
                <>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Precio Original"
                      type="number"
                      value={productForm.originalPrice}
                      onChange={(e) => handleInputChange('originalPrice', e.target.value)}
                      variant="outlined"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': {
                            borderColor: 'var(--border-color)'
                          },
                          '&:hover fieldset': {
                            borderColor: '#ff4444'
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#ff4444'
                          }
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#ff4444'
                        }
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Descuento (%)"
                      type="number"
                      value={productForm.discount}
                      onChange={(e) => handleInputChange('discount', e.target.value)}
                      variant="outlined"
                      inputProps={{ min: 0, max: 100 }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': {
                            borderColor: 'var(--border-color)'
                          },
                          '&:hover fieldset': {
                            borderColor: '#ff4444'
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#ff4444'
                          }
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#ff4444'
                        }
                      }}
                    />
                  </Grid>
                </>
              )}
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Descripción"
                  multiline
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 0,
                      '& fieldset': {
                        borderColor: '#e0e0e0'
                      },
                      '&:hover fieldset': {
                        borderColor: '#4caf50'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#4caf50'
                      }
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#4caf50'
                    }
                  }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <Typography variant="body1" sx={{ mb: 2, color: '#666', fontWeight: 300 }}>
                  Imagen del Producto
                </Typography>
                <ImageUploader
                  onImageUploaded={(imageUrl) => handleInputChange('image', imageUrl)}
                  currentImage={productForm.image}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ 
            backgroundColor: 'var(--background-white)', 
            p: 3, 
            gap: 2,
            borderTop: '1px solid var(--border-color)'
          }}>
            <Button 
              onClick={handleCloseDialog}
              variant="outlined"
              sx={{
                color: 'var(--text-dark)',
                borderColor: 'var(--border-color)',
                borderRadius: 2,
                fontWeight: 500,
                px: 3,
                py: 1.5,
                textTransform: 'none',
                fontSize: '1rem',
                transition: 'var(--transition)',
                '&:hover': { 
                  backgroundColor: 'var(--background-light)',
                  borderColor: 'var(--text-dark)',
                  transform: 'translateY(-1px)'
                }
              }}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleSubmit}
              variant="contained"
              sx={{
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                borderRadius: 2,
                fontWeight: 500,
                px: 3,
                py: 1.5,
                textTransform: 'none',
                fontSize: '1rem',
                boxShadow: 'var(--shadow-light)',
                transition: 'var(--transition)',
                '&:hover': {
                  backgroundColor: 'var(--accent-color)',
                  boxShadow: 'var(--shadow-medium)',
                  transform: 'translateY(-1px)'
                },
                '&:active': {
                  transform: 'translateY(0)'
                }
              }}
            >
              {isEditing ? 'Actualizar Producto' : 'Agregar Producto'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default AdminPanel;