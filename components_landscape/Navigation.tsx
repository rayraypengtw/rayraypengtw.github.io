import React from 'react';
import { motion } from 'motion/react';
import { SectionId } from '../types';
import { SECTIONS } from '../constants';

interface NavigationProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  currentIndex: number;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, onNavigate, currentIndex }) => {
  return (
    <nav className="fixed right-8 md:right-12 top-1/2 -translate-y-1/2 z-[90] hidden md:flex flex-col items-end gap-8">
      {SECTIONS.filter(s => s.id !== SectionId.LANDING).map((section, index) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            onClick={() => onNavigate(section.id)}
            className="group flex items-center gap-4 focus:outline-none"
          >
            <motion.div 
              animate={{ 
                width: isActive ? 40 : 12,
                backgroundColor: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.2)'
              }}
              className="h-[1px] transition-all duration-500 group-hover:bg-white group-hover:w-10"
            />
            <span 
              className={`font-mono text-[9px] uppercase tracking-[0.4em] transition-all duration-500 ${
                isActive ? 'text-white translate-x-0 opacity-100' : 'text-zinc-500 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {section.label}
            </span>
          </button>
        );
      })}
      
      {/* Vertical Line Background */}
      <div className="absolute right-[5px] top-0 bottom-0 w-px bg-zinc-900 -z-10"></div>
    </nav>
  );
};
