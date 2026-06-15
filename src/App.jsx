import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Shop from './pages/Shop';
import ShopCategory from './pages/ShopCategory';
import Product from './pages/Product';
import Cart from './pages/Cart';
import LoginSignup from './pages/LoginSignup';
import './App.css';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Shop />} />
          
        
          {/* We are using shop category component for different categories by passing different props */}
          
          <Route path="/mens" element={<ShopCategory category="Men" />} />
          <Route path="/womens" element={<ShopCategory category="Women" />} />
          <Route path="/kids" element={<ShopCategory category="Kids" />} />
          
          {/* Product detail page ka route */}
          <Route path="/product/:productId" element={<Product />} />
          
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<LoginSignup />} />
        </Routes>
        
      </BrowserRouter>
    </div>
  );
}

export default App;