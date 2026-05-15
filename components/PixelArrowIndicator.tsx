import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

interface PixelArrowIndicatorProps {
  className?: string; // allow overriding position classes
}

export const PixelArrowIndicator: React.FC<PixelArrowIndicatorProps> = ({ 
  className = "absolute top-1/2 -translate-y-1/2 right-6 hidden md:block" // default position
}) => {
  return (
    <div 
      className={`z-20 pointer-events-none ${className}`} 
    >
      <motion.div
        animate={{ x: [0, -8, 0, 0] }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          times: [0, 0.15, 0.45, 1], // poke, return, wait
          ease: ["easeOut", "easeInOut", "linear"]
        }}
        className="text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
      >
        <ChevronLeft size={32} strokeWidth={2.5} />
      </motion.div>
    </div>
  );
};
