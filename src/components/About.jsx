// import React from 'react';
// import { motion } from 'framer-motion';
// import SectionWrapper from './SectionWrapper';
// import aboutImage from '../assets/images/my pics 3.jpg';

// const About = () => {
//   const skills = [
//     'HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS',
//     'Bootstrap', 'GitHub', , 'TypeScript', 'Responsive Design', 
//   ];

//   return (
//     <SectionWrapper id="about">
//       <div className="text-center mb-16">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
//         >
//           About Me
//         </motion.h2>
//         <motion.div
//           initial={{ opacity: 0, width: 0 }}
//           whileInView={{ opacity: 1, width: '8rem' }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//           className="h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"
//         ></motion.div>
//       </div>

//       <div className="flex flex-col lg:flex-row items-center gap-12">
//         {/* Left: Image */}
//         <motion.div
//           initial={{ opacity: 0, x: -50 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="lg:w-2/5 flex justify-center"
//         >
//           <div className="relative w-72 h-72">
//             <motion.div 
//               className="absolute inset-0 rounded-2xl"
//               animate={{
//                 background: [
//                   'linear-gradient(45deg, #3b82f6, #8b5cf6)',
//                   'linear-gradient(45deg, #8b5cf6, #ec4899)',
//                   'linear-gradient(45deg, #ec4899, #f59e0b)',
//                   'linear-gradient(45deg, #f59e0b, #3b82f6)',
//                 ]
//               }}
//               transition={{
//                 duration: 8,
//                 repeat: Infinity,
//                 ease: "linear"
//               }}
//               style={{ rotate: 6 }}
//             />
//             <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl group">
//               <img
//                 src={aboutImage}
//                 alt="Muhammad Touqeer"
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6">
//                 <motion.div
//                   initial={{ y: 20, opacity: 0 }}
//                   whileInView={{ y: 0, opacity: 1 }}
//                   transition={{ delay: 0.2 }}
//                   className="text-white"
//                 >
//                   <h3 className="text-xl font-bold">Muhammad Touqeer</h3>
//                   <p className="text-blue-300">Frontend Developer</p>
//                 </motion.div>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Right: Text */}
//         <motion.div
//           initial={{ opacity: 0, x: 50 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="lg:w-3/5"
//         >
//           <motion.h3 
//             className="text-3xl font-bold mb-6 text-gray-800 dark:text-white"
//           >
//             Frontend Developer based in Pakistan
//           </motion.h3>
          
//           <div className="space-y-5 mb-8">
//             <motion.p 
//               className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.1 }}
//             >
//               I'm Muhammad Touqeer, a frontend developer with a passion for building modern, user-friendly web interfaces using React and modern JavaScript. I focus on clean code, responsive layouts, and engaging user experiences.
//             </motion.p>
//             <motion.p 
//               className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2 }}
//             >
//               I have 1 year of experience in frontend development, during which I've worked on a variety of real-world projects, including landing pages, eCommerce sites, and dashboard UIs.
//             </motion.p>
//             <motion.p 
//               className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3 }}
//             >
//               I also completed a frontend development internship at <strong className="text-blue-600 dark:text-blue-400">Developer Hub Corporation</strong>, where I contributed to live projects and enhanced my practical skills.
//             </motion.p>
            
//             {/* Certificate Link with Beautiful Animation */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.4 }}
//               whileHover={{ 
//                 scale: 1.05,
//                 rotate: [0, -2, 0, 2, 0],
//               }}
//               className="mt-6"
//             >
//               <a 
//                 href="" 
//                 target="_blank" 
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl group"
//               >
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V8z" clipRule="evenodd" />
//                 </svg>
//                 <span>View Internship Certificate</span>
//                 <motion.span
//                   animate={{ x: [0, 5, 0] }}
//                   transition={{ repeat: Infinity, duration: 1.5 }}
//                   className="ml-1 group-hover:ml-2 transition-all"
//                 >
//                   &rarr;
//                 </motion.span>
//               </a>
//             </motion.div>
//           </div>

//           {/* Skills */}
//           <div className="mb-10">
//             <motion.h4 
//               className="text-xl font-semibold mb-6 text-gray-800 dark:text-white"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.1 }}
//             >
//               My Skills
//             </motion.h4>
//             <div className="flex flex-wrap gap-3">
//               {skills.map((skill, index) => (
//                 <motion.span
//                   key={index}
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   whileInView={{ opacity: 1, scale: 1 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.3, delay: index * 0.05 }}
//                   whileHover={{
//                     scale: 1.05,
//                     background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
//                     color: "white",
//                     boxShadow: "0 4px 15px rgba(59, 130, 246, 0.4)",
//                   }}
//                   className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300 cursor-default"
//                 >
//                   {skill}
//                 </motion.span>
//               ))}
//             </div>
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
//             <StatCard label="Years Experience" value="1+" color="blue" delay={0.1} />
//             <StatCard label=" personal Projects Completed" value="50+" color="purple" delay={0.2} />
//             <StatCard label="Internship Completed" value="1" color="pink" delay={0.3} />
//           </div>
//         </motion.div>
//       </div>
//     </SectionWrapper>
//   );
// };

// // Reusable stat card
// const StatCard = ({ label, value, color, delay }) => {
//   const colors = {
//     blue: {
//       gradient: 'bg-gradient-to-br from-blue-500/10 to-blue-600/20',
//       text: 'text-blue-600 dark:text-blue-400',
//       border: 'border-blue-500/30',
//       hover: 'hover:from-blue-600/20 hover:to-blue-700/30'
//     },
//     purple: {
//       gradient: 'bg-gradient-to-br from-purple-500/10 to-purple-600/20',
//       text: 'text-purple-600 dark:text-purple-400',
//       border: 'border-purple-500/30',
//       hover: 'hover:from-purple-600/20 hover:to-purple-700/30'
//     },
//     pink: {
//       gradient: 'bg-gradient-to-br from-pink-500/10 to-pink-600/20',
//       text: 'text-pink-600 dark:text-pink-400',
//       border: 'border-pink-500/30',
//       hover: 'hover:from-pink-600/20 hover:to-pink-700/30'
//     }
//   };

//   const c = colors[color] || colors.blue;

//   return (
//     <motion.div 
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ delay }}
//       whileHover={{ 
//         y: -5,
//         boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
//       }}
//       className={`${c.gradient} ${c.hover} p-5 rounded-xl border ${c.border} backdrop-blur-sm transition-all duration-300`}
//     >
//       <div className="flex items-center gap-3">
//         <div className={`w-12 h-12 rounded-lg ${c.gradient} flex items-center justify-center shadow-inner`}>
//           <span className="text-xl font-bold">{value}</span>
//         </div>
//         <div>
//           <h5 className="text-lg font-bold text-gray-800 dark:text-white">{value}</h5>
//           <p className="text-gray-600 dark:text-gray-300 text-sm">{label}</p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default About;

import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import aboutImage from '../assets/images/my pics 3.jpg';
import certificate from '../assets/images/intership-complete.png';

const About = () => {
  const skills = [
    'HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS',
    'Bootstrap', 'GitHub', 'TypeScript', 'Responsive Design',
  ];

  return (
    <SectionWrapper id="about">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
        >
          About Me
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: '8rem' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"
        ></motion.div>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-12">
        {/* Left: Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:w-2/5 flex justify-center"
        >
          <div className="relative w-72 h-72">
            <motion.div 
              className="absolute inset-0 rounded-2xl"
              animate={{
                background: [
                  'linear-gradient(45deg, #3b82f6, #8b5cf6)',
                  'linear-gradient(45deg, #8b5cf6, #ec4899)',
                  'linear-gradient(45deg, #ec4899, #f59e0b)',
                  'linear-gradient(45deg, #f59e0b, #3b82f6)',
                ]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ rotate: 6 }}
            />
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl group">
              <img
                src={aboutImage}
                alt="Muhammad Touqeer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-white"
                >
                  <h3 className="text-xl font-bold">Muhammad Touqeer</h3>
                  <p className="text-blue-300">Frontend Developer</p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:w-3/5"
        >
          <motion.h3 
            className="text-3xl font-bold mb-6 text-gray-800 dark:text-white"
          >
            Frontend Developer based in Pakistan
          </motion.h3>
          
          <div className="space-y-5 mb-8">
            <motion.p 
              className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              I'm Muhammad Touqeer, a frontend developer with a passion for building modern, user-friendly web interfaces using React and modern JavaScript. I focus on clean code, responsive layouts, and engaging user experiences.
            </motion.p>
            <motion.p 
              className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              I have 1 year of experience in frontend development, during which I've worked on a variety of real-world projects, including landing pages, eCommerce sites, and dashboard UIs.
            </motion.p>
            <motion.p 
              className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              I also completed a frontend development internship at <strong className="text-blue-600 dark:text-blue-400">Developer Hub Corporation</strong>, where I contributed to live projects and enhanced my practical skills.
            </motion.p>

            {/* Certificate Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              whileHover={{ 
                scale: 1.05,
                rotate: [0, -2, 0, 2, 0],
              }}
              className="mt-6"
            >
              <a 
                href={certificate}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V8z" clipRule="evenodd" />
                </svg>
                <span>View Internship Certificate</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="ml-1 group-hover:ml-2 transition-all"
                >
                  &rarr;
                </motion.span>
              </a>
            </motion.div>
          </div>

          {/* Skills */}
          <div className="mb-10">
            <motion.h4 
              className="text-xl font-semibold mb-6 text-gray-800 dark:text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              My Skills
            </motion.h4>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{
                    scale: 1.05,
                    background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                    color: "white",
                    boxShadow: "0 4px 15px rgba(59, 130, 246, 0.4)",
                  }}
                  className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300 cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <StatCard label="Years Experience" value="1+" color="blue" delay={0.1} />
            <StatCard label="Personal Projects Completed" value="50+" color="purple" delay={0.2} />
            <StatCard label="Internship - Developer Hub Corporation" value="1" color="pink" delay={0.3} />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

// Reusable stat card
const StatCard = ({ label, value, color, delay }) => {
  const colors = {
    blue: {
      gradient: 'bg-gradient-to-br from-blue-500/10 to-blue-600/20',
      text: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-500/30',
      hover: 'hover:from-blue-600/20 hover:to-blue-700/30'
    },
    purple: {
      gradient: 'bg-gradient-to-br from-purple-500/10 to-purple-600/20',
      text: 'text-purple-600 dark:text-purple-400',
      border: 'border-purple-500/30',
      hover: 'hover:from-purple-600/20 hover:to-purple-700/30'
    },
    pink: {
      gradient: 'bg-gradient-to-br from-pink-500/10 to-pink-600/20',
      text: 'text-pink-600 dark:text-pink-400',
      border: 'border-pink-500/30',
      hover: 'hover:from-pink-600/20 hover:to-pink-700/30'
    }
  };

  const c = colors[color] || colors.blue;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ 
        y: -5,
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
      }}
      className={`${c.gradient} ${c.hover} p-5 rounded-xl border ${c.border} backdrop-blur-sm transition-all duration-300`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 rounded-lg ${c.gradient} flex items-center justify-center shadow-inner`}>
          <span className="text-xl font-bold">{value}</span>
       

        </div>
        <div>
          <h5 className="text-lg font-bold text-gray-800 dark:text-white">{value}</h5>
          <p className="text-gray-600 dark:text-gray-300 text-sm">{label}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
