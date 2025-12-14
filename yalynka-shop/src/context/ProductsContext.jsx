import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import * as productsApi from '../api/productsApi';

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  // products kept in state (now fetched from backend)
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch function exposed to consumers
  const fetchProducts = useCallback(async (filters = {}) => {
    setLoading(true);
    try {
      const data = await productsApi.getProducts(filters);
      setProducts(data);
    } catch (err) {
      console.error('Failed to fetch products', err);
      setProducts([]); // fallback empty
    } finally {
      setLoading(false);
    }
  }, []);

  // initial load
  useEffect(() => {
    fetchProducts({});
  }, [fetchProducts]);

  // placeholder: update product (e.g., cart interactions later)
  const updateProduct = useCallback((id, patch) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...patch } : p));
  }, []);

  const value = useMemo(() => ({ products, updateProduct, fetchProducts, loading }), [products, updateProduct, fetchProducts, loading]);
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used within ProductsProvider');
  return ctx;
}
