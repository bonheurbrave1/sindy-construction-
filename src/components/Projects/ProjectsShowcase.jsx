// src/components/Projects/ProjectsShowcase.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { HiCalendar, HiArrowRight } from 'react-icons/hi';
import { BiMapPin } from 'react-icons/bi';
import sample1 from "../../assets/sample1.jpeg"
import sample2 from "../../assets/sample2.jpg"
import sample3 from "../../assets/sample3.jpeg"
import sample4 from "../../assets/sample4.jpg"

const ProjectsShowcase = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'residential', label: 'Residential' },
    { key: 'commercial', label: 'Commercial' },
    { key: 'industrial', label: 'Industrial' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Modern Villa Complex',
      category: 'residential',
      location: 'Kigali',
      year: '2025',
      image:sample1
      
    },
    {
      id: 2,
      title: 'Modern Mansion Family home',
      category: 'residential',
      location: 'Kigali , Rwanda',
      year: '2023',
      image: sample2
    },
    {
      id: 3,
      title: 'Shopping Mall Development',
      category: 'commercial',
      location: ' Kigali',
      year: '2024',
      image: sample3

    },
    {
      id: 4,
      title: 'Living house',
      category: 'residential',
      location: 'Kigali , Gasabo',
      year: '2024',
      image: sample4
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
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
            Our Portfolio
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-inding-900 mb-4">
            Featured <span className=' text-orange-500'>Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our latest construction projects that showcase our commitment to quality, innovation, and excellence.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter.key
                   ? 'bg-blue-500  text-white shadow-lg'
                    : 'bg-orange-100 text-gray-700 hover:bg-black hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          layout
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
<Link to={"/projects"}>
              <motion.div
                key={project.id}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                layout
                whileHover={{ y: -10 }}
              >
                {/* Project Image */}
                <div className="relative h-80 overflow-hidden">
                  <div className="w-full h-full  from-primary-500 to-accent-500" />
                  <div className="absolute inset-0  transition-opacity duration-300 flex items-center justify-center">
                    <motion.div
                      className="text-white text-center  transition-opacity duration-300"
                      initial={{ scale: 0.8 }}
                      whileHover={{ scale: 1 }}
                    >
                      <img src={project.image} alt="no internet connection" />
                      <HiArrowRight size={48} className="mx-auto mb-4" />
                      <span className="font-semibold text-lg">View Project</span>
                    </motion.div>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-dark-900 px-3 py-1 rounded-full text-sm font-semibold capitalize">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <BiMapPin size={16} />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <HiCalendar size={16} />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
</Link>

            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link to="/projects">
            <motion.button
              className="bg-primary-600 bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors duration-300 shadow-lg hover:shadow-xl flex items-center gap-3 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Projects
              <HiArrowRight size={20} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;