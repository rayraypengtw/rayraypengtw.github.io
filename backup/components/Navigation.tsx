import React from 'react';
import { motion } from 'motion/react';
import { SectionId } from '../types';
import { NAV_ITEMS } from '../constants';

interface NavigationProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, onNavigate }) => {
  return (
    <nav className="fixed left-6 md:left-12 top-1/2 -translate-y-1/2 z-50 mix-blend-difference hidden md:block">
      <div className="flex flex-col gap-8">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="group relative flex items-center"
          >
            <motion.div
              initial={false}
              animate={{
                width: activeSection === item.id ? 40 : 12,
                backgroundColor: activeSection === item.id ? '#ffffff' : '#4a4a4a'
              }}
              className="h-[2px] rounded-full transition-colors"
            />
            <span
              className={`
                absolute left-10 font-mono text-[10px] tracking-[0.3em] uppercase whitespace-nowrap
                transition-all duration-300 pointer-events-none
                ${activeSection === item.id ? 'opacity-100 translate-x-0 text-white' : 'opacity-0 -translate-x-2 text-zinc-500'}
                group-hover:opacity-100 group-hover:translate-x-0
              `}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};
