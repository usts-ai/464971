import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data/roomData';
import { FaConcierge, FaMugHot, FaSpa, FaShuttleVan } from 'react-icons/fa';

const Services: React.FC = () => {
  // Map pour les icônes
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'concierge':
        return <FaConcierge className="text-4xl text-[#FFA500] group-hover:text-white transition-colors duration-300" />;
      case 'breakfast':
        return <FaMugHot className="text-4xl text-[#FFA500] group-hover:text-white transition-colors duration-300" />;
      case 'spa':
        return <FaSpa className="text-4xl text-[#FFA500] group-hover:text-white transition-colors duration-300" />;
      case 'shuttle':
        return <FaShuttleVan className="text-4xl text-[#FFA500] group-hover:text-white transition-colors duration-300" />;
      default:
        return <FaConcierge className="text-4xl text-[#FFA500] group-hover:text-white transition-colors duration-300" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="services" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800">
            Nos <span className="text-[#40E0D0]">Services</span> Premium
          </h2>
          <div className="w-20 h-1 bg-[#FFA500] mx-auto mt-4 mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Découvrez notre gamme de services exclusifs pour rendre votre séjour aussi confortable que mémorable.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div 
              key={service.id}
              className="group bg-white border border-gray-200 hover:border-transparent hover:bg-[#40E0D0] rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="w-20 h-20 bg-gray-50 group-hover:bg-white rounded-full flex items-center justify-center mb-6 transition-colors duration-300">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 group-hover:text-white mb-3 transition-colors duration-300">
                {service.name}
              </h3>
              <p className="text-gray-600 group-hover:text-white transition-colors duration-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.button 
            className="bg-[#FFA500] hover:bg-[#40E0D0] text-white py-3 px-8 rounded-md font-semibold transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Découvrir tous nos services
          </motion.button>
        </motion.div>
      </div>

      {/* Feature Service */}
      <motion.div 
        className="container mx-auto mt-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div 
            className="rounded-xl overflow-hidden relative"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.pexels.com/photos/5225021/pexels-photo-5225021.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Service Spa & Bien-être" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
              <div className="p-8">
                <span className="inline-block bg-[#40E0D0] text-white text-sm font-medium px-3 py-1 rounded-md mb-3">
                  Le plus demandé
                </span>
                <h3 className="text-2xl font-bold text-white">Service Spa & Bien-être</h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Détendez-vous dans notre <span className="text-[#40E0D0]">espace bien-être</span></h3>
            <p className="text-gray-600 mb-6">
              Plongez dans un monde de détente absolue avec notre espace bien-être exclusif. Notre spa propose une gamme complète de soins personnalisés, une piscine chauffée, un sauna finlandais et un hammam traditionnel pour une expérience régénérante.
            </p>
            <ul className="mb-8 space-y-3">
              <li className="flex items-center text-gray-600">
                <span className="bg-[#FFA500]/20 text-[#FFA500] p-1 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Soins du visage et du corps personnalisés
              </li>
              <li className="flex items-center text-gray-600">
                <span className="bg-[#FFA500]/20 text-[#FFA500] p-1 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Massages relaxants avec des huiles essentielles
              </li>
              <li className="flex items-center text-gray-600">
                <span className="bg-[#FFA500]/20 text-[#FFA500] p-1 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Piscine intérieure chauffée à 28°C
              </li>
              <li className="flex items-center text-gray-600">
                <span className="bg-[#FFA500]/20 text-[#FFA500] p-1 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Sauna finlandais et hammam traditionnel
              </li>
            </ul>
            <motion.button 
              className="bg-[#40E0D0] hover:bg-[#FFA500] text-white py-3 px-6 rounded-md font-semibold transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Réserver un soin
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
