import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Cart from './components/Cart';

import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Contact from './pages/Contact';
import AdminPanel from './pages/AdminPanel';
import AdminLogin from './pages/AdminLogin';
import { validateAdminToken } from './config/admin';
import AdminHelp from './pages/AdminHelp';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2e7d32',
      light: '#66bb6a',
      dark: '#1b5e20',
    },
    secondary: {
      main: '#66bb6a',
      light: '#a5d6a7',
      dark: '#388e3c',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#424242',
      secondary: '#757575',
    },
    success: {
      main: '#2e7d32',
    },
    error: {
      main: '#f44336',
    },
  },
  typography: {
    fontFamily: '"Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 600,
    },
    h2: {
      fontWeight: 500,
    },
    h3: {
      fontWeight: 500,
    },
    h4: {
      fontWeight: 500,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          transition: 'all 0.3s ease',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          transition: 'all 0.3s ease',
        },
      },
    },
  },
});



function AdminProtectedRoute() {
  const [isAuth, setIsAuth] = useState(() => {
    const token = localStorage.getItem('admin_token');
    return validateAdminToken(token);
  });
  return isAuth ? <AdminPanel /> : <AdminLogin onLogin={() => setIsAuth(true)} />;
}

function AppRoutes({ cartOpen, handleCartToggle, setCartOpen }) {
  const { pathname } = require('react-router-dom').useLocation();
  const isAdminRoute = pathname.startsWith('/admin');
  return (
    <div className="app-container">
      {!isAdminRoute && <Navbar onCartClick={handleCartToggle} />}
      {!isAdminRoute && <Cart open={cartOpen} onClose={() => setCartOpen(false)} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Catalog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminProtectedRoute />} />
        <Route path="/admin-help" element={<AdminHelp />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}


function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const handleCartToggle = () => setCartOpen(!cartOpen);
  return (
    <ThemeProvider theme={theme}>
      <ProductProvider>
        <CartProvider>
          <AppRoutes cartOpen={cartOpen} handleCartToggle={handleCartToggle} setCartOpen={setCartOpen} />
        </CartProvider>
      </ProductProvider>
    </ThemeProvider>
  );
}

export default App;