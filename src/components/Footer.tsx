import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#00234b] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">
              <span className="text-[#40E0D0]">HOSS</span>
              <span className="text-[#FFA500]">EA</span>
            </h3>
            <p className="text-gray-300 mb-6">
              Découvrez l'élégance et le confort de notre appart'hôtel de luxe dans le sud-ouest de la France.
            </p>
            <div className="flex space-x-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-[#003366] hover:bg-[#40E0D0] rounded-full flex items-center justify-center transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6 relative">
              Liens Utiles
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#FFA500]" style={{ bottom: '-8px' }}></span>
            </h3>
            <ul className="space-y-3">
              {[
                'Accueil',
                'À Propos',
                'Appartements',
                'Galerie',
                'Services',
                'Réservation',
                'Contact',
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-[#40E0D0] transition-colors duration-300 flex items-center"
                  >
                    <span className="mr-2">›</span> {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6 relative">
              Contact
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#FFA500]" style={{ bottom: '-8px' }}></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-[#40E0D0] mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-300">123 Avenue des Pins, 33000 Bordeaux, France</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-[#40E0D0] mr-3 flex-shrink-0" />
                <a href="tel:+33123456789" className="text-gray-300 hover:text-[#40E0D0] transition-colors duration-300">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-[#40E0D0] mr-3 flex-shrink-0" />
                <a href="mailto:contact@hossea.fr" className="text-gray-300 hover:text-[#40E0D0] transition-colors duration-300">
                  contact@hossea.fr
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6 relative">
              Newsletter
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#FFA500]" style={{ bottom: '-8px' }}></span>
            </h3>
            <p className="text-gray-300 mb-6">
              Inscrivez-vous pour recevoir nos offres spéciales et actualités.
            </p>
            <form className="relative">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full py-3 px-4 bg-white bg-opacity-10 rounded-md outline-none focus:ring-2 focus:ring-[#40E0D0] transition-all duration-300"
              />
              <motion.button
                type="submit"
                className="mt-3 w-full bg-[#FFA500] hover:bg-[#40E0D0] text-white py-3 px-4 rounded-md transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                S'abonner
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p>© {currentYear} HOSSEA. Tous droits réservés.</p>
          <div className="mt-4 flex justify-center space-x-6">
            <a href="#" className="hover:text-[#40E0D0] transition-colors duration-300">Mentions Légales</a>
            <a href="#" className="hover:text-[#40E0D0] transition-colors duration-300">Politique de Confidentialité</a>
            <a href="#" className="hover:text-[#40E0D0] transition-colors duration-300">CGV</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
