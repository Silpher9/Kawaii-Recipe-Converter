import React from 'react';
import './Common.css';

const Card = ({ children, className = '' }) => {
    return (
        <div className={`kawaii-card ${className}`}>
            {children}
        </div>
    );
};

export default Card;
