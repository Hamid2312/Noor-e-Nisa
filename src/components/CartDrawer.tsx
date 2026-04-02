import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useCart();

  const updateQuantity = (id: string, currentQuantity: number, delta: number) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { id, quantity: currentQuantity + delta }
    });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[400px] bg-white z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="text-pink-600" />
                <h2 className="text-xl font-playfair font-bold text-gray-900">Your Cart</h2>
                <span className="bg-pink-100 text-pink-600 text-xs font-bold px-2 py-1 rounded-full">
                  {state.itemCount}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {state.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
                  <ShoppingBag size={64} className="text-gray-300" />
                  <p className="font-inter text-lg">Your cart is empty</p>
                  <button
                    onClick={onClose}
                    className="bg-pink-600 text-white px-6 py-2 rounded-lg font-inter"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex gap-4 bg-gray-50 p-3 rounded-xl">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-playfair font-semibold text-gray-900 line-clamp-1">
                              {item.product.name}
                            </h3>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                          <p className="text-sm text-gray-500 font-inter mt-1">
                            {item.size} • {item.color}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-3 bg-white px-2 py-1 rounded-lg border border-gray-200">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity, -1)}
                              className="text-gray-500 hover:text-pink-600"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="font-inter font-medium text-sm w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity, 1)}
                              className="text-gray-500 hover:text-pink-600"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="font-playfair font-bold text-pink-600">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {state.items.length > 0 && (
              <div className="border-t p-4 sm:p-6 bg-gray-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-inter text-gray-600">Subtotal</span>
                  <span className="font-playfair font-bold text-xl text-gray-900">
                    {formatPrice(state.total)}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-4 font-inter text-center">
                  Shipping and taxes calculated at checkout.
                </p>
                <button className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-inter font-bold text-lg transition-colors duration-200 shadow-lg shadow-pink-200">
                  Checkout Now
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
