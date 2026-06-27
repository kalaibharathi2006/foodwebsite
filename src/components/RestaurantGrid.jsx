import React from 'react';
import RestaurantCard from './RestaurantCard';
import { restaurants } from '../data';

function RestaurantGrid({ onSelectRestaurant }) {
  return (
    <section className="section grid-section">
      <div className="section-header">
        <h2>Restaurants with online food delivery in Noida</h2>
      </div>
      <div className="grid-container">
        {restaurants.map((restaurant) => (
          <RestaurantCard 
            key={restaurant.id} 
            restaurant={restaurant}
            onSelectRestaurant={onSelectRestaurant}
          />
        ))}
      </div>
    </section>
  );
}

export default RestaurantGrid;
