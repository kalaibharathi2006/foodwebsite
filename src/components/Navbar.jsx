import React from 'react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

function Navbar({ onCartClick, onHelpClick, onSearchClick, currentPage = 'home' }) {
  const { getTotalItems } = useCart();
  const cartCount = getTotalItems();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 13.5V21h12v-7.5m-6-8v8m-4-6h8M4 14h16c1 0 2-1 2-2V8c0-1-1-2-2-2H4c-1 0-2 1-2 2v4c0 1 1 2 2 2z"></path>
          </svg>
          <span className="logo-text">Food</span>
        </div>
        <ul className="nav-links">
          <li><a href="#" className={currentPage === 'home' ? 'active' : ''}>Home</a></li>
          <li>
            <button
              className={`nav-button ${currentPage === 'help' ? 'active' : ''}`}
              onClick={onHelpClick}
              title="Help & Support"
            >
              Help
            </button>
          </li>
          <li>
            <button
              className={`nav-button ${currentPage === 'search' ? 'active' : ''}`}
              onClick={onSearchClick}
              title="Search"
            >
              Search 🔍
            </button>
          </li>
          <li>
            <button
              className="cart-link"
              onClick={onCartClick}
              title="View cart"
            >
              <span className="cart-icon">🛒</span>
              <span className="cart-text">Cart</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
