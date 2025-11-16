import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import variants from '../data/variants';

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  // products kept in state (could later be fetched)
  const [products, setProducts] = useState(variants);

  // placeholder: update product (e.g., cart interactions later)
  const updateProduct = useCallback((id, patch) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...patch } : p));
  }, []);

  const value = useMemo(() => ({ products, updateProduct }), [products, updateProduct]);
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used within ProductsProvider');
  return ctx;
}
