

// // import React from 'react';
// // import { motion } from 'framer-motion';
// // import SectionWrapper from './SectionWrapper';
// // import { FiGithub, FiExternalLink } from 'react-icons/fi';

// // // Correct image imports
// // import project1 from '../assets/images/project1.png';
// // import project2 from '../assets/images/project2.png';
// // import project3 from '../assets/images/project3.jpg';
// // import project5 from '../assets/images/project5.png';

// // const projects = [
// //   {
// //     title: 'Movie App',
// //     description: 'A React-based Netflix-style movie app with dynamic movie browsing, trending sections, and search functionality using a public movie API.',
// //     tags: ['React', 'Movie API', 'Axios', 'React Router', 'CSS'],
// //     github: 'https://github.com/Touqeer3112/Mini-Net-flex-',
// //     live: '#',
// //     image: project1,
// //   },
// //   {
// //     title: 'Weather App',
// //     description: 'A React-based weather application that displays real-time weather conditions with dynamic UI and location-based search.',
// //     tags: ['React', 'Axios', 'OpenWeather API', 'React Router', 'CSS'],
// //     github: 'https://github.com/Touqeer3112/new-weather-app',
// //     live: 'new-weather-app-kappa.vercel.app',
// //     image: project2,
// //   },
// //   {
// //     title: 'GYM UI',
// //     description: 'A stylish gym landing page showcasing fitness features with a clean and modern responsive design.',
// //     tags: ['HTML', 'CSS', 'JavaScript'],
// //     github: 'https://github.com/Touqeer3112/gymUI',
// //     live: 'https://touqeer3112.github.io/gymUI/',
// //     image: project3,
// //   },
// //   {
// //     title: 'Business Nexus',
// //     description: 'A modern and responsive business website built with React and Tailwind CSS, featuring clean design and smooth user interactions.',
// //     tags: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion'],
// //     github: 'https://github.com/Touqeer3112/Business-Nexus',
// //     live: 'business-nexus-vmsd.vercel.app',
// //     image: project5,
// //   },
// // ];
// const projects = [
//   {
//     title: 'Movie App',
//     description: 'A React-based Netflix-style movie app with dynamic movie browsing, trending sections, and search functionality using a public movie API.',
//     tags: ['React', 'Movie API', 'Axios', 'React Router', 'CSS'],
//     github: 'https://github.com/Touqeer3112/Mini-Net-flex-',
//     live: '#', // ✅ updated live link
//     image: project1,
//   },
//   {
//     title: 'Weather App',
//     description: 'A React-based weather application that displays real-time weather conditions with dynamic UI and location-based search.',
//     tags: ['React', 'Axios', 'OpenWeather API', 'React Router', 'CSS'],
//     github: 'https://github.com/Touqeer3112/new-weather-app',
//     live: 'https://new-weather-app-kappa.vercel.app', // ✅ fix with https
//     image: project2,
//   },
//   {
//     title: 'GYM UI',
//     description: 'A stylish gym landing page showcasing fitness features with a clean and modern responsive design.',
//     tags: ['HTML', 'CSS', 'JavaScript'],
//     github: 'https://github.com/Touqeer3112/gymUI',
//     live: 'https://touqeer3112.github.io/gymUI/', // already correct
//     image: project3,
//   },
//   {
//     title: 'Business Nexus',
//     description: 'A modern and responsive business website built with React and Tailwind CSS, featuring clean design and smooth user interactions.',
//     tags: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion'],
//     github: 'https://github.com/Touqeer3112/Business-Nexus',
//     live: 'https://business-nexus-vmsd.vercel.app', // ✅ fix with https
//     image: project5,
//   },
// ];

// const Projects = () => {
//   return (
//     <SectionWrapper id="projects">
//       <div className="text-center mb-12">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-3xl md:text-4xl font-bold mb-4"
//         >
//           My <span className="text-blue-600 dark:text-blue-400">Projects</span>
//         </motion.h2>
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//           className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"
//         ></motion.div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         {projects.map((project, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5, delay: index * 0.1 }}
//             whileHover={{ y: -10 }}
//             className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
//           >
//             <div className="h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
//               <img
//                 src={project.image}
//                 alt={project.title}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <div className="p-6">
//               <h3 className="text-xl font-bold mb-2">{project.title}</h3>
//               <p className="text-gray-600 dark:text-gray-300 mb-4">
//                 {project.description}
//               </p>
//               <div className="flex flex-wrap gap-2 mb-4">
//                 {project.tags.map((tag, tagIndex) => (
//                   <span
//                     key={tagIndex}
//                     className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs"
//                   >
//                     {tag}
//                   </span>
//                 ))}
//               </div>
//               <div className="flex space-x-4">
//                 <a
//                   href={project.github}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//                 >
//                   <FiGithub className="mr-2" /> Code
//                 </a>
//                 <a
//                   href={project.live}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//                 >
//                   <FiExternalLink className="mr-2" /> Live Demo
//                 </a>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.5, delay: 0.4 }}
//         className="text-center mt-12"
//       >
//         <a
//           href="#"
//           className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
//         >
//           View All Projects
//         </a>
//       </motion.div>
//     </SectionWrapper>
//   );
// };

// export default Projects;
import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

// Image imports
import project1 from '../assets/images/project1.png';
import project2 from '../assets/images/project2.png';
import project3 from '../assets/images/project3.jpg';
import project5 from '../assets/images/project5.png';

const projects = [
  {
    title: 'Movie App',
    description:
      'A React-based Netflix-style movie app with dynamic movie browsing, trending sections, and search functionality using a public movie API.',
    tags: ['React', 'Movie API', 'Axios', 'React Router', 'CSS'],
    github: 'https://github.com/Touqeer3112/Mini-Net-flex-',
    live: 'https://mini-net-flex.vercel.app', // ✅ live link added
    image: project1,
  },
  {
    title: 'Weather App',
    description:
      'A React-based weather application that displays real-time weather conditions with dynamic UI and location-based search.',
    tags: ['React', 'Axios', 'OpenWeather API', 'React Router', 'CSS'],
    github: 'https://github.com/Touqeer3112/new-weather-app',
    live: 'https://new-weather-app-kappa.vercel.app',
    image: project2,
  },
  {
    title: 'GYM UI',
    description:
      'A stylish gym landing page showcasing fitness features with a clean and modern responsive design.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Touqeer3112/gymUI',
    live: 'https://touqeer3112.github.io/gymUI/',
    image: project3,
  },
  {
    title: 'Business Nexus',
    description:
      'A modern and responsive business website built with React and Tailwind CSS, featuring clean design and smooth user interactions.',
    tags: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion'],
    github: 'https://github.com/Touqeer3112/Business-Nexus',
    live: 'https://business-nexus-vmsd.vercel.app',
    image: project5,
  },
];

const Projects = () => {
  return (
    <SectionWrapper id="projects">
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          My <span className="text-blue-600 dark:text-blue-400">Projects</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"
        ></motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
          >
            <div className="h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex space-x-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <FiGithub className="mr-2" /> Code
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <FiExternalLink className="mr-2" /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Optional "View All Projects" button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center mt-12"
      >
        <a
          href="#"
          className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          View All Projects
        </a>
      </motion.div>
    </SectionWrapper>
  );
};

export default Projects;
