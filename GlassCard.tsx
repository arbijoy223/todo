
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  // Fix: Added optional onClick prop to handle interactions in views like the Archive list
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", onClick }) => {
  return (
    <div 
      className={`glass rounded-3xl p-6 shadow-xl transition-all duration-300 hover:shadow-2xl ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default GlassCard;
