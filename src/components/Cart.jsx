import React from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some delicious items to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <div className="item-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="item-details">
              <h3>{item.name}</h3>
              <p className="item-description">{item.description}</p>
              <p className="item-price">₹{item.price}</p>
            </div>
            <div className="item-quantity">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <input
                type="number"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                min="1"
              />
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <div className="item-total">
              <p>₹{item.price * item.quantity}</p>
            </div>
            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
              title="Remove item"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>₹{getTotalPrice()}</span>
        </div>
        <div className="summary-row">
          <span>Delivery:</span>
          <span>₹40</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>₹{getTotalPrice() + 40}</span>
        </div>
      </div>
      <div className="cart-actions">
        <button className="checkout-btn">Proceed to Checkout</button>
        <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
      </div>
    </div>
  );
}

export default Cart;
