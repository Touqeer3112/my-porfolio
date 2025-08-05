// import React from 'react';
// import SectionWrapper from './SectionWrapper';

// import { motion } from 'framer-motion';

// const testimonials = [
//   {
//     name: 'Sarah Johnson',
//     role: 'CEO, TechSolutions',
//     content: 'Muhammad delivered our project ahead of schedule with exceptional quality. His attention to detail and problem-solving skills are outstanding.',
//     rating: 5
//   },
//   {
//     name: 'Michael Chen',
//     role: 'Product Manager, InnovateCo',
//     content: 'Working with Muhammad was a pleasure. He transformed our complex requirements into a beautiful, user-friendly interface that our customers love.',
//     rating: 5
//   },
//   {
//     name: 'Emma Williams',
//     role: 'Marketing Director, BrandUp',
//     content: 'The website Muhammad built for us increased our conversion rate by 40%. His technical expertise and creative approach were exactly what we needed.',
//     rating: 4
//   },
// ];

// const Testimonials = () => {
//   return (
//     <SectionWrapper id="testimonials">
//       <div className="text-center mb-12">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-3xl md:text-4xl font-bold mb-4"
//         >
//           Client <span className="text-blue-600 dark:text-blue-400">Testimonials</span>
//         </motion.h2>
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//           className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"
//         ></motion.div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         {testimonials.map((testimonial, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5, delay: index * 0.1 }}
//             className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg"
//           >
//             <div className="flex mb-4">
//               {[...Array(5)].map((_, i) => (
//                 <svg
//                   key={i}
//                   className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//               ))}
//             </div>
//             <p className="text-gray-600 dark:text-gray-300 mb-6 italic">
//               "{testimonial.content}"
//             </p>
//             <div className="flex items-center">
//               <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 mr-4 flex items-center justify-center">
//                 <span className="text-lg">
//                   {testimonial.name.split(' ').map(n => n[0]).join('')}
//                 </span>
//               </div>
//               <div>
//                 <h4 className="font-bold">{testimonial.name}</h4>
//                 <p className="text-gray-500 dark:text-gray-400 text-sm">
//                   {testimonial.role}
//                 </p>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </SectionWrapper>
//   );
// };

// export default Testimonials;