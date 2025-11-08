// src/components/Services/ServicesPreview.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { HiHome, HiBuildingOffice2, HiWrenchScrewdriver, HiClipboardDocumentCheck } from 'react-icons/hi2';

const ServiceCard = ({ icon: Icon, title, description, index, delay }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: delay }}
      whileHover={{ 
        y: -15,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
    >
      <div className="relative mb-6">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Icon className="text-white" size={32} />
        </div>
        <div className="absolute -inset-4 bg-primary-100 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
      </div>
      
      <h3 className="text-2xl font-bold text-dark-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
        {title}
      </h3>
      
      <p className="text-gray-600 leading-relaxed mb-6">
        {description}
      </p>
      
      <Link 
        to="/services" 
        className="inline-flex items-center text-primary-600 font-semibold group/link"
      >
        Learn More
        <motion.span
          className="ml-2 group-hover/link:translate-x-1 transition-transform duration-200"
          whileHover={{ x: 5 }}
        >
          →
        </motion.span>
      </Link>
    </motion.div>
  );
};

const ServicesPreview = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: HiHome,
      title: 'Residential Construction',
      description: 'Custom home building, renovations, and residential developments with attention to detail and quality craftsmanship.',
    },
    {
      icon: HiBuildingOffice2,
      title: 'Commercial Projects',
      description: 'Office buildings, retail spaces, and commercial complexes designed for functionality and business success.',
    },
    {
      icon: HiWrenchScrewdriver,
      title: 'Renovation & Remodeling',
      description: 'Transform existing spaces with our expert renovation services, breathing new life into your property.',
    },
    {
      icon: HiClipboardDocumentCheck,
      title: 'Construction Management',
      description: 'Comprehensive project management ensuring your construction project stays on time and within budget.',
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="text-accent-500 font-semibold text-lg mb-2 block"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our <span className='text-orange-500'>Services</span>
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-900 mb-4">
            Building Excellence in <span className=' text-orange-500'> Every Project</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive construction solutions tailored to meet your specific needs and exceed expectations with quality and precision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              {...service}
              index={index}
              delay={index * 0.1}
            />
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link to="/services">
            <motion.button
              className="bg-primary-600 bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Services
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;