import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  CardMedia
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const Home = () => {
  const navigate = useNavigate();
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 6);

  return (
    <Box sx={{ 
      backgroundColor: 'var(--background-light)',
      minHeight: '100vh'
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
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {featuredProducts.length > 0 && (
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
            
            <Grid container spacing={4}>
              {featuredProducts.map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <Card 
                    sx={{ 
                      height: '100%',
                      boxShadow: 'var(--shadow-light)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 2,
                      transition: 'var(--transition)',
                      '&:hover': {
                        boxShadow: 'var(--shadow-medium)',
                        transform: 'translateY(-4px)'
                      }
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="250"
                      image={product.image}
                      alt={product.name}
                      sx={{ 
                        objectFit: 'cover'
                      }}
                    />
                    <CardContent sx={{ p: 3, textAlign: 'center' }}>
                      <Typography 
                        variant="h6" 
                        component="h3" 
                        gutterBottom
                        sx={{ 
                          fontWeight: 500,
                          color: 'var(--text-dark)',
                          mb: 2
                        }}
                      >
                        {product.name}
                      </Typography>
                      <Typography 
                        variant="h6"
                        sx={{ 
                          color: 'var(--primary-color)',
                          fontWeight: 600
                        }}
                      >
                        ${product.price.toFixed(2)}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            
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