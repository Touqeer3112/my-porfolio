// import React from 'react'; 
// import { motion } from 'framer-motion';
// import SectionWrapper from './SectionWrapper';

// const skills = [
//   { name: 'HTML5', level: 95, color: 'from-orange-500 to-orange-600' },
//   { name: 'CSS3', level: 90, color: 'from-blue-500 to-blue-600' },
//   { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-yellow-500' },
//   { name: 'React', level: 80, color: 'from-cyan-400 to-cyan-500' },
//   { name: 'Tailwind CSS', level: 85, color: 'from-teal-400 to-teal-500' },
//   { name: 'TypeScript', level: 75, color: 'from-blue-600 to-blue-700' },
//   { name: 'Next.js', level: 70, color: 'from-gray-700 to-gray-900' },
//   { name: 'Node.js', level: 65, color: 'from-green-500 to-green-600' },
// ];

// const Skills = () => {
//   return (
//     <SectionWrapper id="skills">
//       <div className="text-center mb-12">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-3xl md:text-4xl font-bold mb-4"
//         >
//           My <span className="text-blue-600 dark:text-blue-400">Skills</span>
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
//         {skills.map((skill, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5, delay: index * 0.1 }}
//             className="space-y-2"
//           >
//             <div className="flex justify-between items-center">
//               <h3 className="text-lg font-medium">{skill.name}</h3>
//               <span className="text-sm text-gray-500">{skill.level}%</span>
//             </div>
//             <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
//               <motion.div
//                 initial={{ width: 0 }}
//                 whileInView={{ width: `${skill.level}%` }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 1, delay: index * 0.1 }}
//                 className={`h-2.5 rounded-full bg-gradient-to-r ${skill.color}`}
//               ></motion.div>
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       <div className="mt-16">
//         <motion.h3
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-2xl font-semibold mb-8 text-center"
//         >
//           Additional <span className="text-blue-600 dark:text-blue-400">Tools</span>
//         </motion.h3>

//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
//           {[
//             'Git', 'GitHub', 'VS Code', 'Figma', 'Adobe XD', 'Jira',
//             'Postman', 'Firebase', 'Netlify', 'Vercel', 'Docker', 'Webpack'
//           ].map((tool, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.3, delay: index * 0.05 }}
//               whileHover={{ y: -5 }}
//               className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex flex-col items-center justify-center hover:shadow-lg transition-all"
//             >
//               <div className="w-12 h-12 mb-3 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
//                 <span className="text-xl">{tool[0]}</span>
//               </div>
//               <span className="text-sm font-medium">{tool}</span>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </SectionWrapper>
//   );
// };

// export default Skills;
import React from 'react'; 
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

const skills = [
  { name: 'HTML5', level: 95, color: 'from-orange-500 to-orange-600' },
  { name: 'CSS3', level: 95, color: 'from-blue-500 to-blue-600' },
  { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-yellow-500' },
  { name: 'React', level: 70, color: 'from-cyan-400 to-cyan-500' },
  { name: 'Tailwind CSS', level: 70, color: 'from-teal-400 to-teal-500' },
  { name: 'Bootstrap', level: 60, color: 'from-blue-600 to-blue-700' },
  { name: 'Next.js', level: 40, color: 'from-gray-700 to-gray-900' },
  { name: 'Github', level: 85, color: 'from-green-500 to-green-600' },
  { name: 'Responsive Design', level: 90, color: 'from-indigo-400 to-indigo-600' },
];
// Color palette for tool hovers
const toolColors = [
  'from-blue-400 to-blue-600',
  'from-purple-500 to-purple-700',
  'from-green-500 to-green-700',
  'from-rose-500 to-rose-700',
  'from-amber-500 to-amber-700',
  'from-indigo-500 to-indigo-700',
  'from-emerald-500 to-emerald-700',
  'from-pink-500 to-pink-700',
  'from-cyan-500 to-cyan-700',
  'from-violet-500 to-violet-700',
  'from-fuchsia-500 to-fuchsia-700',
  'from-sky-500 to-sky-700',
];

const Skills = () => {
  return (
    <SectionWrapper id="skills">
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          My <span className="text-blue-600 dark:text-blue-400">Skills</span>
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
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="space-y-2"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">{skill.name}</h3>
              <span className="text-sm text-gray-500">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className={`h-2.5 rounded-full bg-gradient-to-r ${skill.color}`}
              ></motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-semibold mb-8 text-center"
        >
          Additional <span className="text-blue-600 dark:text-blue-400">Tools</span>
        </motion.h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[
             
           'GitHub','VS Code','MongoDB',
           'Netlify','Vercel','Vite','npm',
           'Mongoose','Font Awesome'

          ].map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ 
                y: -5,
                scale: 1.05
              }}
              className="group relative bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex flex-col items-center justify-center hover:shadow-lg transition-all overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${toolColors[index % toolColors.length]}`}></div>
              
              <div className="relative z-10 w-12 h-12 mb-3 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center group-hover:bg-white/20">
                <span className="text-xl group-hover:text-white">{tool[0]}</span>
              </div>
              <span className="relative z-10 text-sm font-medium group-hover:text-white transition-colors">{tool}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Skills;