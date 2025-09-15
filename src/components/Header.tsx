import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaInstagram, FaFacebookF, FaTwitter, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="bg-[#00BFFF] text-white py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <a href="tel:+33123456789" className="flex items-center text-sm hover:text-[#FFA500] transition-colors duration-300">
              <FaPhone className="mr-2" /> +33 1 23 45 67 89
            </a>
            <a href="mailto:contact@hossea.fr" className="flex items-center text-sm hover:text-[#FFA500] transition-colors duration-300">
              <FaEnvelope className="mr-2" /> contact@hossea.fr
            </a>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-[#FFA500] transition-colors duration-300">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-[#FFA500] transition-colors duration-300">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-[#FFA500] transition-colors duration-300">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      <motion.header 
        className={`py-4 px-6 fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg text-black' : 'bg-transparent text-white'}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto flex justify-between items-center">
          <motion.div 
            className="text-2xl font-extrabold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <a href="#" className="flex items-center">
              <span className="text-[#40E0D0]">HOSS</span>
              <span className="text-[#FFA500]">EA</span>
            </a>
          </motion.div>

          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              {['Accueil', 'Appartements', 'Services', 'Galerie', 'Avis', 'Contact'].map((item, index) => (
                <motion.li 
                  key={item}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * (index + 1) }}
                >
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className={`font-medium hover:text-[#40E0D0] transition-colors duration-300 ${scrolled ? 'text-gray-800' : 'text-white'}`}
                  >
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.button 
            className="hidden md:block bg-[#FFA500] hover:bg-[#40E0D0] text-white py-2 px-4 rounded-md transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Réserver
          </motion.button>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`text-2xl ${scrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-90 z-40 flex flex-col justify-center items-center md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav>
              <ul className="flex flex-col space-y-6 text-center">
                {['Accueil', 'Appartements', 'Services', 'Galerie', 'Avis', 'Contact'].map((item, index) => (
                  <motion.li 
                    key={item}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <a 
                      href={`#${item.toLowerCase()}`} 
                      className="text-white text-xl hover:text-[#40E0D0] transition-colors duration-300"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.button 
              className="mt-10 bg-[#FFA500] hover:bg-[#40E0D0] text-white py-2 px-6 rounded-md transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              Réserver
            </motion.button>

            <div className="mt-10 flex space-x-6">
              {[FaFacebookF, FaInstagram, FaTwitter].map((Icon, index) => (
                <motion.a 
                  key={index}
                  href="#" 
                  className="text-white hover:text-[#40E0D0] text-xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + (0.1 * index) }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from hiding under the header */}
      <div className={`${scrolled ? 'h-24 md:h-20' : 'h-36 md:h-20'} md:h-32`}></div>
    </>
  );
};

export default Header;
