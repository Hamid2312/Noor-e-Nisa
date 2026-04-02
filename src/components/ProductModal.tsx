import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Star } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const { dispatch: cartDispatch } = useCart();
  const { state: wishlistState, dispatch: wishlistDispatch } = useWishlist();
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const isLiked = wishlistState.items.some(item => item.id === product.id);

  const handleAddToCart = () => {
    cartDispatch({
      type: 'ADD_ITEM',
      payload: { product, size: selectedSize, color: selectedColor }
    });
    onClose();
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
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[80] backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-[900px] sm:max-h-[85vh] bg-white z-[90] rounded-2xl shadow-2xl flex flex-col sm:flex-row overflow-hidden"
          >
            {/* Close Button Mobile (top overlay) */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/50 backdrop-blur rounded-full sm:hidden z-10"
            >
              <X size={20} className="text-gray-900" />
            </button>

            {/* Left Box Image */}
            <div className="w-full sm:w-1/2 h-64 sm:h-auto relative bg-gray-100 flex-shrink-0">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-12 h-12 rounded-lg border-2 overflow-hidden ${currentImageIndex === idx ? 'border-pink-600' : 'border-transparent opacity-70'}`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Detailed Info */}
            <div className="w-full sm:w-1/2 p-6 sm:p-8 flex flex-col overflow-y-auto">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-gray-900 mb-2">
                    {product.name}
                  </h2>
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="text-2xl font-bold text-pink-600">{formatPrice(product.price)}</span>
                    {product.originalPrice && (
                      <span className="text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>
                </div>
                <button onClick={onClose} className="hidden sm:block p-2 text-gray-400 hover:bg-gray-100 rounded-full">
                  <X size={24} />
                </button>
              </div>

              <div className="flex items-center space-x-2 mb-6">
                <div className="flex text-pink-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} className={i < Math.floor(product.rating) ? 'text-pink-400' : 'text-gray-300'} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
              </div>

              <p className="text-gray-600 font-inter mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Sizes */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Sizes</h4>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-md font-inter transition-colors ${selectedSize === size ? 'border-pink-600 bg-pink-50 text-pink-700' : 'border-gray-200 text-gray-600 hover:border-pink-300'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-900 mb-3">Colors</h4>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`relative w-8 h-8 rounded-full border-2 transition-transform ${selectedColor === color ? 'border-pink-600 scale-110' : 'border-gray-300'}`}
                      style={{ backgroundColor: color.toLowerCase() }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-auto flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-bold font-inter transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={20} /> Add to Cart
                </button>
                <button
                  onClick={toggleWishlist}
                  className={`p-4 rounded-xl border flex items-center justify-center transition-colors ${isLiked ? 'border-red-200 bg-red-50 text-red-500' : 'border-gray-200 text-gray-600 hover:border-red-200 hover:text-red-500'}`}
                >
                  <Heart size={24} fill={isLiked ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Tags */}
              <div className="mt-6 pt-6 border-t flex flex-wrap gap-2 text-sm text-gray-500 font-inter">
                <span className="bg-gray-100 px-3 py-1 rounded-full">{product.category}</span>
                {product.featured && <span className="bg-pink-50 text-pink-700 px-3 py-1 rounded-full">Featured</span>}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
