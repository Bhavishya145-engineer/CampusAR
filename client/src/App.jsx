import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import SplashScreen from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import MapScreen from './screens/MapScreen';
import ARScreen from './screens/ARScreen';
import BuildingDetailScreen from './screens/BuildingDetailScreen';
import ProfileScreen from './screens/ProfileScreen';
import ErrorBoundary from './components/ErrorBoundary';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/map" element={<MapScreen />} />
        <Route path="/ar" element={<ARScreen />} />
        <Route path="/building/:id" element={<BuildingDetailScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="w-full min-h-screen bg-darkNavy overflow-hidden relative">
          <AnimatedRoutes />
        </div>
      </Router>
    </ErrorBoundary>
  );
}
