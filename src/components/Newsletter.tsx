import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Gift } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-rose-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm"
          >
            <Gift className="text-white" size={40} />
          </motion.div>

          {/* Content */}
          <div className="space-y-4">
            <h2 className="text-4xl font-playfair font-bold text-white">
              Stay in Style
            </h2>
            <p className="text-xl text-white/90 font-inter max-w-2xl mx-auto">
              Subscribe to our newsletter and get 15% off your first order. 
              Be the first to know about new collections, exclusive offers, and fashion tips.
            </p>
          </div>

          {/* Newsletter Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-md mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-12 pr-4 py-4 rounded-lg bg-white border-0 focus:outline-none focus:ring-2 focus:ring-white/50 font-inter"
                  required
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-inter font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.form>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: isSubscribed ? 1 : 0, 
              scale: isSubscribed ? 1 : 0.8 
            }}
            className="text-white font-inter"
          >
            ✨ Thank you for subscribing! Check your email for the discount code.
          </motion.div>

          {/* Benefits */}
          <div className="grid sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
            <div className="text-white/90">
              <div className="text-2xl font-bold font-playfair mb-1">15%</div>
              <div className="text-sm font-inter">First Order Discount</div>
            </div>
            <div className="text-white/90">
              <div className="text-2xl font-bold font-playfair mb-1">Weekly</div>
              <div className="text-sm font-inter">New Arrivals</div>
            </div>
            <div className="text-white/90">
              <div className="text-2xl font-bold font-playfair mb-1">Exclusive</div>
              <div className="text-sm font-inter">Member Offers</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
