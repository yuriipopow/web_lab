import React from 'react';
import './Select.css';

function Select({ value, onChange, options = [], placeholder = 'Оберіть значення', name }) {
  return (
    <div className="select-wrapper">
      <select name={name} value={value} onChange={onChange} className="select">
        <option value="" disabled>{placeholder}</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}
export default Select;
