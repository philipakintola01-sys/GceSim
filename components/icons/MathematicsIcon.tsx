
import React from 'react';

export const MathematicsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <line x1="18" y1="5" x2="6" y2="17"></line>
    <line x1="6" y1="5" x2="18" y2="17"></line>
  </svg>
);
