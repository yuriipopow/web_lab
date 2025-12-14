import React from 'react';
import './Loader.css';

function Loader({ size = 48 }) {
  return (
    <div className="loader" style={{ width: size, height: size }}>
      <div className="lds-dual-ring"></div>
    </div>
  );
}

export default Loader;
