import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HeroBanner: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.pexels.com/photos/6782567/pexels-photo-6782567.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')`,
          transform: `translateY(${scrollY * 0.3}px)` 
        }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <div className="container max-w-5xl text-center">
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block">Bienvenue chez</span>
            <span className="block text-[#40E0D0]">HOSS<span className="text-[#FFA500]">EA</span></span>
            <span className="block text-2xl md:text-3xl lg:text-4xl mt-4">Appart'hôtel de luxe</span>
          </motion.h1>
          
          <motion.p 
            className="text-white text-lg md:text-xl mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Découvrez une expérience d'hébergement unique alliant le luxe d'un hôtel 5 étoiles 
            et le confort d'un appartement privé au cœur du Sud-Ouest de la France.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button 
              className="bg-[#FFA500] hover:bg-[#FFB84D] text-white py-3 px-8 rounded-md font-semibold text-lg transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Réserver maintenant
            </motion.button>
            
            <motion.button 
              className="bg-transparent hover:bg-white/20 border-2 border-white text-white py-3 px-8 rounded-md font-semibold text-lg transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir nos suites
            </motion.button>
          </motion.div>

          <motion.div 
            className="absolute bottom-12 left-0 right-0 flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <div className="flex space-x-4">
              <motion.div 
                className="w-3 h-3 rounded-full bg-white"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: 0 }}
              />
              <motion.div 
                className="w-3 h-3 rounded-full bg-white"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
              />
              <motion.div 
                className="w-3 h-3 rounded-full bg-white"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
              />
            </div>
          </motion.div>
        </div>
      </div>
      
      <div 
        className="absolute bottom-0 left-0 right-0 h-20"
        style={{
          background: 'linear-gradient(to top, white, transparent)'
        }}
      ></div>
    </div>
  );
};

export default HeroBanner;
