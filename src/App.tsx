import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AppProviders } from './context';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PropertyList from './pages/PropertyList';
import PropertyDetail from './pages/PropertyDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// Page transition variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

function App() {
  return (
    <ErrorBoundary>
      <AppProviders>
        <Router>
          <div className="min-h-screen bg-dark-primary-100 text-gray-100 relative overflow-hidden">
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none">
              <motion.div
                className="absolute top-0 left-0 w-96 h-96 bg-dark-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                animate={{
                  y: [0, 30, 0],
                  x: [0, 20, 0],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <motion.div
                className="absolute top-0 right-0 w-96 h-96 bg-dark-accent-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                animate={{
                  y: [0, -30, 0],
                  x: [0, -20, 0],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 2,
                }}
              />
              <motion.div
                className="absolute bottom-0 left-1/2 w-96 h-96 bg-dark-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                animate={{
                  y: [0, -20, 0],
                  x: [0, 30, 0],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 4,
                }}
              />
            </div>

            <div className="relative z-10">
              <Navbar />
              <AnimatePresence mode="wait">
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                >
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/properties" element={<PropertyList />} />
                    <Route path="/property/:id" element={<PropertyDetail />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </motion.div>
              </AnimatePresence>
              <Footer />
            </div>
          </div>
        </Router>
      </AppProviders>
    </ErrorBoundary>
  );
}

export default App;
