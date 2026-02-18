"use client";

import React from 'react';

interface SectionDividerProps {
  color: string;
  type: 'wave' | 'blob' | 'curve';
  position: 'top' | 'bottom';
  className?: string;
  flip?: boolean;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ 
  color, 
  type, 
  position, 
  className = "",
  flip = false
}) => {
  const getPath = () => {
    switch (type) {
      case 'wave':
        return "M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,85.3C672,75,768,85,864,112C960,139,1056,181,1152,181.3C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z";
      case 'blob':
        return "M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,165.3C672,160,768,96,864,85.3C960,75,1056,117,1152,133.3C1248,149,1344,139,1392,133.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z";
      case 'curve':
        return "M0,120 Q600,0 1200,120 L1200,120 L0,120 Z";
      default:
        return "";
    }
  };

  const viewBox = type === 'curve' ? "0 0 1200 120" : "0 0 1440 320";
  
  return (
    <div 
      className={`absolute left-0 w-full overflow-hidden leading-none z-10 pointer-events-none ${
        position === 'top' ? 'top-0' : 'bottom-0'
      } ${className}`}
    >
      <svg 
        viewBox={viewBox} 
        preserveAspectRatio="none" 
        className={`relative block w-full h-[40px] md:h-[80px] lg:h-[120px] ${position === 'top' ? 'scale-y-[-1]' : ''} ${flip ? 'scale-x-[-1]' : ''}`}
        style={{ fill: color }}
      >
        <path d={getPath()}></path>
      </svg>
    </div>
  );
};
