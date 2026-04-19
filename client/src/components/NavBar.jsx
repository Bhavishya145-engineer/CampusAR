import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/home', label: 'Home', icon: '🏠' },
  { path: '/map', label: 'Map', icon: '🗺️' },
  { path: '/ar', label: 'AR', icon: '📱' },
  { path: '/profile', label: 'Profile', icon: '👤' }
];

export default function NavBar() {
  return (
    <div className="fixed bottom-0 w-full h-16 glass flex justify-around items-center z-50">
      {navItems.map((item) => (
        <NavLink key={item.label} to={item.path}
          className={({ isActive }) => `flex flex-col items-center flex-1 ${isActive ? 'text-primary' : 'text-gray-400'}`}>
          <span className="text-xl">{item.icon}</span>
          <span className="text-xs mt-1">{item.label}</span>
        </NavLink>
      ))}
    </div>
  );
}
