import React from 'react';
import './RestaurantCard.css';

function RestaurantCard({ restaurant, onSelectRestaurant }) {
  return (
    <div className="restaurant-card" onClick={() => onSelectRestaurant(restaurant)}>
      <div className="img-container">
        <img src={restaurant.image} alt={restaurant.name} />
      </div>
      <div className="restaurant-info">
        <h3>{restaurant.name}</h3>
        <p className="cuisines">{restaurant.cuisines}</p>
        <p className="price">{restaurant.price}</p>
        <div className="meta-info">
          <span className="rating">
            {restaurant.rating} Rating
          </span>
          <span className="time">{restaurant.time}</span>
        </div>
        <button className="order-btn">Order Now</button>
      </div>
    </div>
  );
}

export default RestaurantCard;
