import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Sparkles, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-gray-900 min-h-[90vh] flex items-center">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-rose-900/20 via-gray-900 to-black pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="space-y-8"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10"
            >
              <Sparkles size={16} className="text-rose-400" />
              <span className="font-inter text-sm font-semibold tracking-widest uppercase text-rose-50">New Eid Collection</span>
            </motion.div>

            <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-playfair font-bold leading-[1.1]">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-200 to-pink-100"
              >
                Timeless
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="block mt-2 text-white"
              >
                Elegance
              </motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="text-lg sm:text-xl font-inter text-gray-400 leading-relaxed max-w-lg"
            >
              Refining modern modesty. Step into beautifully crafted Pakistani unstitched and prêt collections designed for the soulful woman.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4 pt-6"
            >
              <button
                onClick={() => navigate('/category/new-arrivals')}
                className="group relative px-8 py-4 bg-gradient-to-r from-rose-600 to-rose-500 rounded-full font-inter font-bold text-lg text-white overflow-hidden shadow-[0_0_20px_rgba(225,29,72,0.4)] hover:shadow-[0_0_30px_rgba(225,29,72,0.6)] transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-3"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 drop-shadow-md">Shop Collection</span>
                <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform drop-shadow-md" />
              </button>
              
              <button
                onClick={() => navigate('/category/lawn-suits')}
                className="group px-8 py-4 bg-transparent rounded-full font-inter font-bold text-lg text-white border-2 border-white/20 hover:border-white hover:bg-white/5 transition-all duration-300 w-full sm:w-auto flex items-center justify-center"
              >
                View Lookbook
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Hero Image Frame */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="relative flex justify-center lg:justify-end mt-12 lg:mt-0"
          >
            {/* Main Image Frame container */}
            <div className="relative w-full max-w-md xl:max-w-lg aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_0_40px_rgba(244,63,94,0.15)] hover:shadow-[0_0_60px_rgba(244,63,94,0.25)] border border-white/20 group transition-shadow duration-500">
              <img 
                src="/assets/hero_banner.png" 
                alt="Luxury Pakistani Fashion" 
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/10 to-transparent"></div>
            </div>
            
            {/* Floating Glass Badge 1 */}
            <motion.div 
               animate={{ y: [0, -12, 0] }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-10 -left-6 sm:-left-12 bg-gray-900/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-4"
            >
              <div className="bg-rose-500/20 p-2 rounded-full">
                <ShieldCheck size={24} className="text-rose-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white font-inter tracking-wide">100% Authentic</p>
                <p className="text-xs text-gray-400 font-inter">Premium Fabric</p>
              </div>
            </motion.div>

            {/* Floating Glass Badge 2 */}
            <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute bottom-10 -right-4 sm:-right-8 bg-gray-900/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl max-w-[220px]"
            >
              <div className="flex -space-x-3 mb-3">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="Customer" className="w-10 h-10 rounded-full border-2 border-gray-800 object-cover" />
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop" alt="Customer" className="w-10 h-10 rounded-full border-2 border-gray-800 object-cover" />
                <img src="https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=100&auto=format&fit=crop" alt="Customer" className="w-10 h-10 rounded-full border-2 border-gray-800 object-cover" />
              </div>
              <div className="flex text-rose-400 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-xs font-inter font-medium text-gray-300 leading-tight">
                Loved by highly <span className="text-white font-bold block">satisfying 10,000+ women</span>
              </p>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;