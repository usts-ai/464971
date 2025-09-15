import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { rooms } from '../data/roomData';
import { FaBed, FaUsers, FaExpand, FaCheck, FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Apartments: React.FC = () => {
  const [selectedApartment, setSelectedApartment] = useState(rooms[0]);
  const [imageIndex, setImageIndex] = useState(0);

  const nextImage = () => {
    setImageIndex((prev) => 
      prev === selectedApartment.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setImageIndex((prev) => 
      prev === 0 ? selectedApartment.images.length - 1 : prev - 1
    );
  };

  return (
    <section id="appartements" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800">
            Nos Appartements <span className="text-[#40E0D0]">Premium</span>
          </h2>
          <div className="w-20 h-1 bg-[#FFA500] mx-auto mt-4 mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Découvrez nos appartements luxueux, alliant confort moderne et élégance intemporelle pour un séjour inoubliable.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Apartment Thumbnails */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="grid grid-cols-1 gap-6">
              {rooms.map((room, index) => (
                <motion.div 
                  key={room.id}
                  onClick={() => {
                    setSelectedApartment(room);
                    setImageIndex(0);
                  }}
                  className={`bg-white rounded-lg p-4 shadow-md cursor-pointer transition-all duration-300 
                    ${selectedApartment.id === room.id ? 'border-l-4 border-[#40E0D0]' : 'hover:shadow-lg'}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  whileHover={{ scale: selectedApartment.id === room.id ? 1 : 1.02 }}
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{room.name}</h3>
                  <p className="text-gray-500 mb-3 line-clamp-2">{room.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-[#FFA500] font-bold text-xl">{room.price}€ <span className="text-sm text-gray-500">/nuit</span></span>
                    <motion.button 
                      whileHover={{ x: 5 }}
                      className="text-[#40E0D0] flex items-center"
                    >
                      Détails <FaArrowRight className="ml-1" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Selected Apartment Details */}
          <motion.div 
            className="lg:col-span-2 order-1 lg:order-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={selectedApartment.id}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white rounded-xl overflow-hidden shadow-xl">
              {/* Image Gallery */}
              <div className="relative h-80 md:h-96">
                <motion.img
                  key={imageIndex}
                  src={selectedApartment.images[imageIndex]}
                  alt={selectedApartment.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
                
                <button 
                  onClick={prevImage} 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                >
                  <FaChevronLeft />
                </button>
                
                <button 
                  onClick={nextImage} 
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                >
                  <FaChevronRight />
                </button>
                
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {selectedApartment.images.map((_, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setImageIndex(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === imageIndex ? 'bg-white scale-125' : 'bg-white/50'}`}
                    ></button>
                  ))}
                </div>
              </div>
              
              {/* Apartment Details */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-800">{selectedApartment.name}</h3>
                  <div className="bg-[#FFA500] text-white px-4 py-2 rounded-md font-bold">
                    {selectedApartment.price}€ <span className="text-sm font-normal">/nuit</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">{selectedApartment.description}</p>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="flex flex-col items-center">
                    <div className="bg-[#40E0D0]/10 w-12 h-12 rounded-full flex items-center justify-center mb-2">
                      <FaBed className="text-[#40E0D0] text-xl" />
                    </div>
                    <span className="text-gray-600 text-sm">{selectedApartment.bedType}</span>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <div className="bg-[#40E0D0]/10 w-12 h-12 rounded-full flex items-center justify-center mb-2">
                      <FaUsers className="text-[#40E0D0] text-xl" />
                    </div>
                    <span className="text-gray-600 text-sm">{selectedApartment.capacity} Personnes</span>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <div className="bg-[#40E0D0]/10 w-12 h-12 rounded-full flex items-center justify-center mb-2">
                      <FaExpand className="text-[#40E0D0] text-xl" />
                    </div>
                    <span className="text-gray-600 text-sm">{selectedApartment.size} m²</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Équipements</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {selectedApartment.amenities.slice(0, 6).map((amenity, index) => (
                      <div key={index} className="flex items-center">
                        <FaCheck className="text-[#40E0D0] mr-2" />
                        <span className="text-gray-600">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <motion.button 
                  className="w-full bg-[#40E0D0] hover:bg-[#FFA500] text-white py-3 px-6 rounded-md font-semibold transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Réserver cet appartement
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Apartments;
