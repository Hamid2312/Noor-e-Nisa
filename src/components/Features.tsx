import React from 'react';
import { motion } from 'framer-motion';
import { Truck, CreditCard, RotateCcw, Headphones, Shield, Gift } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'Free delivery on orders above PKR 5,000 across Pakistan',
      color: 'text-blue-600'
    },
    {
      icon: CreditCard,
      title: 'Cash on Delivery',
      description: 'Pay when you receive your order at your doorstep',
      color: 'text-green-600'
    },
    {
      icon: RotateCcw,
      title: 'Easy Returns',
      description: '7-day hassle-free return policy for your peace of mind',
      color: 'text-purple-600'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support via WhatsApp and call',
      color: 'text-orange-600'
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'Premium quality fabrics with detailed quality checks',
      color: 'text-primary-600'
    },
    {
      icon: Gift,
      title: 'Gift Packaging',
      description: 'Beautiful gift wrapping available for special occasions',
      color: 'text-rose-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
            Why Choose Noor-e-Nisa?
          </h2>
          <p className="text-xl text-gray-600 font-inter max-w-2xl mx-auto">
            We're committed to providing you with the best shopping experience and premium quality products
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-md mb-6 ${feature.color}`}
                >
                  <IconComponent size={32} />
                </motion.div>
                
                <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 font-inter leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
