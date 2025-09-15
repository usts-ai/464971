import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { reviews } from '../data/roomData';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section id="avis" className="py-20 px-4 bg-gray-50 overflow-hidden">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800">
            Ce que disent <span className="text-[#40E0D0]">nos clients</span>
          </h2>
          <div className="w-20 h-1 bg-[#FFA500] mx-auto mt-4 mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Découvrez les expériences vécues par nos clients lors de leur séjour chez HOSSEA.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-xl p-8 md:p-10"
            >
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="mb-4 md:mb-0">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-[#40E0D0] mx-auto">
                    <img 
                      src={reviews[currentIndex].avatar} 
                      alt={reviews[currentIndex].name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={i < reviews[currentIndex].rating ? "text-[#FFA500]" : "text-gray-300"} 
                      />
                    ))}
                    <span className="ml-2 text-gray-500 text-sm">{reviews[currentIndex].date}</span>
                  </div>
                  
                  <div className="relative">
                    <FaQuoteLeft className="text-[#40E0D0]/20 text-4xl absolute -left-2 -top-2" />
                    <p className="text-gray-700 mb-4 relative z-10 pl-6 italic">
                      "{reviews[currentIndex].comment}"
                    </p>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800">{reviews[currentIndex].name}</h3>
                  <p className="text-[#40E0D0] font-medium">Client Fidèle</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center mt-8 gap-3">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-[#40E0D0] scale-125' : 'bg-gray-300'
                }`}
                aria-label={`Voir l'avis ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 bg-white shadow-md hover:shadow-lg text-gray-800 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
            aria-label="Avis précédent"
          >
            <FaChevronLeft />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 bg-white shadow-md hover:shadow-lg text-gray-800 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
            aria-label="Avis suivant"
          >
            <FaChevronRight />
          </button>
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a 
            href="#" 
            className="text-[#40E0D0] font-semibold hover:text-[#FFA500] inline-flex items-center transition-colors duration-300"
          >
            Voir tous les avis clients 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
