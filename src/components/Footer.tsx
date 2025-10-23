import React from 'react';
import { motion } from 'framer-motion';
import { 
  Facebook, 
  Instagram, 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard,
  Truck,
  Shield
} from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Shop': [
      'New Arrivals',
      'Lawn Collection',
      'Chiffon Dresses',
      'Formal Wear',
      'Casual Wear',
      'Bridal Collection',
      'Sale Items'
    ],
    'Customer Care': [
      'Contact Us',
      'Size Guide',
      'Shipping Info',
      'Returns & Exchanges',
      'Track Your Order',
      'FAQ',
      'Care Instructions'
    ],
    'Company': [
      'About Us',
      'Our Story',
      'Privacy Policy',
      'Terms of Service',
      'Careers',
      'Wholesale',
      'Press'
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-playfair font-bold text-primary-300 mb-4">
              Noor-e-Nisa
            </h3>
            <p className="text-gray-300 font-inter leading-relaxed mb-6">
              Bringing you the finest Pakistani ladies' fashion with a blend of traditional elegance and modern style. Quality craftsmanship meets contemporary design.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-300" />
                <span className="font-inter text-gray-300">+92 300 1234567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-300" />
                <span className="font-inter text-gray-300">info@noor-e-nisa.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-primary-300" />
                <span className="font-inter text-gray-300">Lahore, Pakistan</span>
              </div>
            </div>
          </motion.div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index + 1) * 0.1 }}
            >
              <h4 className="text-lg font-playfair font-semibold mb-6">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-primary-300 font-inter transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 mt-12"
        >
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center space-x-3">
              <Shield className="text-green-400" size={24} />
              <div>
                <div className="font-semibold font-inter">Secure Payment</div>
                <div className="text-sm text-gray-400 font-inter">SSL Encrypted</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <Truck className="text-blue-400" size={24} />
              <div>
                <div className="font-semibold font-inter">Fast Delivery</div>
                <div className="text-sm text-gray-400 font-inter">2-3 Business Days</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <CreditCard className="text-primary-400" size={24} />
              <div>
                <div className="font-semibold font-inter">Cash on Delivery</div>
                <div className="text-sm text-gray-400 font-inter">Available Nationwide</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400 font-inter text-sm"
            >
              © {currentYear} Noor-e-Nisa. All rights reserved. Made with ❤️ in Pakistan.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex space-x-4"
            >
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors duration-200"
                  aria-label={label}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
