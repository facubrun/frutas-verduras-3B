import React, { createContext, useContext, useState, useEffect } from 'react';
import { products as staticProducts } from '../data/products';
import { toast } from 'react-toastify';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  // Cargar productos desde localStorage o usar datos estáticos
  const loadProductsFromStorage = () => {
    try {
      const savedProducts = localStorage.getItem('frutas_verduras_products');
      if (savedProducts) {
        const parsedProducts = JSON.parse(savedProducts);
        setProducts(parsedProducts);
      } else {
        // Si no hay productos guardados, usar los estáticos
        setProducts(staticProducts);
        saveProductsToStorage(staticProducts);
      }
    } catch (error) {
      console.error('Error loading products from storage:', error);
      setProducts(staticProducts);
    }
  };

  useEffect(() => {
    loadProductsFromStorage();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const saveProductsToStorage = (productsToSave) => {
    try {
      localStorage.setItem('frutas_verduras_products', JSON.stringify(productsToSave));
    } catch (error) {
      console.error('Error saving products to storage:', error);
      toast.error('Error al guardar los productos');
    }
  };

  // CRUD Functions for Admin Panel
  const addProduct = (newProduct) => {
    try {
      const updatedProducts = [...products, newProduct];
      setProducts(updatedProducts);
      saveProductsToStorage(updatedProducts);
      toast.success('Producto agregado correctamente');
    } catch (error) {
      console.error('Error adding product:', error);
      toast.error('Error al agregar el producto');
    }
  };

  const updateProduct = (productId, updatedData) => {
    try {
      const updatedProducts = products.map(product =>
        product.id === productId ? { ...product, ...updatedData } : product
      );
      setProducts(updatedProducts);
      saveProductsToStorage(updatedProducts);
      toast.success('Producto actualizado correctamente');
    } catch (error) {
      console.error('Error updating product:', error);
      toast.error('Error al actualizar el producto');
    }
  };

  const deleteProduct = (productId) => {
    try {
      const updatedProducts = products.filter(product => product.id !== productId);
      setProducts(updatedProducts);
      saveProductsToStorage(updatedProducts);
      toast.success('Producto eliminado correctamente');
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Error al eliminar el producto');
    }
  };

  // Import/Export Functions
  const exportProducts = () => {
    return products;
  };

  const importProducts = (importedProducts) => {
    try {
      // Validar que el formato sea correcto
      if (!Array.isArray(importedProducts)) {
        throw new Error('El archivo debe contener un array de productos');
      }

      // Validar que cada producto tenga los campos requeridos
      const validProducts = importedProducts.filter(product => 
        product.name && product.price && product.category
      );

      if (validProducts.length !== importedProducts.length) {
        toast.warning(`Se importaron ${validProducts.length} de ${importedProducts.length} productos. Algunos tenían datos incompletos.`);
      }

      // Asegurar que cada producto tenga un ID único
      const productsWithIds = validProducts.map(product => ({
        ...product,
        id: product.id || Date.now().toString() + Math.random().toString(36).substr(2, 9)
      }));

      setProducts(productsWithIds);
      saveProductsToStorage(productsWithIds);
      toast.success(`${validProducts.length} productos importados correctamente`);
    } catch (error) {
      console.error('Error importing products:', error);
      toast.error('Error al importar productos: ' + error.message);
    }
  };

  const getCategories = () => {
    // Obtener categorías únicas de los productos actuales
    const currentCategories = [...new Set(products.map(product => product.category))];
    return ['Todas', ...currentCategories];
  };

  const getProductsByCategory = (category) => {
    if (category === 'Todas' || !category) {
      return products;
    }
    return products.filter(product => product.category === category);
  };

  const searchProducts = (searchTerm) => {
    if (!searchTerm) return products;
    return products.filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const getFeaturedProducts = () => {
    return products.filter(product => product.isFeatured);
  };

  const getOnSaleProducts = () => {
    return products.filter(product => product.isOnSale);
  };

  const value = {
    products,
    // Admin functions
    addProduct,
    updateProduct,
    deleteProduct,
    exportProducts,
    importProducts,
    // Public functions
    getCategories,
    getProductsByCategory,
    searchProducts,
    getFeaturedProducts,
    getOnSaleProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};