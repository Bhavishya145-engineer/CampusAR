import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';
import { useQuery } from '@tanstack/react-query';
import { getBuildings, getRoute } from '../api/client';
import NavBar from '../components/NavBar';
import Spinner from '../components/Spinner';

export default function MapScreen() {
  const { selectedDestination, accessibleMode } = useContext(AppContext);
  const [fromId] = useState('b1'); // defaulting to Main Hall for demo
  const [toId, setToId] = useState(selectedDestination || 'b4');

  const { data: bData } = useQuery({ queryKey: ['buildings'], queryFn: getBuildings });
  const { data: rData, isLoading, refetch } = useQuery({ 
    queryKey: ['route', fromId, toId, accessibleMode], 
    queryFn: () => getRoute(fromId, toId, accessibleMode)
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full bg-[#1e293b] relative">
      <div className="absolute top-0 w-full p-6 glass rounded-b-3xl z-10 flex flex-col pt-12">
        <h2 className="text-lg font-bold">Route Info</h2>
        {isLoading ? <Spinner /> : (
          rData?.data ? (
            <div className="flex justify-between items-center mt-2">
              <div className="text-sm text-secondary">{rData.data.estimatedMinutes} min walking</div>
              <div className="text-sm">{rData.data.totalDistance}m total</div>
              <button onClick={() => refetch()} className="px-3 py-1 bg-primary rounded-lg text-xs">Recalc</button>
            </div>
          ) : <div className="text-sm text-red-400">Failed to load route</div>
        )}
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        {/* Simple SVG Map representation */}
        <svg width="300" height="300" viewBox="-15 -15 30 30" className="w-full max-w-md h-auto">
          <circle cx="0" cy="0" r="1.5" fill="#6366f1" />
          <text x="0" y="3" fontSize="2" fill="white" textAnchor="middle">Main Hall</text>
          
          <circle cx="-10" cy="-6" r="1.5" fill="#06b6d4" />
          <text x="-10" y="-3" fontSize="2" fill="white" textAnchor="middle">Library</text>
          
          <circle cx="10" cy="-5" r="1.5" fill="#10b981" />
          <text x="10" y="-2" fontSize="2" fill="white" textAnchor="middle">Science</text>

          <circle cx="-8" cy="7" r="1.5" fill="#f59e0b" />
          <text x="-8" y="10" fontSize="2" fill="white" textAnchor="middle">Cafe</text>

          <circle cx="10" cy="7" r="1.5" fill="#ec4899" />
          <text x="10" y="10" fontSize="2" fill="white" textAnchor="middle">Admin</text>

          {/* User pos */}
          <circle cx={-1} cy={-1} r="0.5" fill="#3b82f6">
            <animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      <NavBar />
    </motion.div>
  );
}
