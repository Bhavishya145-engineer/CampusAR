import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import NavBar from '../components/NavBar';
import { AppContext } from '../context/AppContext';

export default function ProfileScreen() {
  const { accessibleMode, setAccessibleMode } = useContext(AppContext);
  const [name, setName] = useState(localStorage.getItem('userName') || 'Student User');

  const handleNameChange = (e) => {
    setName(e.target.value);
    localStorage.setItem('userName', e.target.value);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full p-6 pt-16">
      <h1 className="text-3xl font-bold mb-8">Profile</h1>
      
      <div className="flex items-center space-x-4 mb-8 glass p-4 rounded-2xl">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold">
          {name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <input type="text" value={name} onChange={handleNameChange} className="w-full bg-transparent text-xl font-bold focus:outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass p-4 rounded-xl flex justify-between items-center">
          <span className="font-semibold">Accessible Routing</span>
          <button onClick={() => setAccessibleMode(!accessibleMode)} className={`w-12 h-6 rounded-full p-1 transition ${accessibleMode ? 'bg-primary' : 'bg-gray-600'}`}>
            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${accessibleMode ? 'translate-x-6' : ''}`} />
          </button>
        </div>
      </div>

      <div className="absolute bottom-24 left-0 w-full text-center text-xs text-gray-500">
        CampusAR Version 1.0.0
      </div>

      <NavBar />
    </motion.div>
  );
}
