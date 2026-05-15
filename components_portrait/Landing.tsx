import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface LandingProps {
  onNext?: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onNext }) => {
  const [isExplodedHovered, setIsExplodedHovered] = useState(false);

  // Preload Hero background image for smoother transition to Level 2
  useEffect(() => {
    const heroBg = "https://emily89717.github.io/Hero_DesktopBg.jpg";
    const img = new Image();
    img.src = heroBg;
  }, []);

  const topLeftLines = [
    "I made things",
    "outta my mind",
    "before it"
  ];

  return (
    <div className="h-full w-full flex flex-col relative overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* Mobile Background (Vertical) */}
        <img 
          src="https://emily89717.github.io/Landing_MobileBg.jpg" 
          alt="Landing Background Mobile" 
          className="w-full h-full object-cover opacity-100 md:hidden"
          referrerPolicy="no-referrer"
        />
        {/* Desktop Background (Horizontal) */}
        <img 
          src="https://emily89717.github.io/Landing_DesktopBg.jpg" 
          alt="Landing Background Desktop" 
          className="w-full h-full object-cover object-center opacity-100 hidden md:block"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Top Left Text - Multi-line with Background Boxes */}
      <div className="absolute top-12 left-12 z-20 flex flex-col items-start gap-3">
        {topLeftLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            className="group cursor-default"
          >
            <span className="font-courier text-3xl md:text-5xl text-white tracking-tight transition-all duration-300 bg-black/40 group-hover:bg-[#e85d00] group-hover:text-white px-4 py-1 inline-block">
              {line}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom Content - "exploded!" and Scroll Arrow vertically stacked */}
      <div className="absolute inset-x-6 bottom-6 portrait:bottom-[max(env(safe-area-inset-bottom,0px)+1.5rem,1.5rem)] z-20 flex flex-col pointer-events-none">
        
        {/* "exploded!" with Scattering Effect */}
        <motion.div 
          className="relative self-end mb-4 cursor-default pointer-events-auto"
          onMouseEnter={() => setIsExplodedHovered(true)}
          onMouseLeave={() => setIsExplodedHovered(false)}
        >
          <h1 className="font-serif italic text-7xl md:text-[10vw] text-white leading-none tracking-tighter drop-shadow-lg flex items-center">
            {"exploded!".split("").map((char, i) => {
              // Define specific scatter patterns for each letter to make it look like a real explosion
              // Reduced scatter values to lower the "floating rate"
              const scatter = [
                { x: -15, y: -10, r: -15 }, // e
                { x: -8, y: -18, r: 10 },   // x
                { x: -5, y: -8, r: -5 },    // p
                { x: 3, y: -12, r: 12 },    // l
                { x: 0, y: 0, r: 0 },       // o (center)
                { x: 8, y: -10, r: -8 },    // d
                { x: 15, y: -5, r: 15 },    // e
                { x: 5, y: 8, r: -10 },     // d
                { x: 12, y: 5, r: 8 },      // !
              ][i];

              return (
                <motion.span
                  key={i}
                  animate={{ 
                    x: isExplodedHovered ? scatter.x : 0,
                    y: isExplodedHovered ? scatter.y : 0,
                    rotate: isExplodedHovered ? scatter.r : 0,
                    scale: isExplodedHovered ? 1.1 : 1,
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 15,
                    delay: isExplodedHovered ? i * 0.01 : 0
                  }}
                  className="relative inline-block"
                >
                  {char === 'o' ? (
                    <span className="relative inline-flex items-center justify-center leading-none">
                      o
                      {/* Spark - Centered in the 'o' to fix the "bottom left" issue */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <motion.div
                          animate={{ 
                            scale: isExplodedHovered ? 2.07 : 1.15,
                            filter: isExplodedHovered ? "blur(2px)" : "blur(0px)"
                          }}
                          transition={{ 
                            type: "spring", 
                            stiffness: 500, 
                            damping: 15 
                          }}
                          className="text-2xl md:text-5xl flex items-center justify-center origin-center leading-none translate-y-[8px] -translate-x-[5px]"
                        >
                          <span className="text-[#E97040] drop-shadow-[0_0_20px_rgba(233,112,64,0.9)] leading-none select-none">💥</span>
                        </motion.div>
                      </div>
                    </span>
                  ) : char}
                </motion.span>
              );
            })}
          </h1>
        </motion.div>

        {/* Scroll Indicator - Center Bottom */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="self-center cursor-pointer pointer-events-auto"
          onClick={onNext}
        >
          <motion.div
            animate={{ y: [0, 30, 0] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] border-2 border-transparent rounded-full hover:border-white/40 backdrop-blur-sm transition-all"
          >
            <ChevronDown size={64} strokeWidth={2.5} />
          </motion.div>
        </motion.div>
      </div>


    </div>
  );
};
