import React from 'react';
import './Navbar.css'; 

const Navbar = () => {
  return (
    <div className='navbar'>
      
      {/* 1. Logo Section */}
      <div className="nav-logo">
        <p>E-MART</p> 
      </div>

      {/* 2. Menu Section */}
      <ul className="nav-menu">
        <li>Shop</li>
        <li>Men</li>
        <li>Women</li>
        <li>Kids</li>
      </ul>

      {/* 3. Login & Cart Section */}
      <div className="nav-login-cart">
        <button>Login</button>
        <span className="cart-icon">🛒</span>
        <div className="nav-cart-count">0</div>
      </div>

    </div>
  );
}

export default Navbar;