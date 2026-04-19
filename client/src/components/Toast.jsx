import React from 'react';
import PropTypes from 'prop-types';

export default function Toast({ message, type }) {
  const isError = type === 'error';
  return (
    <div className={`fixed top-10 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full text-white font-bold
      ${isError ? 'bg-red-500' : 'bg-green-500'} shadow-lg `}>
      {message}
    </div>
  );
}
Toast.propTypes = { message: PropTypes.string.isRequired, type: PropTypes.string.isRequired };
