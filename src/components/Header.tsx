import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, Heart, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import CartDrawer from './CartDrawer';
import WishlistDrawer from './WishlistDrawer';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const { state: cartState } = useCart();
  const { state: wishlistState } = useWishlist();

  // Close the menu when search is toggled open/closed
  const toggleSearch = () => {
    setIsSearchOpen(prev => !prev);
    if (!isSearchOpen) {
      setIsMenuOpen(false); // Close mobile menu when opening search
    }
  };

  // Close search when menu is toggled open/closed
  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
    if (!isMenuOpen) {
      setIsSearchOpen(false); // Close search when opening mobile menu
    }
  };

  const navItems = [
    { name: 'New Arrivals', path: '/category/new-arrivals' },
    { name: 'Lawn Collection', path: '/category/lawn-collection' },
    { name: 'Chiffon', path: '/category/chiffon' },
    { name: 'Formal Wear', path: '/category/formal-wear' },
    { name: 'Casual Wear', path: '/category/casual-wear' },
    { name: 'Bridal', path: '/category/bridal' },
    { name: 'Sale', path: '/category/sale' }
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-pink-600 to-rose-700 text-white text-center py-2 text-sm md:text-base">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-medium tracking-wide"
        >
          Free Shipping on Orders Above PKR 5,000 | **COD Available**
        </motion.p>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex-shrink-0 cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <Link to="/">
              <h1 className="text-3xl font-playfair font-extrabold text-pink-700 tracking-wider">
                Noor-e-Nisa
              </h1>
              <p className="text-xs text-gray-600 font-inter">Pakistani Elegance</p>
            </Link>
          </motion.div>

          {/* Desktop Navigation - Hidden on mobile */}
          <nav className="hidden lg:block"> {/* Changed md:block to lg:block for a cleaner main header on tablets */}
            <ul className="flex space-x-8">
              {navItems.map((item) => (
                <motion.li
                  key={item.name}
                  whileHover={{ scale: 1.05, color: '#DB2777' }} // Hover effect on text
                  whileTap={{ scale: 0.98 }}
                  className="list-none"
                >
                  <Link
                    to={item.path}
                    className="text-gray-700 hover:text-pink-600 font-inter font-semibold transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Search Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleSearch}
              className="p-2 text-gray-600 hover:text-pink-600 focus:outline-none"
              aria-label="Toggle Search"
            >
              <Search size={22} className={isSearchOpen ? 'text-pink-600' : ''} />
            </motion.button>

            {/* Account - Visible on all screens */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-gray-600 hover:text-pink-600 focus:outline-none hidden sm:block"
              aria-label="User Account"
            >
              <User size={22} />
            </motion.button>

            {/* Wishlist - Visible on all screens */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 text-gray-600 hover:text-pink-600 focus:outline-none hidden sm:block"
              aria-label="Wishlist"
            >
              <Heart size={22} />
              {wishlistState.items.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={wishlistState.items.length}
                  className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                >
                  {wishlistState.items.length}
                </motion.span>
              )}
            </motion.button>

            {/* Cart - Always visible */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-600 hover:text-pink-600 focus:outline-none"
              aria-label={`Shopping Cart with ${cartState.itemCount} items`}
            >
              <ShoppingBag size={22} />
              {cartState.itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={cartState.itemCount} // Key to trigger animation on count change
                  className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                >
                  {cartState.itemCount}
                </motion.span>
              )}
            </motion.button>

            {/* Mobile Menu Button - Visible on mobile/tablet (up to lg) */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleMenu}
              className="p-2 text-gray-600 hover:text-pink-600 focus:outline-none lg:hidden" // Use lg:hidden to show on all smaller screens
              aria-label="Toggle Mobile Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Search Bar - Full width dropdown */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="py-4 border-t"
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for dresses, suits, and more..."
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-800"
                />
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu - Full width dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t overflow-hidden" // lg:hidden ensures it's only for mobile/tablet
          >
            <nav className="px-4 py-4 sm:px-6">
              <ul className="space-y-2">
                {/* Include primary actions in mobile menu too */}
                <li className="sm:hidden"> 
                  <Link to="/" className="flex items-center py-2 text-gray-700 hover:text-pink-600 font-inter font-medium border-b border-gray-100">
                    <User size={18} className="mr-3" /> Account
                  </Link>
                </li>
                <li className="sm:hidden">
                  <button onClick={() => { setIsWishlistOpen(true); setIsMenuOpen(false); }} className="w-full flex items-center py-2 text-gray-700 hover:text-pink-600 font-inter font-medium border-b border-gray-100">
                    <Heart size={18} className="mr-3" /> Wishlist
                  </button>
                </li>
                {/* Navigation Items */}
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }} // Faster stagger for better feel
                  >
                    <Link
                      to={item.path}
                      className="block py-3 text-gray-700 hover:text-pink-600 font-inter font-medium text-base transition-colors duration-200 border-b border-gray-100 last:border-b-0"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistDrawer isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
    </header>
  );
};

export default Header;