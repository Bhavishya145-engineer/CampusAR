import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { getBuildingById } from '../api/client';
import { AppContext } from '../context/AppContext';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';

export default function BuildingDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setSelectedDestination } = useContext(AppContext);
  const { data, isLoading } = useQuery({ queryKey: ['building', id], queryFn: () => getBuildingById(id) });

  if (isLoading) return <Spinner />;
  if (!data?.data) return <div className="p-10 text-center">Building not found</div>;

  const b = data.data;

  return (
    <motion.div initial={{ x: 100 }} animate={{ x: 0 }} exit={{ x: -100 }} className="h-full pb-20 overflow-y-auto">
      <div className="h-64 w-full relative" style={{ background: `linear-gradient(45deg, ${b.color}, #0f1117)` }}>
        <div className="absolute top-12 left-6"><BackButton /></div>
        <div className="absolute bottom-6 left-6">
          <h1 className="text-4xl font-bold text-white shadow-lg">{b.name}</h1>
        </div>
      </div>

      <div className="p-6">
        <p className="text-gray-300 mb-6">{b.description}</p>
        <h2 className="text-xl font-semibold border-b border-white/10 pb-2 mb-4">Rooms</h2>
        <div className="space-y-4">
          {b.rooms?.map(room => (
            <div key={room.id} className="glass p-4 rounded-xl flex justify-between items-center">
              <div>
                <div className="font-bold">{room.roomNumber} - {room.name}</div>
                <div className="text-sm text-gray-400 capitalize">Floor {room.floor} • {room.type}</div>
              </div>
              <button 
                onClick={() => { setSelectedDestination(room.id); navigate('/map'); }}
                className="px-4 py-2 bg-primary/20 text-primary rounded-lg font-semibold active:bg-primary/40">
                Go
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
