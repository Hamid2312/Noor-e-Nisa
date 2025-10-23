import React from 'react';
import img from '/src/images , assets/banner.png';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24"> {/* Adjusted vertical padding */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center"> {/* Adjusted gap */}
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 md:space-y-8 text-center lg:text-left" // Centered text on mobile, left on larger screens
          >
            <div className="space-y-3 md:space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-center lg:justify-start space-x-2" // Centered stars on mobile
              >
                <div className="flex text-pink-400"> {/* Changed accent to pink for consistency */}
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" className="md:size-20" /> 
                  ))}
                </div>
                <span className="text-gray-600 font-inter text-sm md:text-base">Trusted by 10,000+ customers</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold text-gray-900 leading-tight" // Responsive text sizes
              >
                Elegance
                <span className="text-pink-600"> Redefined</span> {/* Changed primary to pink for consistency */}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-base md:text-lg lg:text-xl text-gray-600 font-inter leading-relaxed max-w-lg mx-auto lg:mx-0" // Responsive text size and max-width for readability
              >
                Discover our exquisite collection of Pakistani ladies' dresses. 
                From traditional lawn suits to modern formal wear, find your perfect style.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start" // Centered buttons on mobile
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 md:px-8 md:py-4 rounded-lg font-inter font-semibold text-base md:text-lg transition-colors duration-200 flex items-center justify-center group w-full sm:w-auto" // Full width on small screens, auto on sm+
              >
                Shop Collection
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={20} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white px-6 py-3 md:px-8 md:py-4 rounded-lg font-inter font-semibold text-base md:text-lg transition-all duration-200 w-full sm:w-auto" // Full width on small screens, auto on sm+
              >
                View Lookbook
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 pt-6 md:pt-8 border-t border-gray-200 mt-8" // Adjusted gap and top margin, responsive grid
            >
              <div className="text-center">
                <div className="text-xl md:text-2xl font-bold text-pink-600 font-playfair">500+</div>
                <div className="text-gray-600 font-inter text-sm md:text-base">Designs</div>
              </div>
              <div className="text-center">
                <div className="text-xl md:text-2xl font-bold text-pink-600 font-playfair">10K+</div>
                <div className="text-gray-600 font-inter text-sm md:text-base">Happy Customers</div>
              </div>
              <div className="text-center col-span-2 md:col-span-1"> {/* Spans 2 cols on mobile for better layout if only 3 items, otherwise 1 */}
                <div className="text-xl md:text-2xl font-bold text-pink-600 font-playfair">24/7</div>
                <div className="text-gray-600 font-inter text-sm md:text-base">Support</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-first lg:order-last" // Image appears above text on mobile, next to it on desktop
          >
            <div className="relative">
              <motion.div
                animate={{ 
                  y: ["0%", "-2%", "0%"], // Subtle floating animation
                  transition: { duration: 4, ease: "easeInOut", repeat: Infinity }
                }}
                className="rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src={img}
                  alt="Beautiful Pakistani dress"
                  className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover" // Responsive height for image
                />
              </motion.div>

              {/* Floating Badge - Hidden on small screens, adjusted for medium screens */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-inter font-bold shadow-lg text-sm hidden sm:block md:top-8 md:right-8 lg:-top-4 lg:-right-4" // Responsive positioning, hidden on mobile
              >
                New Collection
              </motion.div>

              {/* Floating Price Card - Hidden on small screens, adjusted for medium screens */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-4 left-4 bg-white rounded-xl shadow-xl p-4 md:p-6 text-center hidden sm:block md:bottom-8 md:left-8 lg:-bottom-6 lg:-left-6" // Responsive positioning, hidden on mobile
              >
                <div className="text-xs md:text-sm text-gray-600 font-inter">Starting from</div>
                <div className="text-xl md:text-2xl font-bold text-pink-600 font-playfair">PKR 2,999</div>
                <div className="text-xs md:text-sm text-green-600 font-inter">Free Shipping</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Decorations - Adjusted sizes and positions for responsiveness */}
      <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-pink-100 rounded-full -translate-y-24 translate-x-24 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 sm:h-48 bg-red-100 rounded-full translate-y-16 -translate-x-16 opacity-50"></div>
    </section>
  );
};

export default Hero;