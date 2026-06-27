import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import RestaurantCarousel from './components/RestaurantCarousel';
import RestaurantGrid from './components/RestaurantGrid';
import MenuList from './components/MenuList';
import Cart from './components/Cart';
import Help from './components/Help';
import Search from './components/Search';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const handleSelectRestaurant = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setCurrentPage('menu');
    window.scrollTo(0, 0);
  };

  const handleCartClick = () => {
    setCurrentPage('cart');
    window.scrollTo(0, 0);
  };

  const handleHelpClick = () => {
    setCurrentPage('help');
    window.scrollTo(0, 0);
  };

  const handleSearchClick = () => {
    setCurrentPage('search');
    window.scrollTo(0, 0);
  };

  const handleGoHome = () => {
    setCurrentPage('home');
    setSelectedRestaurant(null);
    window.scrollTo(0, 0);
  };

  return (
    <CartProvider>
      <div className="app">
        <Navbar 
          onCartClick={handleCartClick}
          onHelpClick={handleHelpClick}
          onSearchClick={handleSearchClick}
          currentPage={currentPage}
        />
        <main className="main-content">
          {currentPage === 'home' && (
            <>
              <RestaurantCarousel onSelectRestaurant={handleSelectRestaurant} />
              <hr className="divider" />
              <RestaurantGrid onSelectRestaurant={handleSelectRestaurant} />
            </>
          )}
          {currentPage === 'menu' && selectedRestaurant && (
            <>
              <div className="back-button-container">
                <button className="back-btn" onClick={handleGoHome}>
                  ← Back to Restaurants
                </button>
              </div>
              <MenuList 
                restaurantId={selectedRestaurant.id}
                restaurantName={selectedRestaurant.name}
              />
            </>
          )}
          {currentPage === 'cart' && (
            <>
              <div className="back-button-container">
                <button className="back-btn" onClick={handleGoHome}>
                  ← Continue Shopping
                </button>
              </div>
              <Cart />
            </>
          )}
          {currentPage === 'help' && (
            <>
              <div className="back-button-container">
                <button className="back-btn" onClick={handleGoHome}>
                  ← Back to Home
                </button>
              </div>
              <Help />
            </>
          )}
          {currentPage === 'search' && (
            <>
              <div className="back-button-container">
                <button className="back-btn" onClick={handleGoHome}>
                  ← Back to Home
                </button>
              </div>
              <Search 
                onSelectRestaurant={handleSelectRestaurant}
                onBackHome={handleGoHome}
              />
            </>
          )}
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
export default App;
