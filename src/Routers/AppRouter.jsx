
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Homepage from '../Pages/Homepage';
import Categories from '../Pages/Categories';
import Shop from '../Pages/Shop';
import About from '../Pages/About';
import Contact from '../Pages/Contact';
import Terms from '../Pages/Terms';
import Cart from '../Pages/Cart';
import Login from '../Pages/Login';
import FAQ from '../Pages/Faq';

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Homepage />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />

      {/* FAQ Page */}
      <Route path="/faq" element={<FAQ />} />

      {/* 404 Page */}
      <Route
        path="*"
        element={<h2 style={{ textAlign: 'center', padding: '80px' }}>
          404 - Page Not Found
        </h2>}
      />

    </Routes>
  );
}

export default AppRoutes;
