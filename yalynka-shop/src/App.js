import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import Item from './pages/Item/Item';
import Cart from './pages/Cart/Cart';
import { ProductsProvider } from './context/ProductsContext';
import Checkout from './pages/Checkout/Checkout';
import Success from './pages/Success/Success';

// new imports for auth
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

function App() {
  return (
    <ProductsProvider>
      <BrowserRouter>
        <div className="app">
          <Header />
          <main>
            <Routes>
              {/* public auth routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* protected routes wrapper */}
              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/item/:id" element={<Item />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/success" element={<Success />} />
              </Route>

              {/* fallback to login if route not matched (optional) */}
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ProductsProvider>
  );
}

export default App;

