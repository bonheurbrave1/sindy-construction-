// src/pages/Contact.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { HiPhone, HiMail, HiPaperAirplane } from "react-icons/hi";
import { BiMapPin } from "react-icons/bi";
import { Helmet } from "react-helmet-async";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const contactInfo = [
    {
      icon: HiPhone,
      title: "Phone Number",
      details: "+250 788 210 904",
      description: "Mon to Fri 8am to 5pm",
    },
    {
      icon: HiMail,
      title: "Email Address",
      details: "info@sindyconstruction.rw",
      description: "Send us your query anytime",
    },
    {
      icon: BiMapPin,
      title: "Our Location",
      details: "Kimironko, Kigali, Rwanda",
      description: "Visit our main office",
    },
  ];

  const services = [
    "General Construction",
    "Concrete Work Design",
    "Civil Works",
    "Pre-Construction",
    "Renovations & Remodeling",
    "Project Management",
    "Structure analysis",
    "Designs",
    "Cost estimation",
  ];

  const quickLinks = ["Service Project", "Blog", "About Us", "Contact Us"];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert(
        "Thank you for your message! We will get back to you within 24 hours."
      );
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    }, 2000);
  };

  return (
    <>
      <Helmet>
        <title>Contact Sindy Construction - Get Free Quote & Consultation | Rwanda</title>
        <meta 
          name="description" 
          content="Contact Sindy Construction in Kigali, Rwanda for construction services, project quotes, and consultations. Call +250 788 210 904 or visit our Kimironko office." 
        />
        <meta 
          name="keywords" 
          content="contact Sindy Construction, construction company Rwanda, building contractors Kigali, construction services Rwanda, get quote construction, project consultation Rwanda" 
        />
        <link rel="canonical" href="https://sindyconstruction.rw/contact" />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="Contact Sindy Construction - Professional Construction Services in Rwanda" />
        <meta property="og:description" content="Get in touch with Sindy Construction for quality building services in Kigali. Free consultations and project quotes available." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sindyconstruction.rw/contact" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Sindy Construction - Rwanda's Trusted Builders" />
        <meta name="twitter:description" content="Reach out to Sindy Construction for your construction projects in Kigali. Professional services and expert consultation available." />
        
        {/* Structured Data for Local Business */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Sindy Construction",
              "description": "Professional construction company in Kigali, Rwanda",
              "url": "https://sindyconstruction.rw",
              "telephone": "+250-788-210-904",
              "email": "info@sindyconstruction.rw",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Kimironko",
                "addressLocality": "Kigali",
                "addressCountry": "RW"
              },
              "openingHours": "Mo-Fr 08:00-17:00",
              "areaServed": "Rwanda",
              "serviceType": "Construction services"
            }
          `}
        </script>
      </Helmet>

      <div className="min-h-screen py-20 bg-gray-50">
        {/* Header Spacer */}
        <div className="h-20"></div>

        {/* Main Contact Section */}
        <section ref={ref} className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Left Column - Contact Information */}
                <motion.div
                  className="text-gray-900"
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8 }}
                >
                  <h1 className="text-4xl md:text-5xl font-bold mb-8">
                    Contact <span className="text-orange-500"> Us </span>
                  </h1>

                  {/* Contact Details */}
                  <div className="space-y-8 mb-8">
                    {contactInfo.map((info, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={
                          inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                        }
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                      >
                        <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <info.icon className="text-white" size={20} />
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">
                            {info.title}
                          </div>
                          <div className="text-lg font-semibold text-gray-900 mb-1">
                            {info.details}
                          </div>
                          <div className="text-sm text-gray-500">
                            {info.description}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Right Column - Contact Form */}
                <motion.div
                  className="bg-gray-100 rounded-xl p-8"
                  initial={{ opacity: 0, x: 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Get In Touch
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Ready to start your project? Send us a message and we'll get
                    back to you within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Fields */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-accent-500 focus:ring-2 focus:ring-accent-200 transition-colors duration-300"
                          placeholder="firstname .. "
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-accent-500 focus:ring-2 focus:ring-accent-200 transition-colors duration-300"
                          placeholder="lastname .."
                        />
                      </div>
                    </div>

                    {/* Contact Fields */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-accent-500 focus:ring-2 focus:ring-accent-200 transition-colors duration-300"
                          placeholder="email address "
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-accent-500 focus:ring-2 focus:ring-accent-200 transition-colors duration-300"
                          placeholder="+250 XXX XXX XXX"
                        />
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Service Interested In
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-accent-500 focus:ring-2 focus:ring-accent-200 transition-colors duration-300"
                      >
                        <option value="">Select a service</option>
                        {services.map((service, index) => (
                          <option key={index} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Details *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-accent-500 focus:ring-2 focus:ring-accent-200 transition-colors duration-300 resize-none"
                        placeholder="Tell us about your project requirements, timeline, and any specific details..."
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-orange-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-accent-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2  border-white border-t-transparent rounded-full animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <HiPaperAirplane size={20} />
                        </>
                      )}
                    </motion.button>

                    <p className="text-center text-gray-500 text-sm">
                      We'll get back to you within 24 hours
                    </p>
                  </form>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional CTA Section */}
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
                Ready to Start Your Construction Project?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's discuss your vision and bring it to life with our expertise
                in construction and project management.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="tel:+250788210904"
                  className="bg-accent-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-600 transition-colors duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <HiPhone size={20} />
                  Call Now: +250 788 210 904
                </motion.a>

                <motion.a
                  href="mailto:info@sindyconstruction.rw"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-colors duration-300 flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <HiMail size={20} />
                  Email Us
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Visit Our Office
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Located in the heart of Kimironko, Kigali. Come visit us to
                discuss your project in person.
              </p>
            </motion.div>

            {/* Map Container */}
            <motion.div
              className="bg-gray-100 rounded-xl shadow-lg overflow-hidden max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="h-80 bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center relative">
                {/* Map Placeholder */}
                <div className="text-center text-white">
                  <BiMapPin size={48} className="mx-auto mb-4" />
                  <p className="text-xl font-semibold">Kimironko, Kigali</p>
                  <p className="text-white/80 mt-2">Rwanda</p>
                </div>

                {/* Location Marker */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-6 h-6 bg-accent-500 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="w-6 h-6 bg-accent-500 rounded-full border-4 border-white shadow-lg animate-ping absolute top-0 left-0"></div>
                </div>
              </div>

              {/* Address Info */}
              <div className="p-6 bg-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Sindy Construction Office
                    </h3>
                    <p className="text-gray-600">Kimironko, Kigali, Rwanda</p>
                  </div>
                  <motion.a
                    href="https://maps.google.com/?q=Kimironko,Kigali,Rwanda"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent-500 text-orange-500 px-6 py-2 rounded-lg hover:bg-accent-600 transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Get Directions
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;