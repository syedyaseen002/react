
import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <header className="zelivya-navbar">
      <Link to="/" className="zelivya-logo">
        ZELIVYA
      </Link>

      <nav className="zelivya-nav-links">
        <Link to="/">HOME</Link>
        <Link to="/categories">CATEGORIES</Link>
        <Link to="/shop">SHOP</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/contact">CONTACT</Link>
        <Link to="/terms">TERMS & CONDITIONS</Link>
        <Link to="/cart">🛒 CART</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/login">LOGIN</Link>
        
      </nav>
    </header>
  );
}

export default Navbar;
