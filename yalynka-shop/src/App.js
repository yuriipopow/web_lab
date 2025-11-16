

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import Item from './pages/Item/Item';
import { ProductsProvider } from './context/ProductsContext';

function App() {
  return (
    <ProductsProvider>
      <BrowserRouter>
        <div className="app">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/item/:id" element={<Item />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ProductsProvider>
  );
}

export default App;

