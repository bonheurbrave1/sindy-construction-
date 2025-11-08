// src/components/Footer.jsx
import React from "react";
import { motion } from "framer-motion";
import { HiPhone, HiMail } from "react-icons/hi";
import { BiMap, BiMapPin } from "react-icons/bi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">Sindy Construction</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Where innovation drives structural perfection. Building Rwanda's
              future with quality and excellence.
            </p>
            <div className="flex space-x-4">
              {/* Social media links would go here */}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <HiPhone className="text-accent-400 flex-shrink-0" size={18} />
                <span className="text-gray-400">0788 210 904</span>
              </div>
              <div className="flex items-center space-x-3">
                <HiMail className="text-accent-400 flex-shrink-0" size={18} />
                <span className="text-gray-400">info@sindyconstruction.rw</span>
              </div>
              <div className="flex items-center space-x-3">
                <BiMapPin className="text-accent-400 flex-shrink-0" size={18} />
                <span className="text-gray-400">Kimironko, Kigali, Rwanda</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "About", "Services", "Projects", "Contact"].map(
                (item, index) => (
                  <li key={index}>
                    <a
                      href={
                        item == "Home"
                          ? "/"
                          : `/${item.toLowerCase().replace(" ", "-")}`
                      }
                      className="text-gray-400 hover:text-accent-400 transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {[
                "General Construction",
                "Concrete Work",
                "Civil Works",
                "Pre-Construction",
                "Renovations",
                "Project Management",
                "Structure analysis",
                "Designs ",
                "Cost estimation ",
              ].map((service, index) => (
                <li key={index}>
                  <span className="text-gray-400 hover:text-accent-400 transition-colors duration-300 cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Sindy Construction. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a
                href="#"
                className="hover:text-accent-400 transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-accent-400 transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
