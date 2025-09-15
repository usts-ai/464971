import React, { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroBanner from '../components/HeroBanner';
import Apartments from '../components/Apartments';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Gallery from '../components/Gallery';
import Booking from '../components/Booking';
import Contact from '../components/Contact';
import { motion, useScroll, useSpring } from 'framer-motion';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Ajout du Tailwind CSS via CDN
    const tailwindScript = document.createElement('script');
    tailwindScript.src = 'https://cdn.tailwindcss.com';
    document.head.appendChild(tailwindScript);

    return () => {
      document.head.removeChild(tailwindScript);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#40E0D0] origin-left z-50"
        style={{ scaleX }}
      />
      <Header />
      <main>
        <HeroBanner />
        <Apartments />
        <Services />
        <Gallery />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
