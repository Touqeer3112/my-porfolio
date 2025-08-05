import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

import { FiCode, FiLayout, FiSmartphone, FiDatabase, FiSearch, FiSettings } from 'react-icons/fi';

const services = [
  {
    icon: <FiCode className="w-8 h-8" />,
    title: 'Web Development',
    description: 'Building responsive and interactive websites using modern technologies like React, and Tailwind CSS.'
  },
  {
    icon: <FiLayout className="w-8 h-8" />,
    title: 'UI Design',
    description: 'Creating intuitive user interfaces with a focus on user experience and accessibility.'
  },
  {
    icon: <FiSmartphone className="w-8 h-8" />,
    title: 'Mobile Responsive',
    description: 'Ensuring your website looks and works perfectly on all devices and screen sizes.'
  },
  {
    icon: <FiDatabase className="w-8 h-8" />,
    title: 'Landing Page',
    description: 'Designing high-conversion landing pages that drive results and engage visitors.'
  },
  // {
  //   icon: <FiSearch className="w-8 h-8" />,
  //   title: 'SEO Optimization',
  //   description: 'Improving your website visibility and ranking on search engines.'
  // },
  // {
  //   icon: <FiSettings className="w-8 h-8" />,
  //   title: 'Maintenance',
  //   description: 'Ongoing support and updates to keep your website running smoothly.'
  // },
];

const Services = () => {
  // Gradient colors for each service card
  const gradients = [
    'from-blue-500 to-purple-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600',
    'from-rose-500 to-pink-600',
    'from-indigo-500 to-violet-600',
    'from-cyan-500 to-blue-600',
  ];

  return (
    <SectionWrapper id="services">
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          My <span className="text-blue-600 dark:text-blue-400">Services</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"
        ></motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ 
              y: -15,
              scale: 1.03,
            }}
            className="group relative bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
          >
            {/* Gradient background on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
            
            {/* Floating elements animation */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    x: Math.random() * 100 - 50, 
                    y: Math.random() * 100 - 50,
                    scale: Math.random() * 0.5 + 0.5
                  }}
                  animate={{
                    x: Math.random() * 200 - 100,
                    y: Math.random() * 200 - 100,
                    scale: Math.random() * 0.3 + 0.2
                  }}
                  transition={{
                    duration: Math.random() * 8 + 4,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  className="absolute w-8 h-8 rounded-full bg-white/10"
                ></motion.div>
              ))}
            </div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-white/20 transition-colors">
                <motion.div 
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.2,
                    transition: { duration: 0.5 }
                  }}
                  className="text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors"
                >
                  {service.icon}
                </motion.div>
              </div>
              
              <motion.h3 
                className="text-xl font-bold mb-3 text-center text-gray-800 dark:text-white group-hover:text-white transition-colors"
                whileHover={{ 
                  x: [0, -5, 0, 5, 0],
                  transition: { duration: 0.5 }
                }}
              >
                {service.title}
              </motion.h3>
              
              <motion.p 
                className="text-gray-600 dark:text-gray-300 text-center group-hover:text-gray-100 transition-colors"
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
              >
                {service.description}
              </motion.p>
              
              {/* Learn more button that appears on hover */}
              <motion.div 
                className="mt-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500"
                whileHover={{ scale: 1.05 }}
              >
                {/* <button className="w-full py-2 bg-white/20 text-white rounded-lg backdrop-blur-sm border border-white/20 hover:bg-white/30 transition-colors">
                  Learn More
                </button> */}
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Services;