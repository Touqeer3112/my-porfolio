
// import React from 'react';
// import { motion } from 'framer-motion';

// const SectionWrapper = ({ children, id }) => {
//   return (
//     <motion.section
//       id={id}
//       initial={{ opacity: 0, y: 50 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: '-100px' }}
//       transition={{ duration: 0.5 }}
//       className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
//     >
//       {children}
//     </motion.section>
//   );
// };

// export default SectionWrapper;
// src/components/SectionWrapper.jsx
import React from 'react';
import { motion } from 'framer-motion';

const SectionWrapper = ({ children, id }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {children}
    </motion.section>
  );
};

export default SectionWrapper;