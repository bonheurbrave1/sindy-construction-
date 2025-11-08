// src/components/Testimonials/Testimonials.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiStar } from 'react-icons/hi';
import { FaQuoteLeft } from 'react-icons/fa';
const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const testimonials = [
    {
      id: 1,
      name: 'Mr. Kagame',
      role: 'Resident Owner',
      company: 'Kigali Enterprises',
      image: '/images/testimonials/client1.jpg',
      rating: 5,
      text: 'Sindy Construction delivered our office building ahead of schedule and within budget. Their attention to detail and professional approach made the entire process smooth and stress-free.',
      project : "Residential House"
    },
    {
      id: 2,
      name: 'Mrs. Uwase',
      role: 'Homeowner',
      company: 'Residential Client',
      image: '/images/testimonials/client2.jpg',
      rating: 5,
      text: 'We are thrilled with our new home! The team at Sindy Construction understood our vision and brought it to life with exceptional craftsmanship. Their communication throughout the project was excellent.',
      project: 'Modern Villa'
    },
    {
      id: 3,
      name: 'Mr. Nshuti',
      role: 'Owner of House',
      image: '/images/testimonials/client3.jpg',
      rating: 5,
      text: 'The industrial facility built by Sindy Construction has exceeded our expectations. They handled complex requirements with expertise and delivered a facility that perfectly meets our operational needs.',
      project: 'Residential house'
    }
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
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-900 mb-4">
            What Our <span className=' text-orange-500'>Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about our work.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              className="bg-white rounded-2xl shadow-lg p-8 md:p-12 relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 left-6 text-primary-100">
                <FaQuoteLeft size={48} />
              </div>

              {/* Rating */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <HiStar key={i} className="text-yellow-400" size={24} />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-lg md:text-xl text-gray-700 text-center leading-relaxed mb-8 relative z-10">
                "{testimonials[activeTestimonial].text}"
              </p>

              {/* Client Info */}
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {testimonials[activeTestimonial].name.charAt(0)}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-dark-900">
                  {testimonials[activeTestimonial].name}
                </h4>
                <p className="text-gray-600 mb-1">
                  {testimonials[activeTestimonial].role}, {testimonials[activeTestimonial].company}
                </p>
                <p className="text-accent-500 font-semibold text-sm">
                  {testimonials[activeTestimonial].project}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeTestimonial
                    ? 'bg-primary-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;