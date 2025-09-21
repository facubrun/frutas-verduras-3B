import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Button,
  Box
} from '@mui/material';
import { 
  WhatsApp, 
  Phone, 
  LocationOn, 
  Schedule, 
  Email, 
  Facebook,
  Instagram
} from '@mui/icons-material';

const Contact = () => {
  const handleWhatsApp = () => {
    const whatsappUrl = `https://wa.me/09123456789?text=${encodeURIComponent('¡Hola! Me gustaría hacer un pedido o consultar sobre productos')}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCall = () => {
    window.open('tel:0912345678', '_self');
  };

  const handleLocation = () => {
    window.open('https://maps.app.goo.gl/hJasAb1DBqv7X6tx7', '_blank');
  };

  return (
    <Box sx={{ 
      backgroundColor: 'var(--background-light)',
      minHeight: '100vh',
      pt: { xs: 10, sm: 12 }
    }}>
      {/* Hero Section para Contacto */}
      {/* Hero Section eliminada por estar vacía */}

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {/* Información de Contacto Principal */}
          <Grid item xs={12} lg={6}>
            <Box sx={{ 
              backgroundColor: 'var(--background-white)',
              p: 6,
              border: '1px solid var(--border-color)',
              borderRadius: 2,
              boxShadow: 'var(--shadow-light)',
              height: '100%'
            }}>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {/* WhatsApp */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <WhatsApp sx={{ fontSize: 32, color: 'var(--primary-color)' }} />
                  <Box>
                    <Typography variant="h6" sx={{ color: 'var(--text-dark)', fontWeight: 500 }}>
                      WhatsApp
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'var(--text-light)' }}>
                      09 123 456 789
                    </Typography>
                  </Box>
                </Box>

                {/* Teléfono */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Phone sx={{ fontSize: 32, color: 'var(--primary-color)' }} />
                  <Box>
                    <Typography variant="h6" sx={{ color: '#333', fontWeight: 400 }}>
                      Teléfono
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#666' }}>
                      09 12 345 678
                    </Typography>
                  </Box>
                </Box>

                {/* Email */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Email sx={{ fontSize: 32, color: 'var(--primary-color)' }} />
                  <Box>
                    <Typography variant="h6" sx={{ color: '#333', fontWeight: 400 }}>
                      Email
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#666' }}>
                      verduleria3b@email.com
                    </Typography>
                  </Box>
                </Box>

                {/* Ubicación */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <LocationOn sx={{ fontSize: 32, color: 'var(--primary-color)' }} />
                  <Box>
                    <Typography variant="h6" sx={{ color: '#333', fontWeight: 400 }}>
                      Ubicación
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#666' }}>
                      Av. Principal 123, Ciudad
                    </Typography>
                  </Box>
                </Box>

                {/* Horarios */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Schedule sx={{ fontSize: 32, color: 'var(--primary-color)' }} />
                  <Box>
                    <Typography variant="h6" sx={{ color: '#333', fontWeight: 400 }}>
                      Horarios
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#666' }}>
                      Lun - Sáb: 8:00 - 20:00
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#666' }}>
                      Dom: 9:00 - 18:00
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Acciones de Contacto */}
          <Grid item xs={12} lg={6}>
            <Box sx={{ 
              backgroundColor: 'var(--background-white)',
              p: 6,
              border: '1px solid var(--border-color)',
              borderRadius: 2,
              boxShadow: 'var(--shadow-light)',
              height: '100%'
            }}>
              <Typography variant="h4" sx={{ mb: 4, color: 'var(--text-dark)', fontWeight: 500 }}>
                Contactanos Ahora
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  onClick={handleWhatsApp}
                  startIcon={<WhatsApp />}
                  sx={{
                    py: 2,
                    backgroundColor: 'var(--primary-color)',
                    color: 'white',
                    borderRadius: 2,
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    textTransform: 'none',
                    boxShadow: 'var(--shadow-light)',
                    '&:hover': {
                      backgroundColor: 'var(--accent-color)',
                      color: 'white',
                      boxShadow: 'var(--shadow-medium)'
                    }
                  }}
                >
                  Enviar mensaje por WhatsApp
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  fullWidth
                  onClick={handleCall}
                  startIcon={<Phone />}
                  sx={{
                    py: 2,
                    color: 'var(--primary-color)',
                    borderColor: 'var(--primary-color)',
                    borderRadius: 2,
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: 'var(--primary-color)',
                      color: 'white',
                      borderColor: 'var(--primary-color)'
                    }
                  }}
                >
                  Llamar por teléfono
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  fullWidth
                  onClick={handleLocation}
                  startIcon={<LocationOn />}
                  sx={{
                    py: 2,
                    color: 'var(--primary-color)',
                    borderColor: 'var(--primary-color)',
                    borderRadius: 2,
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: 'var(--primary-color)',
                      color: 'white',
                      borderColor: 'var(--primary-color)'
                    }
                  }}
                >
                  Ver ubicación en mapa
                </Button>
              </Box>
              <Box sx={{ mt: 6 }}>
                <Typography variant="h6" sx={{ mb: 3, color: 'var(--text-dark)', fontWeight: 500 }}>
                  Seguinos en redes
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    variant="outlined"
                    sx={{
                      minWidth: 'auto',
                      p: 2,
                      color: 'var(--primary-color)',
                      borderColor: 'var(--primary-color)',
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'var(--primary-color)',
                        color: 'white'
                      }
                    }}
                  >
                    <Facebook />
                  </Button>
                  <Button
                    variant="outlined"
                    sx={{
                      minWidth: 'auto',
                      p: 2,
                      color: 'var(--primary-color)',
                      borderColor: 'var(--primary-color)',
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'var(--primary-color)',
                        color: 'white'
                      }
                    }}
                  >
                    <Instagram />
                  </Button>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;