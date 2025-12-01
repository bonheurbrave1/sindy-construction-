// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiCheckCircle, HiUsers, HiHeart } from 'react-icons/hi';
import { FaAward, FaHandshake, FaLightbulb } from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';
import md from "../../assets/md.jpeg"
import construction from "../../assets/construction.jpeg"

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { number: '100+', label: 'Projects Completed', icon: FaAward },
    { number: `${new Date().getFullYear() - 2015}+`, label: 'Years of Experience', icon: HiCheckCircle },
    { number: '30+', label: 'Happy Customers', icon: HiHeart },
    { number: '12+', label: 'Team Members', icon: HiUsers },
  ];

  const values = [
    {
      icon: FaHandshake,
      title: 'Integrity',
      description: 'We believe in transparent communication and honest business practices.'
    },
    {
      icon: FaAward,
      title: 'Quality',
      description: 'Excellence is our standard in every project we undertake.'
    },
    {
      icon: FaLightbulb,
      title: 'Innovation',
      description: 'We embrace new technologies and innovative construction methods.'
    },
  ];

  const team = [
    {
      name: 'Sindy Mutesi',
      role: 'Founder & CEO',
      image: '/images/team/sindy.jpg',
      description: 'With over 10 years in construction industry.'
    },
    {
      name: 'James Nkusi',
      role: 'Project Manager',
      image: '/images/team/james.jpg',
      description: 'Certified PMP with 8 years experience.'
    },
    {
      name: 'Marie Uwase',
      role: 'Architect',
      image: '/images/team/marie.jpg',
      description: 'Master of Architecture from University of Rwanda.'
    },
    {
      name: 'Eric Mugisha',
      role: 'Site Engineer',
      image: '/images/team/eric.jpg',
      description: 'Civil Engineering graduate with 6 years experience.'
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Sindy Construction - Building Rwanda's Future Since 2018</title>
        <meta 
          name="description" 
          content="Learn about Sindy Construction's journey in Rwanda since 2018. Quality construction services, experienced team, and commitment to excellence in Kigali and beyond." 
        />
        <meta 
          name="keywords" 
          content="Sindy Construction Rwanda, construction company Kigali, about us, building contractors Rwanda, construction services Rwanda" 
        />
        <link rel="canonical" href="https://sindyconstruction.rw/about" />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="About Sindy Construction - Building Rwanda's Future Since 2018" />
        <meta property="og:description" content="Leading construction company in Rwanda specializing in residential, commercial, and industrial projects with quality craftsmanship." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sindyconstruction.rw/about" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Sindy Construction - Rwanda's Trusted Builders" />
        <meta name="twitter:description" content="Discover Sindy Construction's story, values, and commitment to excellence in Rwanda's construction industry since 2018." />
      </Helmet>

      <div className="min-h-screen bg-white py-20">
        {/* Header Spacer */}
        <div className="h-20"></div>

        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
          <div className="container mx-auto px-4">
            <motion.div
              className="text-center max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                About Our <span className="text-orange-500">Journey</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Building Rwanda's future with quality, innovation, and unwavering commitment to excellence since 2018.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section ref={ref} className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content - Story */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    Our <span className='text-orange-500'> Story </span>
                  </h2>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Founded in 2018, Sindy Construction began as a small renovation company in Kimironko, Kigali. 
                    Through dedication to quality and customer satisfaction, we've grown into one of Rwanda's 
                    most trusted construction firms.
                  </p>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    Today, we specialize in residential, commercial, and industrial construction, 
                    bringing innovative solutions and international standards to every project while 
                    maintaining our Rwandan roots and values.
                  </p>
                  
                  {/* Key Features */}
                  <div className="space-y-4">
                    {[
                      'Quality craftsmanship in every project',
                      'Timely delivery and budget adherence',
                      'Sustainable construction practices',
                      'Client-centered approach'
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                      >
                        <HiCheckCircle className="text-accent-500 flex-shrink-0" size={24} />
                        <span className="text-gray-700">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Right Content - Image with Stats */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, x: 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  {/* Main Image */}
                  <div className="bg-gradient-to-br from-gray-400 to-gray-600 rounded-xl p-1 shadow-2xl">
                    <div className="w-full h-80 bg-gray-300 rounded-lg flex items-center justify-center">
                      <img src={construction} alt="Sindy Construction project site in Kigali, Rwanda" className='w-full h-full object-cover'/>
                    </div>
                  </div>
                  
                  {/* Experience Badge */}
                  <motion.div
                    className="absolute -bottom-4 -right-4 bg-accent-500 text-white p-6 rounded-xl shadow-2xl"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                    transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold">{new Date().getFullYear() - 2018}+</div>
                      <div className="text-sm">Years Experience</div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      {stat.icon && <stat.icon className="text-white" size={28} />}
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Our <span className='text-orange-500'> Values </span>
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  The principles that guide our work and define our company culture.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-8">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-8 rounded-xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300 group cursor-pointer"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                  >
                    <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <value.icon className="text-white" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Managing Director Message Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div
                className="bg-white rounded-2xl shadow-2xl overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="grid lg:grid-cols-3 gap-8 p-8 lg:p-12">
                  {/* Profile Image Section */}
                  <motion.div
                    className="flex flex-col items-center lg:items-start"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="relative mb-6">
                      {/* Profile Picture */}
                      <div className="w-64 h-64 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full overflow-hidden shadow-2xl border-4 border-white">
                        <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                          <img src={md} alt="Sindikubwabo Jean Damour - Founder & Managing Director of Sindy Construction Rwanda" className="w-full h-full object-cover" />
                        </div>
                      </div>
                    </div>

                    {/* Director Information */}
                    <div className="text-center lg:text-left">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Sindikubwabo Jean Damour</h3>
                      <p className="text-accent-500 font-semibold mb-3">Founder & Managing Director</p>
                      
                      {/* Contact Info */}
                      <div className="space-y-2 text-sm text-gray-600 mb-6">
                        <div className="flex items-center justify-center lg:justify-start space-x-2">
                          <span>📱</span>
                          <span>+250 788 210 904</span>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start space-x-2">
                          <span>🏢</span>
                          <span>Kimironko, Kigali</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Message Content */}
                  <motion.div
                    className="lg:col-span-2"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <div className="mb-6">
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        A Message From Our <span className="text-accent-500">Managing Director</span>
                      </h2>
                      <div className="w-20 h-1 bg-accent-500 rounded-full mb-6"></div>
                    </div>

                    <div className="space-y-6 text-gray-700 leading-relaxed">
                      <p className="text-lg">
                        "Welcome to <span className="font-semibold text-gray-900">Sindy Construction</span>. What started as a small renovation company in 2018 has grown into one of Rwanda's most trusted construction firms, and I'm incredibly proud of the journey we've undertaken."
                      </p>

                      <p>
                        "Our philosophy is simple: <span className="font-semibold text-gray-900">quality craftsmanship, transparent communication, and unwavering commitment to our clients' visions</span>. Every project we undertake is more than just bricks and mortar – it's about building dreams, creating spaces that inspire, and contributing to Rwanda's remarkable development story."
                      </p>

                      <p>
                        "Over the past {new Date().getFullYear() - 2018} years, we've completed <span className="font-semibold text-gray-900">20+ projects</span> and served <span className="font-semibold text-gray-900">27+ happy customers</span>. But what truly matters to me is the trust our clients place in us and the lasting relationships we build along the way."
                      </p>

                      <p>
                        "Whether you're planning a residential home, commercial space, or industrial facility, our team of dedicated professionals is here to guide you through every step of the process. We combine <span className="font-semibold text-gray-900">international standards with local expertise</span>, ensuring your project exceeds expectations while staying true to Rwandan values and context."
                      </p>

                      <p className="text-lg font-semibold text-gray-900">
                        "I invite you to partner with us. Let's build something extraordinary together."
                      </p>
                    </div>

                    {/* Signature */}
                    <div className="mt-8 pt-6 border-t border-gray-200">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-bold text-gray-900">Sindikubwabo Jean Damour</p>
                          <p className="text-sm text-gray-600">Founder & Managing Director</p>
                          <p className="text-sm text-gray-600">Sindy Construction Ltd.</p>
                        </div>
                        <div className="mt-4 sm:mt-0">
                          <motion.a
                            href="/contact"
                            className="inline-flex items-center px-6 py-3 bg-accent-500 text-white rounded-lg font-semibold hover:bg-accent-600 transition-colors duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Schedule Meeting
                            <span className="ml-2">→</span>
                          </motion.a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="container mx-auto px-4">
            <motion.div
              className="text-center max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Work With Us?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's discuss your construction project and bring your vision to life with our expertise and commitment to excellence.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/contact"
                  className="bg-accent-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-600 transition-colors duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get In Touch
                </motion.a>
                
                <motion.a
                  href="tel:+250788210904"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-colors duration-300 flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Call Now
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;