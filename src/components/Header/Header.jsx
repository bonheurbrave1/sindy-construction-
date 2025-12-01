// src/components/Header.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPhone, HiMail, HiMenu, HiX } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa6";
import logo from "../../assets/logo.png"
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ["Home","About",'Services','Projects', 'Contact'];
  return (
    <>
      {/* Top Contact Bar */}
      
      {/* Main Navigation */}
      <motion.header
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-lg' : 'bg-white text-black'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-gray-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0 text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <HiPhone className="text-accent-400" size={16} />
                <span>0788 210 904</span>
              </div>
              <div className="flex items-center space-x-2">
                <HiMail className="text-accent-400" size={16} />
                <span>info@sindyconstruction.rw</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-400">Available for work</span>
              <div className="flex items-center gap-3">
      <a
        href="https://www.facebook.com/people/Sindy-Construction-Pty-Ltd/61575082898419/"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-accent-500 hover:bg-accent-600 text-white p-2 rounded-full transition-colors"
      >
        <FaFacebookF className="w-4 h-4" />
      </a>

      <a
        href="https://www.tiktok.com/@gsindyconstruction"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-accent-500 hover:bg-accent-600 text-white p-2 rounded-full transition-colors"
      >
        <FaTiktok className="w-4 h-4" />
      </a>

      <a
        href="https://www.instagram.com/gsindygroupcompanylimited/"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-accent-500 hover:bg-accent-600 text-white p-2 rounded-full transition-colors"
      >
        <FaInstagram className="w-4 h-4" />
      </a>

      <a
        href="https://rw.linkedin.com/in/gsindy-group-company-limited-440b73352"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-accent-500 hover:bg-accent-600 text-white p-2 rounded-full transition-colors"
      >
        <FaLinkedinIn className="w-4 h-4" />
      </a>
    </div>    
            </div>
          </div>
        </div>
      </div>

        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link to={"/"}>
            <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              >
            <img src={logo} alt="no internet connection" width={80}/>
              <span className={`text-2xl font-bold ${scrolled ? 'text-gray-900' : 'text-white-500'}`}>
                Sindy Construction
              </span>
            </motion.div>
              </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={ 
                    item =="Home"? "/":
                    `/${item.toLowerCase().replace(' ', '-')}`
                }
                  className={`font-medium transition-colors ${
                    scrolled ? 'text-gray-700 hover:text-accent-500' : 'text-black hover:text-accent-400'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden ${scrolled ? 'bg-white text-black' : 'text-black'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden bg-white shadow-lg"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="container mx-auto px-4 py-4 space-y-3">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={
                      item =="Home"? "/":
                    `/${item.toLowerCase().replace(' ', '-')}`
                    }
                    className="block text-gray-700 hover:text-accent-500 font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Header;