import React, { useState } from 'react';
import './Navbar.css'; 
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Yeh state track karegi ki hum abhi kis menu par hain (default 'shop' rakha hai)
  const [menu, setMenu] = useState("shop");

  return (
    <div className='navbar'>
      
      <div className="nav-logo">
        <p>E-MART</p> 
      </div>

      <ul className="nav-menu">
        {/* onClick par hum state update kar rahe hain, aur ternary operator (?) se underline dikha rahe hain */}
        <li onClick={() => setMenu("shop")}>
          <Link style={{ textDecoration: 'none', color: '#626262' }} to='/'>Shop</Link>
          {menu === "shop" ? <hr/> : <></>}
        </li>
        <li onClick={() => setMenu("mens")}>
          <Link style={{ textDecoration: 'none', color: '#626262' }} to='/mens'>Men</Link>
          {menu === "mens" ? <hr/> : <></>}
        </li>
        <li onClick={() => setMenu("womens")}>
          <Link style={{ textDecoration: 'none', color: '#626262' }} to='/womens'>Women</Link>
          {menu === "womens" ? <hr/> : <></>}
        </li>
        <li onClick={() => setMenu("kids")}>
          <Link style={{ textDecoration: 'none', color: '#626262' }} to='/kids'>Kids</Link>
          {menu === "kids" ? <hr/> : <></>}
        </li>
      </ul>

      <div className="nav-login-cart">
        {/* Login aur Cart buttons ko bhi Link se wrap kar diya */}
        <Link to='/login'><button>Login</button></Link>
        <Link to='/cart'><span className="cart-icon">🛒</span></Link>
        <div className="nav-cart-count">0</div>
      </div>

    </div>
  );
}

export default Navbar;