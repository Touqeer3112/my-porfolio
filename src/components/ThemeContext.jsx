// // src/context/ThemeContext.jsx
// import { createContext, useState, useEffect } from 'react';

// export const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState('light');
//   const [isTransitioning, setIsTransitioning] = useState(false);

//   useEffect(() => {
//     const savedTheme = localStorage.getItem('theme');
//     const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
//     setTheme(savedTheme || (systemPrefersDark ? 'dark' : 'light'));
//   }, []);

//   useEffect(() => {
//     document.documentElement.classList.remove('light', 'dark');
//     document.documentElement.classList.add(theme);
//     localStorage.setItem('theme', theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setIsTransitioning(true);
//     setTheme(prev => prev === 'light' ? 'dark' : 'light');
//     setTimeout(() => setIsTransitioning(false), 500);
//   };

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme, isTransitioning }}>
//       <div className={`theme-transition ${isTransitioning ? 'transitioning' : ''}`}>
//         {children}
//       </div>
//     </ThemeContext.Provider>
//   );
// };