import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ isOpen, onClose }) => {
  const { state: wishlistState, dispatch: wishlistDispatch } = useWishlist();
  const { dispatch: cartDispatch } = useCart();

  const removeItem = (id: string) => {
    wishlistDispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const moveToCart = (product: any) => {
    cartDispatch({
      type: 'ADD_ITEM',
      payload: { product, size: product.sizes[0], color: product.colors[0] }
    });
    removeItem(product.id);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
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
            className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[400px] bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-4 sm:p-6 border-b">
              <div className="flex items-center space-x-2">
                <Heart className="text-pink-600" />
                <h2 className="text-xl font-playfair font-bold text-gray-900">Your Wishlist</h2>
                <span className="bg-pink-100 text-pink-600 text-xs font-bold px-2 py-1 rounded-full">
                  {wishlistState.items.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {wishlistState.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
                  <Heart size={64} className="text-gray-300" />
                  <p className="font-inter text-lg">Your wishlist is empty</p>
                  <button
                    onClick={onClose}
                    className="bg-pink-600 text-white px-6 py-2 rounded-lg font-inter mt-4"
                  >
                    Explore Products
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {wishlistState.items.map((item) => (
                    <div key={item.id} className="flex gap-4 bg-gray-50 p-3 rounded-xl relative group">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-20 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start pr-6">
                            <h3 className="font-playfair font-semibold text-gray-900 line-clamp-1">
                              {item.name}
                            </h3>
                          </div>
                          <span className="font-playfair font-bold text-pink-600 mt-1 block">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                        <button
                          onClick={() => moveToCart(item)}
                          className="mt-2 w-full bg-white border border-pink-600 text-pink-600 py-1.5 rounded text-sm font-semibold hover:bg-pink-600 hover:text-white transition-colors flex items-center justify-center gap-2"
                        >
                          <ShoppingBag size={14} /> Add to Cart
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="absolute top-2 right-2 p-1.5 bg-white rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors shadow-sm"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WishlistDrawer;
