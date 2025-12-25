import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

const Button = ({ 
  children, 
  variant = 'primary',
  icon,
  iconPosition = 'right',
  href,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50";
  
  const variants = {
    primary: "btn-primary",
    outline: "btn-outline",
    ghost: "btn-ghost",
  };
  
  const Icon = icon === 'arrow-right' ? ArrowRight : 
               icon === 'external-link' ? ExternalLink : 
               null;
  
  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="mr-2" size={18} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="ml-2" size={18} />}
    </>
  );
  
  if (href) {
    return (
      <a 
        href={href} 
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...props}
      >
        {content}
      </a>
    );
  }
  
  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;