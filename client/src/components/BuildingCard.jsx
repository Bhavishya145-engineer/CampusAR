import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

export default function BuildingCard({ building }) {
  const navigate = useNavigate();
  return (
    <div onClick={() => navigate(`/building/${building.id}`)}
      className="min-w-[200px] h-32 glass rounded-2xl p-4 flex flex-col justify-between cursor-pointer snap-start active:scale-[0.98] transition">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: building.color }}>🏢</div>
        <span className="font-bold text-lg leading-tight">{building.name}</span>
      </div>
      <div className="text-sm text-gray-400">{building.roomCount} Rooms • {building.floorsCount} Floors</div>
    </div>
  );
}
BuildingCard.propTypes = { building: PropTypes.object.isRequired };
