// import React from 'react'; 
// import { motion } from 'framer-motion';
// import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <motion.footer
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.5 }}
//       className="bg-gray-100 dark:bg-gray-900 py-12"
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col items-center justify-center text-center">
//           <motion.a
//             href="#home"
//             whileHover={{ scale: 1.05 }}
//             className="flex items-center space-x-2 mb-6"
//           >
//             <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Muhammad Touqeer
//             </span>
//           </motion.a>

//           <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
//             A passionate frontend developer dedicated to building exceptional
//             digital experiences with modern web technologies.
//           </p>

//           <div className="flex space-x-6 mb-8">
//             <motion.a
//               href="https://github.com/Touqeer3112"
//               target="_blank"
//               rel="noopener noreferrer"
//               whileHover={{ y: -3 }}
//               className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
//             >
//               <FiGithub className="w-6 h-6" />
//             </motion.a>
//             <motion.a
//               href="https://www.linkedin.com/in/muhammad-touqeer-b63aa1321/"
//               target="_blank"
//               rel="noopener noreferrer"
//               whileHover={{ y: -3 }}
//               className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
//             >
//               <FiLinkedin className="w-6 h-6" />
//             </motion.a>
//             <motion.a
//               href="https://twitter.com/touqeer31"
//               target="_blank"
//               rel="noopener noreferrer"
//               whileHover={{ y: -3 }}
//               className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
//             >
//               <FiTwitter className="w-6 h-6" />
//             </motion.a>
//             <motion.a
//               href="mailto:31tm.ouqeer@gmail.com"
//               whileHover={{ y: -3 }}
//               className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
//             >
//               <FiMail className="w-6 h-6" />
//             </motion.a>
//           </div>

//           <div className="border-t border-gray-200 dark:border-gray-800 w-full max-w-xs mx-auto mb-6"></div>

//           <p className="text-gray-500 dark:text-gray-500 text-sm">
//             © {currentYear} Muhammad Touqeer. All rights reserved.
//           </p>
//         </div>
//       </div>
//     </motion.footer>
//   );
// };

// export default Footer;
import React from 'react'; 
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-100 dark:bg-gray-900 py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 mb-6"
          >
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Muhammad Touqeer
            </span>
          </motion.a>

          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            A passionate frontend developer dedicated to building exceptional
            digital experiences with modern web technologies.
          </p>

          <div className="flex space-x-6 mb-8">
            <motion.a
              href="https://github.com/Touqeer3112"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <FiGithub className="w-6 h-6" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/muhammad-touqeer-b63aa1321/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <FiLinkedin className="w-6 h-6" />
            </motion.a>
            <motion.a
              href="mailto:31tm.ouqeer@gmail.com"
              whileHover={{ y: -3 }}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <FiMail className="w-6 h-6" />
            </motion.a>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800 w-full max-w-xs mx-auto mb-6"></div>

          <p className="text-gray-500 dark:text-gray-500 text-sm">
            © {currentYear} Muhammad Touqeer. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
