import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  ...props 
}) => {
  return (
    <div 
      className={`bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden 
        ${hover ? 'hover:shadow-md hover:-translate-y-1' : ''} 
        transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;