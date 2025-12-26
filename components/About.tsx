
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, History } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-aura-900/5 -skew-y-6 transform translate-y-12" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-aura-950 dark:text-white">
              A Legacy of <br />
              <span className="serif italic">Fragrance Excellence</span>
            </h2>
            <p className="text-gray-700 dark:text-gray-400 mb-8 leading-relaxed text-lg">
              We've been in business for over 20 years! Aura Fragrance is a family-owned destination for world-class perfumes based in Houston, Texas. Our commitment is simple: 100% authentic products, no exceptions. Visit our warehouse location to experience our vast collection in person.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 glass rounded-2xl">
                <MapPin className="text-aura-700 dark:text-aura-500 mb-4" size={24} />
                <h4 className="font-bold mb-2 text-aura-950 dark:text-white">Houston Warehouse</h4>
                <p className="text-sm text-gray-600 dark:text-gray-500">
                  13225 Farm to Market Rd 529 #106,<br />
                  Houston, TX 77041, USA<br />
                  <strong>FM 529 Perfume Warehouse 1</strong>
                </p>
              </div>
              <div className="p-6 glass rounded-2xl">
                <Clock className="text-aura-700 dark:text-aura-500 mb-4" size={24} />
                <h4 className="font-bold mb-2 text-aura-950 dark:text-white">Phone Hours</h4>
                <p className="text-sm text-gray-600 dark:text-gray-500 italic mb-2 text-aura-700 dark:text-aura-400">Open 10am to 7pm CST</p>
                <div className="flex items-center gap-2 text-aura-800 dark:text-aura-400 font-bold">
                  <Phone size={14} />
                  <span>(281) 572-0345</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl shadow-aura-900/10 dark:shadow-aura-900/40">
              <img 
                // Updated to a more playful and professional fragrance lifestyle image
                src="https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&q=80&w=1000" 
                alt="Aura Fragrance Lifestyle" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-aura-600/10 mix-blend-overlay" />
            </div>
            
            <div className="absolute -bottom-8 -right-8 md:-left-8 bg-aura-800 p-8 rounded-3xl shadow-2xl max-w-xs text-white">
              <History className="mb-4 text-aura-200" size={32} />
              <p className="font-bold text-xl mb-2 italic serif">20+ Years Strong</p>
              <p className="text-aura-100 text-sm">Serving the Houston community and global perfume enthusiasts with pride since the beginning.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
