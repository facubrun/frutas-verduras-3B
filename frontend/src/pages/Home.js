import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  CardMedia,
  IconButton,
  Chip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ArrowBackIos, ArrowForwardIos, LocalOffer, Star } from '@mui/icons-material';
import { useProducts } from '../context/ProductContext';

const Home = () => {
  const navigate = useNavigate();
  const { products } = useProducts();
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Filtrar solo productos destacados
  const featuredProducts = products.filter(product => product.isFeatured) || [];
  const itemsPerSlide = 3; // Mostrar 3 productos por slide
  const totalSlides = Math.ceil(featuredProducts.length / itemsPerSlide);
  
  const nextSlide = () => {
    if (totalSlides > 1) {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }
  };
  
  const prevSlide = () => {
    if (totalSlides > 1) {
      setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
  };
  
  const getCurrentSlideProducts = () => {
    if (featuredProducts.length > 0) {
      const startIndex = currentSlide * itemsPerSlide;
      return featuredProducts.slice(startIndex, startIndex + itemsPerSlide);
    }
    // Si no hay productos destacados, mostrar los primeros 6 productos
    return products.slice(0, 6);
  };

  // Obtener productos a mostrar
  const displayProducts = getCurrentSlideProducts();

  return (
    <Box sx={{ 
      backgroundColor: 'var(--background-light)',
      minHeight: '100vh',
      pt: { xs: 8, sm: 10 }
    }}>
      {/* Hero Section - Estilo minimalista */}
      <Box sx={{ 
        backgroundImage: 'url("https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(30, 30, 30, 0.55)',
          zIndex: 1
        }
      }}>
        <Box sx={{ 
          textAlign: 'center',
          position: 'relative',
          zIndex: 2,
          color: 'white',
          textShadow: '0 2px 12px rgba(0,0,0,0.7)'
        }}>
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: 700,
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              letterSpacing: '-1px',
              textShadow: '0 2px 12px rgba(0,0,0,0.7)'
            }}
          >
            Frutas y Verduras 3B
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              fontWeight: 400,
              mb: 4,
              maxWidth: 500,
              mx: 'auto',
              lineHeight: 1.6,
              fontSize: { xs: '1.2rem', md: '1.5rem' },
              textShadow: '0 2px 12px rgba(0,0,0,0.4)'
            }}
          >
            Frutas y verduras de la mejor calidad, pensadas para vos. 
            Productos frescos que llegan directo del campo a tu mesa.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/products')}
            sx={{
              backgroundColor: 'var(--primary-color)',
              color: 'white',
              px: 4,
              py: 1.5,
              fontSize: '1.0rem',
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: 2,
              boxShadow: '0 2px 12px rgba(0,0,0,0.25)',
              transition: 'var(--transition)',
              '&:hover': {
                backgroundColor: 'var(--accent-color)',
                color: 'white',
                boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            Ver productos
          </Button>
        </Box>
      </Box>

        {/* Sección de Productos Destacados */}
        <Container maxWidth="lg" sx={{ py: 8, px: { xs: 2, md: 8 } }}>
          {products.length > 0 && (
            <Box sx={{ mb: 8 }}>
              <Typography 
                variant="h4" 
                component="h2" 
                textAlign="center"
                sx={{ 
                  mb: 6,
                  color: 'var(--text-dark)',
                  fontWeight: 400,
                  fontSize: { xs: '2rem', md: '2.5rem' }
                }}
              >
                Productos Destacados
              </Typography>
              
              {/* Carrusel Container con espacio para botones */}
              <Box sx={{ 
                position: 'relative', 
                mx: { xs: 0, md: 6 },
                px: { xs: 6, md: 0 }
              }}>
                {/* Flecha Izquierda */}
                {featuredProducts.length > itemsPerSlide && (
                  <IconButton
                    onClick={prevSlide}
                    sx={{
                      position: 'absolute',
                      left: { xs: -2, md: -48 },
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 2,
                      backgroundColor: 'var(--background-white)',
                      boxShadow: 'var(--shadow-medium)',
                      color: 'var(--primary-color)',
                      border: '2px solid var(--primary-color)',
                      width: 48,
                      height: 48,
                      '&:hover': {
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        boxShadow: 'var(--shadow-dark)',
                        transform: 'translateY(-50%) scale(1.1)'
                      }
                    }}
                  >
                    <ArrowBackIos sx={{ fontSize: 20 }} />
                  </IconButton>
                )}

                {/* Productos Grid - Solo una fila visible */}
                <Grid container spacing={3} sx={{ minHeight: 400 }}>
                  {displayProducts.map((product) => (
                    <Grid item xs={12} sm={6} md={4} key={product.id}>
                      <Card 
                        sx={{ 
                          height: '100%',
                          boxShadow: 'var(--shadow-light)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 2,
                          transition: 'var(--transition)',
                          position: 'relative',
                          overflow: 'visible',
                          '&:hover': {
                            boxShadow: 'var(--shadow-medium)',
                            transform: 'translateY(-4px)'
                          }
                        }}
                      >
                        {/* Etiquetas superiores - Solo si el producto es destacado */}
                        {product.isFeatured && (
                          <Box sx={{ position: 'absolute', top: 8, left: 8, right: 8, zIndex: 1 }}>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                              {product.isOnSale && (
                                <Chip
                                  icon={<LocalOffer />}
                                  label={`-${product.discount}%`}
                                  size="small"
                                  sx={{
                                    backgroundColor: '#ff4444',
                                    color: 'white',
                                    fontWeight: 600,
                                    '& .MuiChip-icon': {
                                      color: 'white'
                                    }
                                  }}
                                />
                              )}
                              <Chip
                                icon={<Star />}
                                label="Destacado"
                                size="small"
                                sx={{
                                  backgroundColor: 'var(--primary-color)',
                                  color: 'white',
                                  fontWeight: 500,
                                  '& .MuiChip-icon': {
                                    color: 'white'
                                  }
                                }}
                              />
                            </Box>
                          </Box>
                        )}

                        <CardMedia
                          component="img"
                          height="180"
                          image={product.image}
                          alt={product.name}
                          sx={{ 
                            objectFit: 'cover'
                          }}
                        />
                        
                        <CardContent sx={{ p: 2, textAlign: 'center' }}>
                          <Typography 
                            variant="h6" 
                            component="h3" 
                            gutterBottom
                            sx={{ 
                              fontWeight: 500,
                              color: 'var(--text-dark)',
                              mb: 1,
                              fontSize: '1.1rem'
                            }}
                          >
                            {product.name}
                          </Typography>
                          
                          {/* Razón de destacado - Solo si existe */}
                          {product.featuredReason && (
                            <Typography
                              variant="body2"
                              sx={{
                                color: 'var(--primary-color)',
                                fontStyle: 'italic',
                                mb: 2,
                                minHeight: 40,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}
                            >
                              {product.featuredReason}
                            </Typography>
                          )}
                          
                          {/* Precios */}
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 1 }}>
                            {product.isOnSale && product.originalPrice && (
                              <Typography
                                variant="body2"
                                sx={{
                                  textDecoration: 'line-through',
                                  color: 'var(--text-light)',
                                  fontSize: '0.9rem'
                                }}
                              >
                                ${product.originalPrice.toFixed(2)}
                              </Typography>
                            )}
                            <Typography 
                              variant="h6"
                              sx={{ 
                                color: product.isOnSale ? '#ff4444' : 'var(--primary-color)',
                                fontWeight: 600,
                                fontSize: '1.2rem'
                              }}
                            >
                              ${product.price.toFixed(2)}
                            </Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>

                {/* Flecha Derecha */}
                {featuredProducts.length > itemsPerSlide && (
                  <IconButton
                    onClick={nextSlide}
                    sx={{
                      position: 'absolute',
                      right: { xs: -2, md: -48 },
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 2,
                      backgroundColor: 'var(--background-white)',
                      boxShadow: 'var(--shadow-medium)',
                      color: 'var(--primary-color)',
                      border: '2px solid var(--primary-color)',
                      width: 48,
                      height: 48,
                      '&:hover': {
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        boxShadow: 'var(--shadow-dark)',
                        transform: 'translateY(-50%) scale(1.1)'
                      }
                    }}
                  >
                    <ArrowForwardIos sx={{ fontSize: 20 }} />
                  </IconButton>
                )}
              </Box>

              {/* Indicadores de slide */}
              {totalSlides > 1 && featuredProducts.length > itemsPerSlide && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, gap: 1 }}>
                  {Array.from({ length: totalSlides }).map((_, index) => (
                    <Box
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        backgroundColor: currentSlide === index ? 'var(--primary-color)' : 'var(--border-color)',
                        cursor: 'pointer',
                        transition: 'var(--transition)',
                        '&:hover': {
                          backgroundColor: 'var(--primary-color)'
                        }
                      }}
                    />
                  ))}
                </Box>
              )}
              
              <Box sx={{ textAlign: 'center', mt: 6 }}>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/products')}
                  sx={{
                    color: 'var(--primary-color)',
                    borderColor: 'var(--primary-color)',
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 500,
                    textTransform: 'none',
                    borderRadius: 2,
                    transition: 'var(--transition)',
                    '&:hover': {
                      backgroundColor: 'var(--primary-color)',
                      color: 'white',
                      borderColor: 'var(--primary-color)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  Ver todos los productos
                </Button>
              </Box>
            </Box>
          )}

        {/* Sección de Información */}
        <Box sx={{ 
          textAlign: 'center',
          py: 8,
          backgroundColor: 'var(--background-white)',
          mx: -3,
          px: 3,
          borderRadius: 2,
          boxShadow: 'var(--shadow-light)'
        }}>
          <Typography 
            variant="h4" 
            component="h2" 
            gutterBottom
            sx={{ 
              mb: 6,
              color: 'var(--text-dark)',
              fontWeight: 400,
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            ¿Por qué elegirnos?
          </Typography>
          
          <Grid container spacing={6} justifyContent="center">
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography 
                  variant="h5" 
                  gutterBottom
                  sx={{ 
                    color: 'var(--primary-color)',
                    fontWeight: 500,
                    mb: 2
                  }}
                >
                  Productos Frescos
                </Typography>
                <Typography 
                  sx={{ 
                    color: 'var(--text-light)',
                    lineHeight: 1.8,
                    maxWidth: 300,
                    mx: 'auto'
                  }}
                >
                  Seleccionamos cuidadosamente cada producto para garantizar la máxima frescura y calidad
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography 
                  variant="h5" 
                  gutterBottom
                  sx={{ 
                    color: 'var(--primary-color)',
                    fontWeight: 500,
                    mb: 2
                  }}
                >
                  Entrega Rápida
                </Typography>
                <Typography 
                  sx={{ 
                    color: 'var(--text-light)',
                    lineHeight: 1.8,
                    maxWidth: 300,
                    mx: 'auto'
                  }}
                >
                  Recibí tus productos frescos en el día con nuestro servicio de entrega confiable
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography 
                  variant="h5" 
                  gutterBottom
                  sx={{ 
                    color: 'var(--primary-color)',
                    fontWeight: 500,
                    mb: 2
                  }}
                >
                  Mejores Precios
                </Typography>
                <Typography 
                  sx={{ 
                    color: 'var(--text-light)',
                    lineHeight: 1.8,
                    maxWidth: 300,
                    mx: 'auto'
                  }}
                >
                  Ofrecemos la mejor relación calidad-precio del mercado directo del productor
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;