import React, { useRef } from 'react';
import {
  Container,
  Typography,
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
  const carouselRef = useRef(null);
  
  // Filtrar solo productos destacados
  const featuredProducts = products.filter(product => product.isFeatured) || [];

  // Carousel scroll logic
  const scrollAmount = 280 + 24; // card width + gap (px)
  const scrollCarousel = (dir) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: dir * scrollAmount,
        behavior: 'smooth',
      });
    }
  };
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 6);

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
                      {/* Carrusel Container con espacio para botones y scroll horizontal en móvil */}
                      <Box
                        sx={{
                          position: 'relative',
                          mx: { xs: 0, md: 6 },
                          px: { xs: 0, md: 0 },
                        }}
                      >
                        {/* Flecha Izquierda */}
                        <IconButton
                          onClick={() => scrollCarousel(-1)}
                          sx={{
                            position: 'absolute',
                            left: 0,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'transparent',
                            color: 'var(--primary-color)',
                            border: 'none',
                            width: 36,
                            height: 36,
                            minWidth: 0,
                            minHeight: 0,
                            p: 0,
                            zIndex: 2,
                            boxShadow: 'none',
                            '&:hover': {
                              background: 'transparent',
                              color: 'var(--accent-color)',
                              boxShadow: 'none',
                              transform: 'translateY(-50%) scale(1.15)'
                            }
                          }}
                        >
                          <ArrowBackIos sx={{ fontSize: 26 }} />
                        </IconButton>
                        {/* Flecha Derecha */}
                        <IconButton
                          onClick={() => scrollCarousel(1)}
                          sx={{
                            position: 'absolute',
                            right: 0,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'transparent',
                            color: 'var(--primary-color)',
                            border: 'none',
                            width: 36,
                            height: 36,
                            minWidth: 0,
                            minHeight: 0,
                            p: 0,
                            zIndex: 2,
                            boxShadow: 'none',
                            '&:hover': {
                              background: 'transparent',
                              color: 'var(--accent-color)',
                              boxShadow: 'none',
                              transform: 'translateY(-50%) scale(1.15)'
                            }
                          }}
                        >
                          <ArrowForwardIos sx={{ fontSize: 26 }} />
                        </IconButton>

                        {/* Productos Grid - Scroll horizontal en móvil */}
                        <Box
                          ref={carouselRef}
                          sx={{
                            overflowX: 'auto',
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 3,
                            minHeight: 400,
                            pb: { xs: 2, md: 0 },
                            width: '100%',
                            maxWidth: { xs: '100%', md: '1200px' },
                            mx: 'auto',
                            scrollSnapType: 'x mandatory',
                            scrollBehavior: 'smooth',
                            px: { xs: 2, md: 4 },
                          }}
                        >
                          {displayProducts.map((product) => (
                            <Box
                              key={product.id}
                              sx={{
                                minWidth: { xs: 260, sm: 300, md: 320 },
                                maxWidth: { xs: 320, md: 340 },
                                width: { xs: 260, sm: 300, md: 320 },
                                flex: '0 0 auto',
                                scrollSnapAlign: 'start',
                              }}
                            >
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
                                  height={{ xs: 180, sm: 220, md: 260 }}
                                  image={product.image}
                                  alt={product.name}
                                  sx={{ 
                                    objectFit: 'cover',
                                    height: { xs: 180, sm: 220, md: 260 },
                                    width: '100%',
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
                            </Box>
                          ))}
                        </Box>

                        {/* ...removed old right arrow button... */}
                      </Box>

                      {/* ...removed old slide indicators... */}
            

                    </Box>
                  )}
                </Container>
              </Box>
  );
};

export default Home;