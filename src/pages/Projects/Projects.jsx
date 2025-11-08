// src/pages/Projects/Projects.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useInView } from "react-intersection-observer";
import {
  HiCalendar,
  HiArrowRight,
  HiZoomIn,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi";
import { BiMapPin } from "react-icons/bi";
import img1 from "../../assets/proj1/img1.jpeg";
import img2 from "../../assets/proj1/img2.jpeg";
import img3 from "../../assets/proj1/img3.jpeg";
import img4 from "../../assets/proj1/img4.jpeg";
import img5 from "../../assets/proj1/img5.jpeg";
import img6 from "../../assets/proj1/img6.jpeg";
import img7 from "../../assets/proj1/img7.jpeg";

import proj2img1 from "../../assets/proj2/img1.jpeg";
import proj2img2 from "../../assets/proj2/img2.jpeg";
import proj2img3 from "../../assets/proj2/img3.jpeg";
import proj2img4 from "../../assets/proj2/img4.jpeg";

import proj3img1 from "../../assets/proj3/img1.jpeg";
import proj3img2 from "../../assets/proj3/img2.jpeg";
import proj3img3 from "../../assets/proj3/img3.jpeg";
import proj3img4 from "../../assets/proj3/img4.jpeg";
import proj3img5 from "../../assets/proj3/img5.jpeg";
import proj3img6 from "../../assets/proj3/img6.jpeg";
import proj3img7 from "../../assets/proj3/img7.jpeg";

import proj4img1 from "../../assets/proj4/img1.jpeg";
import proj4img2 from "../../assets/proj4/img2.jpeg";
import proj4img3 from "../../assets/proj4/img3.jpeg";
import proj4img4 from "../../assets/proj4/img4.jpeg";
import proj4img5 from "../../assets/proj4/img5.jpeg";
import proj4img6 from "../../assets/proj4/img6.jpeg";

import proj5img1 from "../../assets/proj5/img1.jpg";
import proj5img2 from "../../assets/proj5/img2.jpg";
import proj5img3 from "../../assets/proj5/img3.jpg";
import proj5img4 from "../../assets/proj5/img4.jpg";
import proj5img5 from "../../assets/proj5/img5.jpg";
import proj5img6 from "../../assets/proj5/img6.jpg";

import proj6img1 from "../../assets/proj6/img1.jpg";
import proj6img2 from "../../assets/proj6/img2.jpg";
import proj6img3 from "../../assets/proj6/img3.jpg";
import proj6img4 from "../../assets/proj6/img4.jpg";
import proj6img5 from "../../assets/proj6/img5.jpg";
import proj6img6 from "../../assets/proj6/img6.jpg";

import proj7img1 from "../../assets/proj7/img1.jpeg";
import proj7img2 from "../../assets/proj7/img2.jpeg";
import proj7img3 from "../../assets/proj7/img3.jpeg";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const filters = [
    { key: "all", label: "All Projects" },
    { key: "designs", label: "Project design" },
    { key: "analysis", label: "Structure Analysis" },
    { key: "residential", label: "Residential" },
    { key: "commercial", label: "Commercial" },
    { key: "industrial", label: "Industrial" },
    { key: "renovation", label: "Renovation" },
  ];

  const projects = [
    {
      id: 1,
      title: "Modern Residence",
      category: "residential",
      location: "Kigali , Gasabo",
      year: "2023",
      duration: "12 Months",
      description:
        "Luxury residential villas with modern amenities, sustainable design, and premium finishes.",
      features: [
        "Swimming Pool",
        "Smart Home System",
        "Solar Panels",
        "Landscaped Gardens",
      ],
      images: [img1, img2, img3, img4, img5, img6, img7],
    },
    {
      id: 2,
      title: "Corporate Office Tower - City Center",
      category: "commercial",
      location: "City Center, Kigali",
      year: "2023",
      duration: "18 Months",
      description:
        "12-story commercial office building with state-of-the-art facilities and sustainable features.",
      features: [
        "LEED Certified",
        "Underground Parking",
        "Rooftop Garden",
        "Advanced Security",
      ],
      images: [proj2img1, proj2img2, proj2img3, proj2img4],
    },
    {
      id: 3,
      title: "Shopping Mall",
      category: "commercial",
      location: " Kigali",
      year: "2022",
      duration: "24 Months",
      description:
        "Modern retail and entertainment complex serving the growing  community.",
      features: ["7+ Stores", "Food Court", "Cinema", "Parking for 10+ Cars"],
      images: [
        proj3img1,
        proj3img2,
        proj3img3,
        proj3img4,
        proj3img5,
        proj3img6,
        proj3img7,
      ],
    },
    {
      id: 4,
      title: "Modern Family Residences",
      category: "residential",
      location: "Kigali , Gasabo",
      year: "2025",
      duration: "8 Months",
      description:
        "Designed for the modern Rwandan family, these residences blend elegant architecture with practical living spaces, creating the perfect environment for creating lasting memories in the heart ",
      features: [
        "10,000 sqm",
        "Climate Control",
        "24/7 Security",
        "Loading Docks",
      ],
      images: [
        proj4img1,
        proj4img2,
        proj4img3,
        proj4img4,
        proj4img5,
        proj4img6,
      ],
    },
    {
      id: 5,
      title: "Smart Apartments",
      category: "residential",
      location: "Kigali , Kicukiro",
      year: "2021",
      duration: "16 Months",

      description:
        "For the tech-savvy urbanite, these apartments offer cutting-edge smart home features while providing a serene escape from city life, all within the vibrant community.",
      features: [
        "Smart home technology",
        " Fiber optic ready",
        " Rooftop terrace",
        " 24/7 security",
      ],
      images: [
        proj5img1,
        proj5img2,
        proj5img3,
        proj5img4,
        proj5img5,
        proj5img6,
      ],
    },
    {
      id: 6,
      title: "Contemporary Townhouses",
      category: "residential",
      location: "Lake Kivu",
      year: "2025",
      duration: "9 Months",
      description:
        "These thoughtfully designed townhouses cater to extended family living, combining traditional Rwandan family values with contemporary design and functionality in the growing area.",
      features: ["Multi-generational layouts", " Private parking", " Outdoor entertainment areas" , "Quality finishes"],
      images: [
        proj6img1,
        proj6img2,
        proj6img3,
        proj6img4,
        proj6img5,
        proj6img6,
      ],
    },
    {
      id: 7,
      title: " Nova Modern house",
      category: "residential",
      location: "Kigali , Gasabo",
      year: "2022",
      duration: "10 Months",
      description:
        "Designed for the modern Rwandan family, these residences blend elegant architecture with practical living spaces.",
      features: [
        "Heritage Preservation",
        "Modern Interiors",
        "Structural Reinforcement",
        "Energy Efficiency",
      ],
      images: [proj7img1, proj7img2, proj7img3],
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === selectedProject.images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === 0 ? selectedProject.images.length - 1 : prevIndex - 1
      );
    }
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  return (
    <>
      <Helmet>
        <title>Construction Projects Portfolio - Sindy Construction Rwanda | Residential & Commercial</title>
        <meta 
          name="description" 
          content="Browse Sindy Construction's impressive portfolio of completed projects in Rwanda. View residential villas, commercial buildings, shopping malls, and modern apartments in Kigali and beyond." 
        />
        <meta 
          name="keywords" 
          content="Sindy Construction projects, construction portfolio Rwanda, residential buildings Kigali, commercial construction Rwanda, building projects Gasabo, construction gallery Rwanda" 
        />
        <link rel="canonical" href="https://sindyconstruction.rw/projects" />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="Construction Projects Portfolio - Sindy Construction Rwanda" />
        <meta property="og:description" content="Explore our completed construction projects including modern residences, commercial buildings, and residential complexes across Kigali and Rwanda." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sindyconstruction.rw/projects" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sindy Construction Projects - Rwanda Building Portfolio" />
        <meta name="twitter:description" content="View our construction project gallery featuring residential and commercial buildings completed across Rwanda." />
        
        {/* Structured Data for Portfolio */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              "name": "Sindy Construction Projects Portfolio",
              "description": "Collection of completed construction projects by Sindy Construction in Rwanda",
              "url": "https://sindyconstruction.rw/projects",
              "numberOfItems": "${projects.length}",
              "itemListElement": [
                ${projects.map((project, index) => `
                {
                  "@type": "ListItem",
                  "position": ${index + 1},
                  "item": {
                    "@type": "CreativeWork",
                    "name": "${project.title}",
                    "description": "${project.description}",
                    "location": "${project.location}",
                    "dateCreated": "${project.year}",
                    "keywords": "${project.category} construction Rwanda"
                  }
                }`).join(',')}
              ]
            }
          `}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Our <span className="text-orange-500">Projects</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A showcase of our completed projects that demonstrate our
              commitment to quality, innovation, and excellence in construction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={ref} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Filter Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            {filters.map((filter) => (
              <motion.button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeFilter === filter.key
                    ? "bg-orange-500 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  layout
                  whileHover={{ y: -10 }}
                  onClick={() => openProjectModal(project)}
                >
                  {/* Project Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.images[0]}
                      alt={`${project.title} - Sindy Construction Project in ${project.location}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.target.style.background =
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
                        e.target.style.display = "flex";
                        e.target.style.alignItems = "center";
                        e.target.style.justifyContent = "center";
                        e.target.innerHTML =
                          '<span class="text-white font-semibold">Project Image</span>';
                      }}
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-70 transition-opacity duration-300 flex items-center justify-center">
                      <motion.div
                        className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ scale: 0.8 }}
                        whileHover={{ scale: 1 }}
                      >
                        <HiZoomIn size={48} className="mx-auto mb-4" />
                        <span className="font-semibold text-lg">
                          View Details
                        </span>
                      </motion.div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-semibold capitalize">
                        {project.category}
                      </span>
                    </div>

                    {/* Image Counter */}
                    <div className="absolute top-4 right-4">
                      <span className="bg-black/70 text-white px-2 py-1 rounded-full text-sm">
                        {project.images.length} images
                      </span>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <BiMapPin size={16} />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <HiCalendar size={16} />
                        <span>{project.year}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="text-sm text-gray-600">
                        <span className="font-semibold">
                          {project.duration}
                        </span>
                      </div>
                      <div className="text-orange-500 font-semibold">
                        
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div> 
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-white rounded-2xl max-w-6xl w-full max-h-[95vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Content */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-3xl font-bold text-gray-900">
                    {selectedProject.title}
                  </h2>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Project Image Gallery */}
                <div className="relative bg-gray-100 rounded-xl h-96 mb-6 overflow-hidden">
                  {/* Main Image */}
                  <img
                    src={selectedProject.images[currentImageIndex]}
                    alt={`${selectedProject.title} construction project by Sindy Construction - Image ${
                      currentImageIndex + 1
                    }`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.background =
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
                      e.target.style.display = "flex";
                      e.target.style.alignItems = "center";
                      e.target.style.justifyContent = "center";
                      e.target.innerHTML = `<span class="text-white font-semibold">Project Image ${
                        currentImageIndex + 1
                      }</span>`;
                    }}
                  />

                  {/* Navigation Arrows */}
                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
                      >
                        <HiChevronLeft size={24} />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
                      >
                        <HiChevronRight size={24} />
                      </button>
                    </>
                  )}

                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {selectedProject.images.length}
                  </div>
                </div>

                {/* Image Thumbnails */}
                {selectedProject.images.length > 1 && (
                  <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                    {selectedProject.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => goToImage(index)}
                        className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden transition-all duration-300 ${
                          currentImageIndex === index
                            ? "ring-2 ring-orange-500 ring-offset-2"
                            : "opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${selectedProject.title} thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.background =
                              "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
                            e.target.style.display = "flex";
                            e.target.style.alignItems = "center";
                            e.target.style.justifyContent = "center";
                            e.target.innerHTML = `<span class="text-white text-xs">${
                              index + 1
                            }</span>`;
                          }}
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Project Details */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      Project Details
                    </h3>
                    <div className="space-y-3 text-gray-600">
                      <div className="flex justify-between">
                        <span>Location:</span>
                        <span className="font-semibold">
                          {selectedProject.location}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Year:</span>
                        <span className="font-semibold">
                          {selectedProject.year}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span className="font-semibold">
                          {selectedProject.duration}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-orange-500">
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mt-6 mb-4">
                      Features
                    </h3>
                    <div className="space-y-2">
                      {selectedProject.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-3"
                        >
                          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          <span className="text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      Description
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {selectedProject.description}
                    </p>
                    <Link to={"/contact"}>
                      <motion.button
                        className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-300"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Request Similar Project
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;