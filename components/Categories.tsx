
import React from 'react';
import { motion } from 'framer-motion';

const Categories: React.FC = () => {
  const categories = [
    {
      title: "Designer Men",
      image: "https://images.unsplash.com/photo-1592914610354-fd354ea45e48?auto=format&fit=crop&q=80&w=800",
      count: "1,200+ Products",
      desc: "Distinctive & powerful"
    },
    {
      title: "Luxury Women",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
      count: "1,500+ Products",
      desc: "Radiant & timeless"
    },
    {
      title: "Warehouse Deals",
      // High-quality image of fragrance boxes/packaging representing inventory
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800",
      count: "400+ Products",
      desc: "Houston FM 529 exclusives"
    }
  ];

  return (
    <section id="categories" className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 text-aura-950 dark:text-white"
          >
            The <span className="serif italic">Aura</span> Collections
          </motion.h2>
          <div className="w-24 h-1 bg-aura-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-[2rem] aspect-[4/5] cursor-pointer"
            >
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aura-950 via-aura-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform transition-transform duration-500 group-hover:-translate-y-2 text-white">
                <span className="text-aura-300 text-xs font-bold tracking-[0.3em] uppercase mb-2">Authentic</span>
                <h3 className="text-3xl font-bold mb-2">{cat.title}</h3>
                <p className="text-gray-300 text-sm mb-6">{cat.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-aura-200">{cat.count}</span>
                  <motion.div 
                    whileHover={{ x: 5 }}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md group-hover:bg-aura-600 transition-colors"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
