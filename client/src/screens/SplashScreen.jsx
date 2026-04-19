import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function SplashScreen() {
  const navigate = useNavigate();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
      className="absolute inset-0 flex flex-col items-center justify-center text-white bg-darkNavy z-50">
      
      <div className="relative flex justify-center items-center w-40 h-40 mb-8">
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }} 
          transition={{ repeat: Infinity, duration: 2 }} className="absolute inset-0 rounded-full border-4 border-secondary" />
        <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0, 0.1] }} 
          transition={{ repeat: Infinity, duration: 2, delay: 0.5 }} className="absolute inset-[-10px] rounded-full border-2 border-primary" />
        <div className="text-4xl font-bold z-10 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
          CampusAR
        </div>
      </div>

      <h2 className="text-xl font-medium text-gray-300 mb-12">Find your way, anywhere on campus</h2>
      
      <button onClick={() => navigate('/home')} 
        className="px-8 py-3 bg-primary text-white rounded-full text-lg font-semibold shadow-[0_0_15px_rgba(99,102,241,0.5)] active:scale-95 transition-transform">
        Get Started
      </button>
    </motion.div>
  );
}
