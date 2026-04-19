import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { getBuildings, searchRooms } from '../api/client';
import SearchBar from '../components/SearchBar';
import BuildingCard from '../components/BuildingCard';
import NavBar from '../components/NavBar';
import Spinner from '../components/Spinner';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: bData, isLoading: bLoading } = useQuery({ queryKey: ['buildings'], queryFn: getBuildings });
  const { data: sData, isLoading: sLoading } = useQuery({ 
    queryKey: ['search', searchQuery], 
    queryFn: () => searchRooms(searchQuery), 
    enabled: searchQuery.length > 0 
  });

  return (
    <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }} className="h-full pb-20">
      <div className="pt-12 px-6">
        <h1 className="text-3xl font-bold">Hello,</h1>
        <p className="text-gray-400">Where do you want to go?</p>
      </div>

      <SearchBar onSearch={setSearchQuery} />

      {searchQuery ? (
        <div className="px-6 mt-6">
          <h2 className="text-xl font-semibold mb-4">Search Results</h2>
          {sLoading && <Spinner />}
          {sData && sData.data && sData.data.length === 0 && <div className="text-gray-400">No rooms found.</div>}
          {sData && sData.data && sData.data.map(room => (
            <div key={room.id} className="p-4 mb-2 glass rounded-xl flex justify-between items-center">
              <div>
                <div className="font-semibold">{room.name}</div>
                <div className="text-xs text-secondary">{room.roomNumber} - {room.buildingName}</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <div className="px-6 mb-4 flex justify-between items-end">
            <h2 className="text-xl font-semibold">Campus Buildings</h2>
          </div>
          {bLoading ? <Spinner /> : (
            <div className="flex overflow-x-auto px-6 pb-4 space-x-4 snap-x hide-scrollbar">
              {bData?.data?.map(b => <BuildingCard key={b.id} building={b} />)}
            </div>
          )}
          
          <div className="px-6 mt-6">
            <h2 className="text-xl font-semibold mb-4">Recent</h2>
            <div className="p-6 glass rounded-xl text-center text-gray-500 text-sm">No recent searches</div>
          </div>
        </div>
      )}
      <NavBar />
    </motion.div>
  );
}
