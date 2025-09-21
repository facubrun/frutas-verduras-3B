
import React from 'react';
import { Container, Typography, Box, Card, CardContent, Grid } from '@mui/material';

const AdminHelp = () => (
  <Container maxWidth="sm" sx={{ py: 4, pt: { xs: 10, sm: 12 }, backgroundColor: 'var(--background-light)', minHeight: '100vh', color: 'var(--text-dark)' }}>
    <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'var(--primary-color)', fontWeight: 600 }}>
      Guía rápida de administración
    </Typography>
    <Typography variant="body1" sx={{ mb: 4, color: 'var(--text-light)', fontWeight: 400 }}>
      Cómo gestionar productos, imágenes y datos de tu tienda.
    </Typography>

    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card sx={{ backgroundColor: 'var(--background-white)', border: '1px solid var(--border-color)', borderRadius: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ color: 'var(--primary-color)', mb: 1, fontWeight: 600 }}>
              Acceso
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-dark)' }}>
              Ingresá a <b>/admin</b> para gestionar productos. La sesión se mantiene activa en tu navegador.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card sx={{ backgroundColor: 'var(--background-white)', border: '1px solid var(--border-color)', borderRadius: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ color: 'var(--primary-color)', mb: 1, fontWeight: 600 }}>
              Productos
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-dark)' }}>
              • Usá el botón "Agregar producto" para crear uno nuevo.<br />
              • Completá nombre, precio, unidad (kg/unidad), categoría y descripción.<br />
              • Editá o eliminá productos desde la tabla.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card sx={{ backgroundColor: 'var(--background-white)', border: '1px solid var(--border-color)', borderRadius: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ color: 'var(--primary-color)', mb: 1, fontWeight: 600 }}>
              Imágenes
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-dark)' }}>
              • Subí una imagen desde tu dispositivo o pegá una URL externa.<br />
              • Usá imágenes cuadradas (300x300px) para mejor visualización.<br />
              • Formatos: JPG, PNG, GIF, WebP. Máx. 5MB.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card sx={{ backgroundColor: 'var(--background-white)', border: '1px solid var(--border-color)', borderRadius: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ color: 'var(--primary-color)', mb: 1, fontWeight: 600 }}>
              Backup
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-dark)' }}>
              • Exportá tus productos a un archivo JSON.<br />
              • Restaurá productos importando un archivo JSON.<br />
              • Hacé un backup antes de importar datos nuevos.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>

    <Box sx={{ mt: 4, p: 3, backgroundColor: 'var(--background-white)', borderRadius: 2, border: '1px solid var(--border-color)' }}>
      <Typography variant="h6" sx={{ color: 'var(--primary-color)', fontWeight: 600 }} gutterBottom>
        ¡Listo!
      </Typography>
      <Typography variant="body2" sx={{ color: 'var(--text-dark)' }}>
        Ya podés administrar tu tienda de forma simple y rápida.
      </Typography>
    </Box>
  </Container>
);

export default AdminHelp;

