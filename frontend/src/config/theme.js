// Configuración unificada de colores y tema
export const theme = {
  colors: {
    primary: '#2e7d32',      // Verde natural principal
    secondary: '#66bb6a',    // Verde claro
    accent: '#1b5e20',       // Verde oscuro para acentos
    background: {
      light: '#f5f5f5',     // Fondo claro
      white: '#ffffff',     // Fondo blanco
    },
    text: {
      dark: '#424242',      // Texto oscuro
      light: '#757575',     // Texto secundario
    },
    border: '#e0e0e0',      // Bordes suaves
    error: '#f44336',       // Color de error
    whatsapp: '#25D366',    // Color de WhatsApp
  },
  shadows: {
    light: '0 2px 8px rgba(46, 125, 50, 0.1)',
    medium: '0 4px 16px rgba(46, 125, 50, 0.15)',
  },
  transitions: {
    default: 'all 0.3s ease',
  },
  spacing: {
    xs: '8px',
    sm: '16px',
    md: '24px',
    lg: '32px',
    xl: '48px',
  },
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '12px',
  }
};

// Utilidades de estilo comunes
export const commonStyles = {
  button: {
    primary: {
      backgroundColor: theme.colors.primary,
      color: theme.colors.background.white,
      border: 'none',
      padding: '12px 24px',
      borderRadius: theme.borderRadius.medium,
      fontWeight: 600,
      transition: theme.transitions.default,
      cursor: 'pointer',
      '&:hover': {
        backgroundColor: theme.colors.accent,
        transform: 'translateY(-2px)',
        boxShadow: theme.shadows.medium,
      }
    },
    secondary: {
      backgroundColor: 'transparent',
      color: theme.colors.primary,
      border: `2px solid ${theme.colors.primary}`,
      padding: '10px 22px',
      borderRadius: theme.borderRadius.medium,
      fontWeight: 600,
      transition: theme.transitions.default,
      cursor: 'pointer',
      '&:hover': {
        backgroundColor: theme.colors.primary,
        color: theme.colors.background.white,
      }
    }
  },
  card: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.large,
    boxShadow: theme.shadows.light,
    transition: theme.transitions.default,
    overflow: 'hidden',
    '&:hover': {
      boxShadow: theme.shadows.medium,
      transform: 'translateY(-4px)',
    }
  }
};