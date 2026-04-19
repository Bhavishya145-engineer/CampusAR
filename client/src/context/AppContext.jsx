import React, { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [selectedDestination, setSelectedDestination] = useState(null); 
  const [userPosition, setUserPosition] = useState({ x: 0, z: 0 });
  const [accessibleMode, setAccessibleMode] = useState(() => {
    return localStorage.getItem('accessibleMode') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('accessibleMode', accessibleMode);
  }, [accessibleMode]);

  return (
    <AppContext.Provider value={{
      selectedDestination, setSelectedDestination,
      userPosition, setUserPosition,
      accessibleMode, setAccessibleMode
    }}>
      {children}
    </AppContext.Provider>
  );
};

AppProvider.propTypes = { children: PropTypes.node.isRequired };
