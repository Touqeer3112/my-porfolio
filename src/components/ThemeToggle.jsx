
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <motion.button
      onClick={toggleTheme}
      className="p-2 rounded-full focus:outline-none relative"
      aria-label="Toggle dark mode"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="relative w-6 h-6">
        <AnimatePresence mode="wait">
          {theme === 'dark' ? (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-center justify-center text-yellow-300"
            >
              <FiSun className="w-5 h-5" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-center justify-center text-gray-700"
            >
              <FiMoon className="w-5 h-5" />
            </motion.span>
          )}
        </AnimatePresence>
        
        {/* Sun rays animation */}
        <AnimatePresence>
          {theme === 'dark' && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ 
                    delay: i * 0.05,
                    type: "spring",
                    stiffness: 300,
                    damping: 15
                  }}
                  className="absolute inset-0"
                  style={{
                    transform: `rotate(${i * 45}deg) translateY(-12px)`,
                  }}
                >
                  <motion.div 
                    className="w-1 h-2 bg-yellow-300 rounded-full absolute top-0 left-1/2 -translate-x-1/2"
                    animate={{ 
                      height: [2, 4, 2],
                      opacity: [1, 0.7, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.1
                    }}
                  />
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>
      </div>
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-0"
        animate={{ 
          opacity: theme === 'dark' ? 0.3 : 0.1,
          boxShadow: theme === 'dark' 
            ? "0 0 15px 5px rgba(253, 224, 71, 0.5)" 
            : "0 0 10px 3px rgba(59, 130, 246, 0.3)"
        }}
        transition={{ duration: 0.5 }}
      />
    </motion.button>
  );
};

export default ThemeToggle;