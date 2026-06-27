import React, { useState, useMemo } from 'react';
import { restaurants, menuItems } from '../data';
import RestaurantCard from './RestaurantCard';
import MenuItem from './MenuItem';
import './Search.css';

function Search({ onSelectRestaurant, onBackHome }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('all'); // all, restaurants, food

  // Filter results based on search query
  const filteredRestaurants = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    return restaurants.filter(restaurant =>
      restaurant.name.toLowerCase().includes(query) ||
      restaurant.cuisines.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const filteredMenuItems = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    return menuItems.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Determine which results to show
  const showRestaurants = searchType === 'all' || searchType === 'restaurants';
  const showFood = searchType === 'all' || searchType === 'food';

  const hasResults = (showRestaurants && filteredRestaurants.length > 0) ||
                     (showFood && filteredMenuItems.length > 0);

  return (
    <div className="search-container">
      <div className="search-header">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search Restaurants and Food"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      {searchQuery.trim() && (
        <>
          <div className="search-filters">
            <button
              className={`filter-btn ${searchType === 'all' ? 'active' : ''}`}
              onClick={() => setSearchType('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${searchType === 'restaurants' ? 'active' : ''}`}
              onClick={() => setSearchType('restaurants')}
            >
              Restaurants
            </button>
            <button
              className={`filter-btn ${searchType === 'food' ? 'active' : ''}`}
              onClick={() => setSearchType('food')}
            >
              Food Items
            </button>
          </div>

          {hasResults ? (
            <div className="search-results">
              {/* Restaurants Section */}
              {showRestaurants && filteredRestaurants.length > 0 && (
                <div className="results-section">
                  <h2>Restaurants ({filteredRestaurants.length})</h2>
                  <div className="results-grid">
                    {filteredRestaurants.map((restaurant) => (
                      <RestaurantCard
                        key={restaurant.id}
                        restaurant={restaurant}
                        onSelectRestaurant={onSelectRestaurant}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Food Items Section */}
              {showFood && filteredMenuItems.length > 0 && (
                <div className="results-section">
                  <h2>Food Items ({filteredMenuItems.length})</h2>
                  <div className="results-grid">
                    {filteredMenuItems.map((item) => (
                      <MenuItem
                        key={item.id}
                        item={item}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No results found</h3>
              <p>Try searching for different restaurants or dishes</p>
              <p className="search-suggestions">
                Popular searches: Pizza, Biryani, Chinese, Burger, Desserts
              </p>
            </div>
          )}
        </>
      )}

      {!searchQuery.trim() && (
        <div className="search-suggestions-section">
          <div className="suggestions-icon">🔍</div>
          <h3>Search Restaurants and Food</h3>
          <p>Start typing to find your favorite restaurants or dishes</p>
          <div className="popular-searches">
            <h4>Popular Searches:</h4>
            <div className="search-tags">
              {['Pizza', 'Biryani', 'Chinese', 'Burger', 'Desserts', 'Paneer', 'Fried Rice', 'North Indian'].map(tag => (
                <button
                  key={tag}
                  className="search-tag"
                  onClick={() => setSearchQuery(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;
