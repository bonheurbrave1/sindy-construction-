// src/pages/Home/Home.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Hero from '../../components/Hero/Hero';
import Stats from '../../components/Stats/Stats';
import ServicesPreview from '../../components/Services/ServicesPreview';
import ProjectsShowcase from '../../components/Projects/ProjectsShowcase';
import Testimonials from '../../components/Testimonials/Testimonials';
import CTASection from '../../components/CTASection/CTASection';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Sindy Construction - Premium Construction Services in Kigali, Rwanda</title>
        <meta 
          name="description" 
          content="Sindy Construction offers premium construction services in Kimironko, Kigali. Residential, commercial, and industrial projects with quality craftsmanship." 
        />
        <meta 
          name="keywords" 
          content="construction, Kigali, Rwanda, building, renovation, commercial construction, residential construction, sindy construction" 
        />
        <link rel="canonical" href="https://sindyconstruction.rw" />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
        <Stats />
        <ServicesPreview />
        <ProjectsShowcase />
        <Testimonials />
      </motion.div>
    </>
  );
};

export default Home;