import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUsers, FaArrowRight } from 'react-icons/fa';

const Booking: React.FC = () => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: 'all'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dans une vraie application, ceci enverrait les données au backend
    console.log('Recherche de disponibilités avec:', formData);
  };

  return (
    <section id="reservation" className="py-20 px-4 bg-[#00234b] relative">
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')` }}
      ></div>
      
      <div className="container mx-auto relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Réservez <span className="text-[#40E0D0]">Votre Séjour</span>
          </h2>
          <div className="w-20 h-1 bg-[#FFA500] mx-auto mt-4 mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Vérifiez la disponibilité de nos appartements et réservez directement en ligne.
          </p>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-2xl max-w-4xl mx-auto overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5">
            <div className="col-span-3 p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Vérifier la disponibilité</h3>
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="checkIn" className="block text-gray-700 font-medium mb-2">Date d'arrivée</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <FaCalendarAlt className="text-[#40E0D0]" />
                      </div>
                      <input
                        type="date"
                        id="checkIn"
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:ring-[#40E0D0] focus:border-[#40E0D0] outline-none"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="checkOut" className="block text-gray-700 font-medium mb-2">Date de départ</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <FaCalendarAlt className="text-[#40E0D0]" />
                      </div>
                      <input
                        type="date"
                        id="checkOut"
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:ring-[#40E0D0] focus:border-[#40E0D0] outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="guests" className="block text-gray-700 font-medium mb-2">Nombre de personnes</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <FaUsers className="text-[#40E0D0]" />
                      </div>
                      <select
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:ring-[#40E0D0] focus:border-[#40E0D0] outline-none appearance-none bg-white"
                        required
                      >
                        {[1, 2, 3, 4, 5, 6].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'personne' : 'personnes'}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="roomType" className="block text-gray-700 font-medium mb-2">Type d'appartement</label>
                    <div className="relative">
                      <select
                        id="roomType"
                        name="roomType"
                        value={formData.roomType}
                        onChange={handleChange}
                        className="w-full pl-3 pr-10 py-3 border border-gray-300 rounded-md focus:ring-[#40E0D0] focus:border-[#40E0D0] outline-none appearance-none bg-white"
                      >
                        <option value="all">Tous les appartements</option>
                        <option value="suite">Suite Prestige Vue Mer</option>
                        <option value="familial">Appartement Familial Deluxe</option>
                        <option value="studio">Studio Élégance</option>
                        <option value="penthouse">Penthouse Luxe</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                
                <motion.button 
                  type="submit"
                  className="w-full bg-[#FFA500] hover:bg-[#40E0D0] text-white py-3 px-6 rounded-md font-semibold flex items-center justify-center transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Vérifier la disponibilité <FaArrowRight className="ml-2" />
                </motion.button>
              </form>
              
              <p className="text-gray-500 mt-4 text-sm text-center">
                Prix le plus bas garanti. Pas de frais de réservation.
              </p>
            </div>
            
            <div className="col-span-2 bg-[#40E0D0] p-8 flex flex-col justify-center text-white">
              <h3 className="text-2xl font-bold mb-6">Avantages de la réservation directe</h3>
              
              <ul className="space-y-4">
                {[
                  'Meilleur tarif garanti',
                  'Petit-déjeuner offert',
                  'Annulation gratuite jusqu\'à 48h',
                  'Check-in prioritaire',
                  'Surclassement selon disponibilité'
                ].map((item, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + (index * 0.1) }}
                  >
                    <span className="bg-white text-[#40E0D0] p-1 rounded-full mr-3 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </motion.li>
                ))}
              </ul>
              
              <div className="mt-8 p-4 bg-white bg-opacity-20 rounded-lg">
                <p className="font-bold">Utilisez le code "DIRECT10" pour 10% de réduction supplémentaire !</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Booking;
