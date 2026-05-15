import React, { useState } from 'react';
import { motion, useAnimationFrame, useMotionValue } from 'motion/react';
import { Instagram } from 'lucide-react';
import { SectionId } from '../types';
import { LEVEL3_ASSETS, CONTACT_INFO } from '../constants';

interface HeroProps {
  onNavigate?: (id: SectionId) => void;
}

// Hero Section Component
export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [isSmileyHovered, setIsSmileyHovered] = useState(false);
  const rotation = useMotionValue(0);

  // Smooth continuous rotation logic
  useAnimationFrame((_t, delta) => {
    const currentRotation = rotation.get();
    // Normal speed: 8s per rev (45 deg/s) -> 0.045 deg/ms
    // Fast speed: 0.8s per rev (450 deg/s) -> 0.45 deg/ms
    const speed = isSmileyHovered ? 0.45 : 0.045; 
    rotation.set((currentRotation + delta * speed) % 360);
  });
  
  // 使用最新的天空底圖網址，確保 Level 2 視覺正確
  const desktopBg = "https://image2url.com/r2/default/images/1774171774256-d199ec00-33bd-4e88-90a6-cdcbbd9140dd.jpg"; 

  const navLinks = [
    { id: SectionId.ABOUT, label: 'About', subLabel: '關於我' },
    { id: SectionId.GALLERY_1, label: 'Projects', subLabel: '媒體設計 / 公共藝術' },
    { id: SectionId.PHOTOGRAPHY, label: 'Photography', subLabel: '攝影' },
    { id: SectionId.CV, label: 'Resume', subLabel: '履歷' },
  ];

  return (
    <div className="h-full w-full p-1 md:p-2 bg-white">
      <div className="relative h-full w-full rounded-[40px] md:rounded-[60px] overflow-hidden flex flex-col items-center justify-between pt-6 md:pt-10 pb-12 md:pb-16">
        
        {/* Background Image - Optimized for performance */}
        <div className="absolute inset-0 z-0 font-sans">
          <img 
            src={desktopBg} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="eager"
          />
        </div>

        {/* Top Navigation Links - Adjusted for 4 links + IG */}
        <div className="w-full max-w-6xl px-4 md:px-8 flex justify-center gap-8 md:gap-14 lg:gap-20 items-center z-10">
          {navLinks.map((link) => (
            <button 
              key={link.id}
              onClick={() => onNavigate?.(link.id)}
              className="group flex flex-col items-center transition-colors text-white/90 hover:text-white"
            >
              <span className="font-mono text-lg md:text-2xl tracking-tight whitespace-nowrap">{link.label}</span>
              <span className="font-mono text-[11px] md:text-[14px] opacity-80 group-hover:opacity-100 transition-opacity mt-1 whitespace-nowrap">
                {link.subLabel}
              </span>
            </button>
          ))}
          
          {/* Instagram Icon next to Resume */}
          <a 
            href={`https://instagram.com/${CONTACT_INFO.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/90 hover:text-[#e85d00] transition-colors duration-300 transform translate-y-[-2px] md:translate-y-[-4px]"
          >
            <Instagram size={22} strokeWidth={1.5} className="md:w-7 md:h-7" />
          </a>
        </div>

        {/* Central Portfolio Text with Rotating Smiley - Absolutely Centered */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <h1 className="font-courier text-6xl md:text-[10vw] text-white leading-none tracking-tighter flex items-center justify-center gap-1 md:gap-2">
              <span key="char-p">P</span>
              <span key="char-o1">O</span>
              <span key="char-r">R</span>
              <span key="char-t">T</span>
              <span key="char-f">F</span>
              <motion.div 
                key="smiley"
                className="w-[0.8em] h-[0.8em] md:w-[0.9em] md:h-[0.9em] cursor-pointer"
                style={{ rotate: rotation }}
                onMouseEnter={() => setIsSmileyHovered(true)}
                onMouseLeave={() => setIsSmileyHovered(false)}
              >
                <img 
                  src="https://image2url.com/r2/default/images/1772634115332-c96dea10-83db-4927-9bb1-2dda473c220e.png" 
                  alt="Smile"
                  className="w-full h-full object-contain brightness-0 invert"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <span key="char-l">L</span>
              <span key="char-i">I</span>
              <span key="char-o2">O</span>
            </h1>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-1 md:mt-2"
            >
              <span className="font-mono text-[20px] tracking-[0.3em]" style={{ color: '#395C84' }}>
                你好！
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Branding - Centered */}
        <div className="w-full px-8 md:px-12 flex flex-col items-center justify-center z-10">
          <div className="flex flex-col items-center text-center">
            <h2 className="font-mono text-xl md:text-2xl tracking-tight mb-1" style={{ color: '#395C84', fontWeight: 200 }}>
              Rayray Peng
            </h2>
            <p className="font-mono italic text-xs md:text-sm opacity-80" style={{ color: '#395C84', fontWeight: 200 }}>
              Visual & Concept Designer
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
