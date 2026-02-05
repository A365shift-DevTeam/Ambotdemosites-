import React, { useEffect, useState } from 'react';
import './Navbar.css';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <div className="logo">AURUM FLORA</div>
      <div className="nav-links">
        <a href="#essence">Essence</a>
        <a href="#notes">Notes</a>
        <a href="#craft">Craft</a>
      </div>
      <button className="cta-button">Shop Now</button>
    </motion.nav>
  );
};

export default Navbar;
