
import React from 'react';
import { motion } from 'framer-motion';

const BrandsSection: React.FC<{ brands: string[] }> = ({ brands }) => {
  // Triple the brands for a smooth infinite scroll effect
  const displayBrands = [...brands, ...brands, ...brands];

  return (
    <section id="brands" className="py-24 border-y border-black/5 dark:border-white/5 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <h2 className="text-sm font-bold tracking-[0.5em] text-center text-aura-600 uppercase">Available Aura Selections</h2>
      </div>
      
      <div className="flex gap-12 items-center">
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{ 
            duration: 60, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-16 whitespace-nowrap"
        >
          {displayBrands.map((brand, i) => (
            <span 
              key={`${brand}-${i}`} 
              className="text-3xl md:text-5xl font-bold text-black/10 dark:text-white/10 hover:text-aura-500 transition-colors cursor-default serif uppercase italic tracking-wider"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrandsSection;
