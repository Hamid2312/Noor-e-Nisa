import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, ArrowLeft, Shield, Truck, RotateCcw } from 'lucide-react';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { dispatch: cartDispatch } = useCart();
  const { state: wishlistState, dispatch: wishlistDispatch } = useWishlist();

  const product = products.find((p) => p.id === productId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold font-playfair text-gray-900 mb-4">Product Not Found</h2>
          <button onClick={() => navigate('/')} className="text-pink-600 hover:underline">
            Return to Homepage
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const isLiked = wishlistState.items.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    cartDispatch({
      type: 'ADD_ITEM',
      payload: { product, size: selectedSize, color: selectedColor },
    });
  };

  const toggleWishlist = () => {
    wishlistDispatch({ type: 'TOGGLE_ITEM', payload: product });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-pink-600 mb-8 transition-colors group"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to browsing
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2 p-6 sm:p-10 bg-gray-50/50">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-6 shadow-sm"
            >
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {/* Badges */}
              <div className="absolute top-4 left-4 space-y-2">
                {product.originalPrice && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-inter font-semibold block w-max">
                    SALE
                  </span>
                )}
                {product.featured && (
                  <span className="bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-inter font-semibold block w-max">
                    FEATURED
                  </span>
                )}
              </div>
            </motion.div>

            {/* Thumbnails */}
            <div className="flex justify-center space-x-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-20 h-24 rounded-xl border-2 overflow-hidden transition-all duration-200 ${
                    currentImageIndex === idx ? 'border-pink-600 shadow-md ring-2 ring-pink-600/20' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-14 flex flex-col">
            <p className="text-pink-600 font-inter font-semibold tracking-wider uppercase text-sm mb-2">
              {product.category}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold text-gray-900 leading-tight mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex text-pink-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} className={i < Math.floor(product.rating) ? 'text-pink-500' : 'text-gray-300'} />
                ))}
              </div>
              <span className="text-gray-600 font-inter">({product.reviews} Customer Reviews)</span>
            </div>

            <div className="flex items-baseline space-x-4 mb-8">
              <span className="text-3xl font-bold text-gray-900 font-inter">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through font-inter">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-gray-600 font-inter text-lg leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Select Size */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Select Size</h3>
                <button className="text-sm text-pink-600 hover:underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 rounded-full flex items-center justify-center font-inter font-medium text-sm transition-all duration-200 ${
                      selectedSize === size 
                        ? 'bg-gray-900 text-white shadow-lg' 
                        : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-900'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Select Color */}
            <div className="mb-10">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Select Color</h3>
              <div className="flex flex-wrap gap-4">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`relative w-12 h-12 rounded-full border-2 transition-all duration-200 flex items-center justify-center ${
                      selectedColor === color ? 'border-gray-900 scale-110' : 'border-gray-200 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.toLowerCase() }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-4 mt-auto mb-10">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-pink-600 hover:bg-pink-700 text-white h-16 rounded-2xl font-bold font-inter text-lg transition-colors flex items-center justify-center gap-3 shadow-xl shadow-pink-600/20"
              >
                <ShoppingBag size={24} /> Add to Cart
              </button>
              <button
                onClick={toggleWishlist}
                className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-all duration-200 ${
                  isLiked 
                    ? 'border-red-200 bg-red-50 text-red-500 shadow-inner' 
                    : 'border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-500 hover:bg-red-50'
                }`}
              >
                <Heart size={28} fill={isLiked ? 'currentColor' : 'none'} className={isLiked ? 'scale-110 transition-transform' : ''} />
              </button>
            </div>

            {/* Features list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-gray-100">
              <div className="flex items-center text-gray-600">
                <Truck size={20} className="text-pink-600 mr-3" />
                <span className="font-inter text-sm">Free Shipping over PKR 5k</span>
              </div>
              <div className="flex items-center text-gray-600">
                <RotateCcw size={20} className="text-pink-600 mr-3" />
                <span className="font-inter text-sm">7-Day Free Returns</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Shield size={20} className="text-pink-600 mr-3" />
                <span className="font-inter text-sm">Finest Quality Fabric</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetailPage;
