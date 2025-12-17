import React from 'react';
import './Common.css';

const Input = ({ value, onChange, placeholder, type = 'text', className = '' }) => {
    return (
        <input
            type={type}
            className={`kawaii-input ${className}`}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
        />
    );
};

export default Input;
