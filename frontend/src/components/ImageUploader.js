import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Typography,
  LinearProgress,
  Alert,
  IconButton,
  TextField
} from '@mui/material';
import { CloudUpload, Delete, Link } from '@mui/icons-material';

const ImageUploader = ({ onImageUploaded, currentImage = '' }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [imageUrl, setImageUrl] = useState(currentImage);
  const [showUrlInput, setShowUrlInput] = useState(false);

  // Sincronizar con el valor actual cuando cambie
  useEffect(() => {
    setImageUrl(currentImage);
  }, [currentImage]);

  // Función para convertir imagen a base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
      setError('Por favor selecciona un archivo de imagen válido');
      return;
    }

    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('La imagen es demasiado grande. Máximo 5MB');
      return;
    }

    setUploading(true);
    setError('');

    try {
      // Método 1: Subir a ImgBB (requiere API key)
      // const url = await uploadToImgBB(file);
      
      // Método 2: Convertir a base64 (para testing/desarrollo)
      const url = await convertToBase64(file);
      
      setImageUrl(url);
      onImageUploaded(url);
      setError('');
      
    } catch (error) {
      console.error('Error uploading image:', error);
      setError('Error al subir la imagen. Intenta con una URL externa.');
    } finally {
      setUploading(false);
    }
  };

  const handleUrlSubmit = () => {
    // Validar que la URL sea válida y contenga una imagen
    const isValidUrl = imageUrl && (
      imageUrl.startsWith('http://') || 
      imageUrl.startsWith('https://') ||
      imageUrl.startsWith('data:image/') // Para base64
    );
    
    // También verificar que termine con extensiones de imagen comunes (opcional)
    const hasImageExtension = imageUrl && (
      imageUrl.match(/\.(jpg|jpeg|png|gif|bmp|webp|svg)(\?.*)?$/i) ||
      imageUrl.includes('unsplash.com') ||
      imageUrl.includes('imgur.com') ||
      imageUrl.includes('cloudinary.com') ||
      imageUrl.includes('picsum.photos') ||
      imageUrl.startsWith('data:image/')
    );
    
    if (isValidUrl && (hasImageExtension || imageUrl.startsWith('data:image/'))) {
      onImageUploaded(imageUrl);
      setShowUrlInput(false);
      setError('');
    } else if (!isValidUrl) {
      setError('Por favor ingresa una URL válida (debe empezar con http:// o https://)');
    } else {
      setError('La URL debe apuntar a una imagen válida. Prueba con enlaces de Unsplash, Imgur o similar.');
    }
  };

  const clearImage = () => {
    setImageUrl('');
    onImageUploaded('');
    setError('');
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle2" gutterBottom>
        Imagen del producto
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Mostrar imagen actual */}
      {imageUrl && (
        <Box sx={{ mb: 2, position: 'relative', display: 'inline-block' }}>
          <img
            src={imageUrl}
            alt="Preview"
            style={{
              width: 150,
              height: 150,
              objectFit: 'cover',
              borderRadius: 8,
              border: '2px solid #ddd'
            }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/150x150/333/666?text=Error+al+cargar';
              setError('Error al cargar la imagen. Verifica que la URL sea correcta y accesible.');
            }}
          />
          <IconButton
            size="small"
            onClick={clearImage}
            sx={{
              position: 'absolute',
              top: -8,
              right: -8,
              backgroundColor: 'error.main',
              color: 'white',
              '&:hover': { backgroundColor: 'error.dark' }
            }}
          >
            <Delete fontSize="small" />
          </IconButton>
        </Box>
      )}

      {uploading && (
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Subiendo imagen...
          </Typography>
          <LinearProgress />
        </Box>
      )}

      {/* Opciones de subida */}
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        {/* Subir archivo */}
        <Button
          variant="outlined"
          component="label"
          startIcon={<CloudUpload />}
          disabled={uploading}
          size="small"
        >
          Subir Archivo
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleFileUpload}
          />
        </Button>

        {/* URL externa */}
        <Button
          variant="outlined"
          startIcon={<Link />}
          onClick={() => setShowUrlInput(!showUrlInput)}
          size="small"
        >
          URL Externa
        </Button>
      </Box>

      {/* Input para URL */}
      {showUrlInput && (
        <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="https://unsplash.com/imagen.jpg o https://imgur.com/imagen.png"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleUrlSubmit()}
          />
          <Button onClick={handleUrlSubmit} variant="contained" size="small">
            OK
          </Button>
        </Box>
      )}

      {/* Recomendaciones */}
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
        💡 <strong>Recomendaciones:</strong> Usa imágenes cuadradas (300x300px) para mejor visualización.
        <br />
        📸 <strong>Servicios gratuitos:</strong> Unsplash.com, Picsum.photos, Imgur.com
        <br />
        📁 <strong>Subir archivo:</strong> Máximo 5MB, formatos JPG, PNG, GIF, WebP
      </Typography>
    </Box>
  );
};

export default ImageUploader;