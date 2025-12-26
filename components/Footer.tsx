
import React from 'react';
import { Facebook, Instagram, Twitter, Phone, Mail, Send, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-white dark:bg-black pt-24 pb-12 border-t border-black/5 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-2xl font-bold serif uppercase tracking-widest text-aura-950 dark:text-white">Aura</span>
              <span className="text-xs tracking-widest text-aura-600 dark:text-aura-400 uppercase font-semibold italic">Fragrance</span>
            </div>
            <p className="text-gray-600 dark:text-gray-500 text-sm leading-relaxed">
              100% Authentic Products - No Exceptions. We've been in business for over 20 years serving Houston and beyond.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-aura-600 hover:text-white transition-colors text-aura-700"><Facebook size={18}/></a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-aura-600 hover:text-white transition-colors text-aura-700"><Instagram size={18}/></a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-aura-600 hover:text-white transition-colors text-aura-700"><Twitter size={18}/></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-aura-700 dark:text-aura-500">Contact Us</h4>
            <div className="space-y-4 text-sm text-gray-700 dark:text-gray-500">
              <p className="font-semibold text-aura-800 dark:text-aura-400">Main Sales: (281) 572-0345</p>
              <p className="font-semibold text-aura-800 dark:text-aura-400">Warehouse: (713) 466-8383</p>
              <a href="#" className="flex items-center gap-2 text-aura-700 dark:text-aura-500 hover:text-aura-600 underline transition-colors decoration-aura-300">
                <Mail size={14} />
                CLICK HERE to send a message
              </a>
              <p className="text-xs italic text-aura-800/60 dark:text-aura-500/60">Phones open 10am - 7pm CST</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-aura-700 dark:text-aura-500">Location</h4>
            <ul className="space-y-4 text-sm text-gray-700 dark:text-gray-500">
              <li>
                <strong>Perfume Warehouse 1</strong><br />
                13225 Farm to Market Rd 529 #106,<br />
                Houston, TX 77041, USA
              </li>
              <li>
                <a href="https://maps.google.com" target="_blank" className="flex items-center gap-2 text-aura-700 dark:text-aura-500 hover:text-aura-600 transition-colors">
                  <ExternalLink size={14} />
                  Get Directions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-aura-700 dark:text-aura-500">Our Promise</h4>
            <p className="text-sm text-gray-600 dark:text-gray-500 mb-4">Subscribe for arrival alerts and authentic fragrance guides.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-aura-600 dark:text-white"
              />
              <button className="bg-aura-700 p-2 rounded-lg hover:bg-aura-600 transition-colors text-white shadow-lg">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 dark:text-gray-600 uppercase tracking-widest font-medium">
          <p>© 2024 Aura Fragrance. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-aura-600 transition-colors">Authenticity Guarantee</a>
            <a href="#" className="hover:text-aura-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-aura-600 transition-colors">Shipping</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
