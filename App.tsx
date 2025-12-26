
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ChevronDown, ShoppingBag, Globe, MapPin, 
  Clock, Truck, ShieldCheck, Sparkles, Search, Send, Sun, Moon
} from 'lucide-react';
import { NAV_ITEMS, TOP_BAR_TEXT, BRANDS, TYPES } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import About from './components/About';
import BrandsSection from './components/BrandsSection';
import Footer from './components/Footer';
import Assistant from './components/Assistant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.className = 'dark bg-black text-white';
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      document.body.className = 'light bg-aura-50 text-black';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="relative min-h-screen transition-colors duration-500 selection:bg-aura-500 selection:text-white">
      {/* Top Banner */}
      <div className="bg-aura-900/40 dark:bg-aura-900/40 border-b border-aura-800/30 py-2 px-4 text-center overflow-hidden">
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs md:text-sm font-medium tracking-widest text-aura-900 dark:text-aura-200 uppercase"
        >
          {TOP_BAR_TEXT}
        </motion.p>
      </div>

      <Navbar isScrolled={isScrolled} theme={theme} onToggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        
        <section className="py-20 bg-gradient-to-b from-transparent via-aura-950/10 dark:via-aura-950/20 to-transparent">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="p-8 glass rounded-2xl flex flex-col items-center text-center group hover:bg-aura-900/10 transition-colors">
                <div className="w-16 h-16 bg-aura-900/10 dark:bg-aura-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Globe className="text-aura-600 dark:text-aura-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">20+ Years Experience</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">A trusted name in the fragrance industry, providing excellence since the early 2000s from our Houston hub.</p>
              </div>
              <div className="p-8 glass rounded-2xl flex flex-col items-center text-center group hover:bg-aura-900/10 transition-colors">
                <div className="w-16 h-16 bg-aura-900/10 dark:bg-aura-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="text-aura-600 dark:text-aura-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">No Exceptions Authenticity</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">100% authentic products. We source directly and maintain the highest standards of quality control.</p>
              </div>
              <div className="p-8 glass rounded-2xl flex flex-col items-center text-center group hover:bg-aura-900/10 transition-colors">
                <div className="w-16 h-16 bg-aura-900/10 dark:bg-aura-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <MapPin className="text-aura-600 dark:text-aura-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Houston Warehouse</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Visit our FM 529 location for a premium selection of the world's most desired fragrances.</p>
              </div>
            </motion.div>
          </div>
        </section>

        <Categories />
        <BrandsSection brands={BRANDS} />
        <About />
      </main>

      <Footer />
      
      {/* Interactive AI Assistant */}
      <Assistant theme={theme} />
    </div>
  );
};

export default App;
