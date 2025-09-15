import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800">
            <span className="text-[#40E0D0]">Contactez</span> Nous
          </h2>
          <div className="w-20 h-1 bg-[#FFA500] mx-auto mt-4 mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Nous sommes à votre disposition pour toute question ou demande spécifique.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div 
            className="bg-gray-50 rounded-xl p-8 h-full"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Nos coordonnées</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-[#40E0D0]/10 p-3 rounded-full mr-4">
                  <FaMapMarkerAlt className="text-[#40E0D0] text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Adresse</h4>
                  <p className="text-gray-600">123 Avenue des Pins, 33000 Bordeaux, France</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#40E0D0]/10 p-3 rounded-full mr-4">
                  <FaPhone className="text-[#40E0D0] text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Téléphone</h4>
                  <p className="text-gray-600">+33 1 23 45 67 89</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#40E0D0]/10 p-3 rounded-full mr-4">
                  <FaEnvelope className="text-[#40E0D0] text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Email</h4>
                  <p className="text-gray-600">contact@hossea.fr</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#40E0D0]/10 p-3 rounded-full mr-4">
                  <FaClock className="text-[#40E0D0] text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Horaires de réception</h4>
                  <p className="text-gray-600">Tous les jours : 7h00 - 22h00</p>
                  <p className="text-gray-600">Check-in: 15h00 - 21h00</p>
                  <p className="text-gray-600">Check-out: jusqu'à 11h00</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <h4 className="font-semibold text-gray-800 mb-4">Suivez-nous</h4>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'linkedin'].map((social, index) => (
                  <motion.a 
                    key={social}
                    href={`#${social}`} 
                    className="bg-[#40E0D0]/10 hover:bg-[#40E0D0] w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <img 
                      src={`https://cdn.simpleicons.org/${social}/40E0D0`} 
                      alt={social} 
                      className="w-5 h-5" 
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="bg-gray-50 rounded-xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Envoyez-nous un message</h3>
            
            <form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                    Nom complet
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[#40E0D0] focus:border-[#40E0D0] outline-none"
                    placeholder="Votre nom"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                    Email
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[#40E0D0] focus:border-[#40E0D0] outline-none"
                    placeholder="Votre email"
                    required
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                  Sujet
                </label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[#40E0D0] focus:border-[#40E0D0] outline-none"
                  placeholder="Sujet de votre message"
                  required
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                  Message
                </label>
                <textarea 
                  id="message" 
                  rows={5} 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[#40E0D0] focus:border-[#40E0D0] outline-none resize-none"
                  placeholder="Votre message"
                  required
                ></textarea>
              </div>
              
              <div className="mb-6">
                <label className="flex items-center">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 text-[#40E0D0] border-gray-300 rounded focus:ring-[#40E0D0]"
                    required
                  />
                  <span className="ml-2 text-gray-600 text-sm">
                    J'accepte que mes données soient traitées conformément à la politique de confidentialité.
                  </span>
                </label>
              </div>
              
              <motion.button 
                type="submit" 
                className="bg-[#40E0D0] hover:bg-[#FFA500] text-white py-3 px-6 rounded-md font-semibold w-full transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Envoyer le message
              </motion.button>
            </form>
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-16 rounded-xl overflow-hidden h-96"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d91160.70620279828!2d-0.6434906595733312!3d44.83765265653738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd5527e8f751ca81%3A0x796386037b397950!2sBordeaux!5e0!3m2!1sfr!2sfr!4v1694995086599!5m2!1sfr!2sfr"
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Carte HOSSEA"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
