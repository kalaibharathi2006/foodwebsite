import React from 'react';
import RestaurantCard from './RestaurantCard';
import { restaurants } from '../data';

function RestaurantCarousel({ onSelectRestaurant }) {
  const topChains = restaurants.slice(0, 8); // Just take first 8 for carousel

  return (
    <section className="section carousel-section">
      <div className="section-header">
        <h2>Top restaurant chains in Noida</h2>
        <div className="carousel-controls">
          <button className="control-btn">{'<'}</button>
          <button className="control-btn">{'>'}</button>
        </div>
      </div>
      <div className="carousel-container">
        {topChains.map((restaurant) => (
          <div key={restaurant.id} className="carousel-item">
            <RestaurantCard 
              restaurant={restaurant}
              onSelectRestaurant={onSelectRestaurant}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default RestaurantCarousel;
