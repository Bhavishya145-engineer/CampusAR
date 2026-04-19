import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => { onSearch(query); }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [query, onSearch]);

  return (
    <div className="w-full px-4 mt-6">
      <input 
        type="text" 
        placeholder="Search rooms, buildings..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full h-12 px-6 rounded-full glass text-white focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-400"
      />
    </div>
  );
}
SearchBar.propTypes = { onSearch: PropTypes.func.isRequired };
