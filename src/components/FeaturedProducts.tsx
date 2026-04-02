import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { featuredProducts } from '../data/mockData';

const FeaturedProducts: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 mb-4">
            Featured Masterpieces
          </h2>
          <p className="text-xl text-gray-500 font-inter max-w-2xl mx-auto mb-10">
            Handpicked selections from our latest collection, loved by our customers
          </p>
          
          <motion.button
            whileHover={{ x: 5 }}
            onClick={() => navigate('/category/new-arrivals')}
            className="inline-flex items-center space-x-2 text-rose-600 hover:text-rose-700 font-inter font-bold tracking-wide uppercase text-sm transition-colors"
          >
            <span>View Complete Collection</span>
            <ArrowRight size={18} />
          </motion.button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProducts.slice(0, 8).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
