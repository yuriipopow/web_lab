import React from 'react';
import './PrimaryButton.css';

function PrimaryButton({ children, onClick, type = 'button', variant = 'primary', disabled = false }) {
  const className = `btn btn--${variant}`;
  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
export default PrimaryButton;
