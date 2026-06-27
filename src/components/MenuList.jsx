import React from 'react';
import MenuItem from './MenuItem';
import { menuItems } from '../data';
import './MenuList.css';

function MenuList({ restaurantId, restaurantName }) {
  const items = menuItems.filter(item => item.restaurantId === restaurantId);

  if (items.length === 0) {
    return <div className="no-items">No items available</div>;
  }

  return (
    <div className="menu-list-container">
      <h2>{restaurantName} Menu</h2>
      <div className="menu-grid">
        {items.map(item => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default MenuList;
