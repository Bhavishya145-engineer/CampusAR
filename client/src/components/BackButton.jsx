import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function BackButton() {
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate(-1)} className="p-2 bg-white/10 rounded-full active:scale-95 transition">
      <span className="text-white text-lg">←</span>
    </button>
  );
}
