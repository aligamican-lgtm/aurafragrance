
import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ChevronRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-aura-900/10 dark:from-aura-900/20 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-aura-600/5 blur-3xl pointer-events-none" />
      
      {/* Animated Floating Circles */}
      <motion.div 
        animate={{ 
          y: [0, -30, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-10 w-64 h-64 border border-aura-500/10 rounded-full"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 left-1/4 w-32 h-32 bg-aura-500/5 rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full border border-aura-500/30 bg-aura-900/10 dark:bg-aura-900/20 text-aura-600 dark:text-aura-400 text-xs font-bold tracking-[0.2em] uppercase mb-6"
          >
            A Heritage of Scent
          </motion.span>
          
          <h1 className="text-5xl md:text-8xl font-bold leading-[1.1] mb-8 tracking-tight">
            Authentic <br />
            <span className="gradient-text serif italic font-normal">Aura</span> <br />
            Fragrances.
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-lg leading-relaxed font-light">
            Luxury perfume wholesale and retail excellence for over 20 years. 100% authentic products - no exceptions. Sourced from global designers directly to our Houston warehouse.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-aura-900 dark:bg-white text-white dark:text-aura-950 font-bold rounded-full flex items-center justify-center gap-2 group hover:bg-aura-600 hover:text-white transition-all shadow-xl"
            >
              <ShoppingBag size={20} />
              Shop Authentic
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass rounded-full font-bold border border-black/10 dark:border-white/10 hover:border-aura-500 transition-all"
            >
              Wholesale Inquiry
            </motion.button>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-black/5 dark:border-white/5 pt-12">
            <div>
              <p className="text-2xl font-bold">20+</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-widest">Years in Biz</p>
            </div>
            <div className="w-px h-10 bg-black/10 dark:bg-white/10" />
            <div>
              <p className="text-2xl font-bold">100%</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-widest">Original</p>
            </div>
            <div className="w-px h-10 bg-black/10 dark:bg-white/10" />
            <div>
              <p className="text-2xl font-bold">Houston</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-widest">Location</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative group hidden lg:block"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-aura-600/20 to-transparent rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity" />
          <img 
            src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1000" 
            alt="Aura Fragrance Bottle" 
            className="relative z-10 w-full max-w-lg mx-auto rounded-[3rem] shadow-2xl shadow-aura-900/20 grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
          />
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-10 -right-10 z-20 glass p-6 rounded-3xl dark:bg-black/60 light:bg-white/60"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-aura-500/20 flex items-center justify-center">
                <Sparkles className="text-aura-500" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Featured</p>
                <p className="font-bold text-aura-600 dark:text-aura-400">Eiffel Selection</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
