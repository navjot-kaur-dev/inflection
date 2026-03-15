import React from 'react';
import * as LucideIcons from 'lucide-react';

/**
 * A dynamic Icon wrapper for Lucide. 
 * usage: <Icon name="Camera" size={20} className="text-primary" />
 */
export default function Icon({ name, size = 24, className = "", strokeWidth = 2, ...props }) {
  const LucideIcon = LucideIcons[name];

  if (!LucideIcon) {
    console.warn(`Icon "${name}" does not exist in lucide-react`);
    return null;
  }

  return (
    <LucideIcon 
      size={size} 
      className={`shrink-0 ${className}`} 
      strokeWidth={strokeWidth}
      aria-hidden="true"
      {...props} 
    />
  );
}