// ============================================
// 3D Book Opening Animation Container
// ============================================
// Creates a realistic 3D book opening effect that reveals the portfolio content
// Uses CSS 3D transforms, perspective, and Framer Motion animations

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface BookContainerProps {
  children: React.ReactNode;
}

const BookContainer = ({ children }: BookContainerProps) => {
  // State to control the book opening animation
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Auto-open the book after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
      // Start opening animation after a brief delay
      setTimeout(() => setIsBookOpen(true), 500);
      // Show content after book opens
      setTimeout(() => setShowContent(true), 1500);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Click handler to manually toggle book (for demo purposes)
  const toggleBook = () => {
    if (isBookOpen) {
      setShowContent(false);
      setTimeout(() => setIsBookOpen(false), 300);
    } else {
      setIsBookOpen(true);
      setTimeout(() => setShowContent(true), 800);
    }
  };

  return (
    <div className="book-scene min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
      {/* 3D Scene Container with perspective */}
      <div 
        className="book-perspective w-full h-screen flex items-center justify-center"
        style={{ 
          perspective: "2000px",
          perspectiveOrigin: "center center"
        }}
      >
        {/* Book Container */}
        <motion.div
          className="book-container relative"
          initial={{ 
            rotateY: -15,
            rotateX: 5,
            scale: 0.8,
            opacity: 0
          }}
          animate={{ 
            rotateY: 0,
            rotateX: 0,
            scale: isLoaded ? 1 : 0.8,
            opacity: isLoaded ? 1 : 0
          }}
          transition={{ 
            duration: 1,
            ease: "easeOut"
          }}
          style={{ 
            transformStyle: "preserve-3d",
            width: "100vw",
            height: "100vh",
            left: 0,
            top: 0
          }}
        >
          {/* Book Left Page (Back Cover) - Stays Fixed */}
          <motion.div
            className="book-left absolute inset-0 rounded-none"
            style={{
              background: "linear-gradient(45deg, #2d3748, #4a5568)",
              transformStyle: "preserve-3d",
              width: "50%",
              right: "50%",
              boxShadow: "inset -5px 0 10px rgba(0,0,0,0.2)"
            }}
          >
            {/* Book Spine Effect */}
            <div 
              className="absolute left-0 top-0 w-6 h-full rounded-none"
              style={{
                background: "linear-gradient(90deg, #1a202c, #2d3748)",
              }}
            />
            
            {/* Left Page Content */}
            <div className="absolute inset-8 flex flex-col justify-center items-center text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-3xl">👨‍💻</span>
                </div>
                <h2 className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Kamorudeen Isawade
                </h2>
                <p className="text-sm text-gray-300 mb-6">Frontend Developer</p>
                <motion.button
                  onClick={toggleBook}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-sm font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg"
                >
                  {isBookOpen ? "Close" : "Open Portfolio"}
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          {/* Book Right Page (Opens from left to right) */}
          <motion.div
            className="book-right absolute inset-0 rounded-none m-2"
            style={{
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              width: "50%",
              left: "50%",
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
            }}
            animate={{
              rotateY: isBookOpen ? 180 : 0
            }}
            transition={{
              duration: 1.5,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            {/* Book Pages Effect */}
            <div 
              className="absolute right-2 top-2 bottom-2 w-2 bg-white/50 rounded-none"
              style={{
                background: "repeating-linear-gradient(0deg, #ffffff, #ffffff 1px, #f1f5f9 1px, #f1f5f9 2px)"
              }}
            />
            
            {/* Right Page Content (Cover) */}
            <div className="absolute inset-6 flex flex-col justify-center items-center text-white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isLoaded && !isBookOpen ? 1 : 0, y: isLoaded && !isBookOpen ? 0 : 20 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-3xl">📖</span>
                </div>
                <h1 className="text-3xl font-bold mb-3">Portfolio</h1>
                <p className="text-base opacity-90">My Professional Journey</p>
                <div className="mt-4 text-xs opacity-70">
                  <p>Click left to open →</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Portfolio Content (Revealed when book opens) */}
          <AnimatePresence>
            {showContent && (
              <motion.div
                className="book-content absolute inset-0 bg-background overflow-hidden"
                initial={{ 
                  opacity: 0,
                  x: -50
                }}
                animate={{ 
                  opacity: 1,
                  x: 0
                }}
                exit={{ 
                  opacity: 0,
                  x: -50
                }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  delay: 0.3
                }}
              >
                {/* Portfolio Content Container */}
                <div className="w-full h-full overflow-y-auto">
                  {children}
                </div>

                {/* Close Book Button (Floating) */}
                <motion.button
                  onClick={toggleBook}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="fixed top-4 right-4 z-50 w-12 h-12 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full flex items-center justify-center text-primary hover:bg-primary/30 transition-all duration-300"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <span className="text-xl">📖</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Ambient Lighting Effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Soft ambient glow */}
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #667eea, transparent)"
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, #764ba2, transparent)"
          }}
        />
      </div>
    </div>
  );
};

export default BookContainer;