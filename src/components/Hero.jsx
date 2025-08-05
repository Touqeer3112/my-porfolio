
// import React from 'react';
// import { motion } from 'framer-motion';
// import { FiGithub, FiLinkedin, FiTwitter, FiDownload } from 'react-icons/fi';
// import SectionWrapper from './SectionWrapper';
// import profileImage from '../assets/images/my pics5.jpg'; // Import your image

// const Hero = () => {
//   const socialLinks = [
//     { icon: <FiGithub />, url: 'https://github.com/Touqeer3112' },
//     { icon: <FiLinkedin />, url: 'https://www.linkedin.com/in/muhammad-touqeer-b63aa1321/' },
//     // { icon: <FiTwitter />, url: 'https://twitter.com/touqeer31' },
//   ];

//   return (
//     <SectionWrapper id="home">
//       <div className="flex flex-col md:flex-row items-center justify-between min-h-[90vh] pt-20">
//         {/* Left side */}
//         <div className="md:w-1/2 space-y-8">
//           <motion.h1
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//             className="text-4xl md:text-5xl lg:text-6xl font-bold"
//           >
//             Hi, I'm{' '}
//             <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Muhammad Touqeer
//             </span>
//           </motion.h1>

//           <motion.h2
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.4 }}
//             className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300"
//           >
//             Frontend Developer & UI Desginer
//           </motion.h2>

//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.6 }}
//             className="text-gray-500 dark:text-gray-400 max-w-lg"
//           >
//               I'm a passionate Frontend Developer and UI Designer who transforms ideas into responsive, elegant, and functional web experiences. 
//               With a strong focus on clean code and pixel-perfect design, I bring user-friendly interfaces to life using modern web technologies
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.8 }}
//             className="flex space-x-4"
//           >
//             <a
//               href="#contact"
//               className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
//             >
//               Hire Me
//             </a>
//             <a
//               href="/touqeer cv (5)"
//               download
//               className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg font-medium flex items-center space-x-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
//             >
//               <span>Download CV</span>
//               <FiDownload />
//             </a>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 1 }}
//             className="flex space-x-4 pt-4"
//           >
//             {socialLinks.map((link, index) => (
//               <a
//                 key={index}
//                 href={link.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
//               >
//                 {link.icon}
//               </a>
//             ))}
//           </motion.div>
//         </div>

//         {/* Right side with your image */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5, delay: 0.5 }}
//           className="md:w-1/2 flex justify-center mt-10 md:mt-0"
//         >
//           <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
//             <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-20"></div>
//             <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl">
//               <img 
//                 src={profileImage} 
//                 alt="Muhammad Touqeer"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </SectionWrapper>
//   );
// };

// export default Hero;
import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiDownload } from 'react-icons/fi';
import SectionWrapper from './SectionWrapper';
import profileImage from '../assets/images/my pics5.jpg';

const Hero = () => {
  const socialLinks = [
    { icon: <FiGithub />, url: 'https://github.com/Touqeer3112' },
    { icon: <FiLinkedin />, url: 'https://www.linkedin.com/in/muhammad-touqeer-b63aa1321/' },
    // { icon: <FiTwitter />, url: 'https://twitter.com/touqeer31' },
  ];

  return (
    <SectionWrapper id="home">
      <div className="flex flex-col md:flex-row items-center justify-between min-h-[90vh] pt-20">
        {/* Left side */}
        <div className="md:w-1/2 space-y-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold"
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Muhammad Touqeer
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300"
          >
            Frontend Developer & UI Designer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-gray-500 dark:text-gray-400 max-w-lg"
          >
            I'm a passionate Frontend Developer and UI Designer who transforms ideas into responsive, elegant, and functional web experiences. 
            With a strong focus on clean code and pixel-perfect design, I bring user-friendly interfaces to life using modern web technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex space-x-4"
          >
            <a
              href="#contact"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Hire Me
            </a>
            <a
              href="/Touqeer cv (5).pdf"
              download
              className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg font-medium flex items-center space-x-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span>Download CV</span>
              <FiDownload />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex space-x-4 pt-4"
          >
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {link.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right side with image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="md:w-1/2 flex justify-center mt-10 md:mt-0"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-20"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl">
              <img 
                src={profileImage} 
                alt="Muhammad Touqeer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Hero;
