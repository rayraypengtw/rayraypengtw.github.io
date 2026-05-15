import React, { useState } from 'react';
import { motion, useAnimationFrame, useMotionValue } from 'motion/react';
import { Instagram, ChevronDown } from 'lucide-react';
import { SectionId } from '../types';
import { LEVEL3_ASSETS, CONTACT_INFO, BACK_HOME_LOGO } from '../constants';

interface HeroProps {
  onNavigate?: (id: SectionId) => void;
}

// Hero Section Component
export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [isSmileyHovered, setIsSmileyHovered] = useState(false);
  const [carouselRot, setCarouselRot] = useState(0);
  const rotation = useMotionValue(0);

  // Smooth continuous rotation logic
  useAnimationFrame((_t, delta) => {
    const currentRotation = rotation.get();
    // Normal speed: 8s per rev (45 deg/s) -> 0.045 deg/ms
    // Fast speed: 0.8s per rev (450 deg/s) -> 0.45 deg/ms
    const speed = isSmileyHovered ? 0.45 : 0.045; 
    rotation.set((currentRotation + delta * speed) % 360);
    setCarouselRot((_t / 12000) * 360);
  });
  
  // 使用最新的天空底圖網址，確保 Level 2 視覺正確
  const desktopBg = "https://emily89717.github.io/Hero_DesktopBg.jpg"; 
  const mobileBg = "https://emily89717.github.io/Hero_MobileBg.jpg";

  const navLinks = [
    { id: SectionId.ABOUT, label: 'About', subLabel: '關於我' },
    { id: SectionId.GALLERY_1, label: 'Projects', subLabel: '媒體設計 / 公共藝術' },
    { id: SectionId.PHOTOGRAPHY, label: 'Photography', subLabel: '攝影' },
    { id: SectionId.CV, label: 'Resume', subLabel: '履歷' },
  ];

  return (
    <div className="relative h-full w-full p-1 md:p-2 portrait:p-0 bg-white overflow-hidden box-border">
      <div className="relative h-full w-full rounded-[40px] md:rounded-[60px] portrait:rounded-none overflow-hidden flex flex-col items-center justify-between pt-6 md:pt-10 pb-12 md:pb-16 border border-white/50 portrait:border-none">
        
        {/* Background Image - Optimized for performance */}
        <div className="absolute inset-0 z-0 font-sans">
          <img 
            src={desktopBg} 
            alt="Hero Background" 
            className="w-full h-full object-cover hidden landscape:block"
            referrerPolicy="no-referrer"
            loading="eager"
          />
          <img 
            src={mobileBg}
            alt="Hero Background Portrait" 
            className="w-full h-full object-cover portrait:block landscape:hidden"
            referrerPolicy="no-referrer"
            loading="eager"
          />
        </div>

        {/* Top Navigation Links - Adjusted for 4 links + IG (Hidden in portrait) */}
        <div className="w-full max-w-7xl px-4 md:px-8 lg:px-12 flex justify-center gap-8 md:gap-14 lg:gap-24 xl:gap-32 items-center z-10 portrait:hidden">
          {navLinks.map((link) => (
            <button 
              key={link.id}
              onClick={() => onNavigate?.(link.id)}
              className="group flex flex-col items-center cursor-pointer transition-colors text-white/90 hover:text-white"
            >
              <span className="font-mono text-lg md:text-2xl lg:text-3xl tracking-tight whitespace-nowrap">{link.label}</span>
              <span className="font-mono text-[11px] md:text-[14px] lg:text-[16px] opacity-80 group-hover:opacity-100 transition-opacity mt-1 lg:mt-2 whitespace-nowrap">
                {link.subLabel}
              </span>
            </button>
          ))}
          
          {/* Instagram Icon next to Resume */}
          <a 
            href={`https://instagram.com/${CONTACT_INFO.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/90 hover:text-[#e85d00] cursor-pointer transition-colors duration-300 transform translate-y-[-2px] md:translate-y-[-4px] lg:translate-y-[-6px]"
          >
            <Instagram size={22} strokeWidth={1.5} className="md:w-7 md:h-7 lg:w-9 lg:h-9" />
          </a>
        </div>

        {/* Central Portfolio Text with Rotating Smiley - Three lines, top-left aligned */}
        <div className="absolute top-[94px] left-6 md:top-[110px] md:left-12 z-10 flex flex-col items-start portrait:block hidden">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-start text-left"
          >
            <h1 className="font-courier text-white tracking-tighter flex flex-col items-start" style={{ fontSize: 'clamp(7rem, 30vw, 12rem)', lineHeight: 0.9 }}>
              <div className="flex">PORT</div>
              <div className="flex items-center">
                F
                <motion.div 
                  className="inline-block w-[0.8em] h-[0.8em] ml-1 cursor-pointer"
                  style={{ rotate: rotation }}
                  onMouseEnter={() => setIsSmileyHovered(true)}
                  onMouseLeave={() => setIsSmileyHovered(false)}
                >
                  <img 
                    src="https://emily89717.github.io/Logo.png" 
                    alt="Smile"
                    className="w-full h-full object-contain brightness-0 invert"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
              <div className="flex">LIO</div>
            </h1>
          </motion.div>
        </div>

        {/* Bottom Branding - Portrait */}
        <div className="absolute bottom-12 left-0 w-full flex-col items-center text-center z-10 hidden portrait:flex">
          <h2 className="font-courier text-[28px] tracking-[0.2em] mb-2" style={{ color: '#395C84', fontWeight: 600 }}>
            Rayray Peng
          </h2>
          <p className="font-courier italic text-[16px] opacity-70" style={{ color: '#395C84', fontWeight: 200 }}>
            Visual & Concept Designer
          </p>
        </div>

        {/* Bottom Branding - Centered (Hidden in portrait) */}
        <div className="w-full px-8 md:px-12 flex flex-col items-center justify-center z-10 portrait:hidden landscape:flex">
          <div className="flex flex-col items-center text-center">
            <h2 className="font-mono text-xl md:text-2xl lg:text-3xl tracking-tight mb-1" style={{ color: '#395C84', fontWeight: 200 }}>
              Rayray Peng
            </h2>
            <p className="font-mono italic text-xs md:text-sm lg:text-base opacity-80" style={{ color: '#395C84', fontWeight: 200 }}>
              Visual & Concept Designer
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
