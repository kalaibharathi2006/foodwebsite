import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './MenuItem.css';

function MenuItem({ item }) {
  const { addToCart } = useCart();
  const [showNotification, setShowNotification] = useState(false);

  const handleAddToCart = () => {
    addToCart(item);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  return (
    <div className="menu-item">
      <div className="menu-item-image">
        <img src={item.image} alt={item.name} />
      </div>
      <div className="menu-item-content">
        <h3>{item.name}</h3>
        <p className="description">{item.description}</p>
        <div className="menu-item-footer">
          <span className="price">₹{item.price}</span>
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
      {showNotification && (
        <div className="notification">
          Added to cart!
        </div>
      )}
    </div>
  );
}

export default MenuItem;
