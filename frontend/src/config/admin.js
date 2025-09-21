// Configuración del panel de administración
export const ADMIN_CONFIG = {
  // Token de acceso al panel de administración
  // Se obtiene de variables de entorno o valor por defecto para desarrollo
  ACCESS_TOKEN: process.env.REACT_APP_ADMIN_TOKEN || 'dev-admin-token-change-me',
  
  // URL completa para acceder al panel de administración
  getAdminUrl: (baseUrl = window.location.origin) => {
    return `${baseUrl}/admin?token=${ADMIN_CONFIG.ACCESS_TOKEN}`;
  }
};

// Función para validar token de acceso
export const validateAdminToken = (token) => {
  return token === ADMIN_CONFIG.ACCESS_TOKEN;
};