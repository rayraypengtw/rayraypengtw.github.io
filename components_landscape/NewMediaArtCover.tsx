
import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface NewMediaArtCoverProps {
  title: string;
  subtitle: string;
  bgImage: string;
  logoUrl?: string; 
  tags?: string[]; 
  onHomeClick?: () => void;
  hideBg?: boolean;
  hideLogo?: boolean;
  containerRef?: React.RefObject<HTMLDivElement | null>;
}

export const NewMediaArtCover: React.FC<NewMediaArtCoverProps> = ({
  title,
  subtitle,
  bgImage,
  logoUrl,
  tags = [],
  onHomeClick,
  hideBg = false,
  hideLogo = false,
  containerRef,
}) => {
  return (
    <div className={`relative h-[100dvh] w-full overflow-hidden ${hideBg ? '' : 'bg-zinc-950'}`}>
      {/* Layer 1: Background Image */}
      {!hideBg && (
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={bgImage} 
            alt="Background" 
            className="w-full h-full object-cover portrait:object-right"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      )}

      {/* Layer 2: Orange Box with Text */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20"
      >
        <div className="bg-[#E97040] p-4 md:p-6 shadow-2xl w-[200px]">
          <ul className="font-sans text-xs md:text-sm text-white space-y-2 tracking-wider font-medium pl-0 -ml-[6px]">
            {tags.map((tag, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Layer 3: Logo and Subtitle Wrapper */}
      {!hideLogo && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
          className="absolute right-12 bottom-[24px] z-10 portrait:right-auto portrait:left-1/2 portrait:-translate-x-1/2 portrait:bottom-[150px] flex flex-col items-end portrait:items-center portrait:w-fit"
        >
          <div className="cursor-pointer" onClick={onHomeClick}>
            {logoUrl ? (
              <img 
                src={logoUrl} 
                alt="Logo" 
                className="w-[90vw] md:w-[80vw] portrait:w-[66vw] portrait:max-w-[66vw] h-auto object-contain brightness-0 invert mb-2"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex flex-col items-end leading-[0.8] text-white mb-2 portrait:items-center">
                <span className="font-display text-4xl md:text-[6vw] portrait:text-3xl tracking-tighter opacity-50 uppercase">New</span>
                <div className="flex flex-col portrait:items-center lg:flex-row items-baseline gap-1 lg:gap-4">
                  <span className="font-display text-4xl md:text-[6vw] portrait:text-3xl tracking-tighter opacity-50 uppercase">Media</span>
                  <span className="font-display font-bold text-6xl md:text-[12vw] portrait:text-5xl tracking-tighter uppercase">ART</span>
                </div>
              </div>
            )}
          </div>
          <span className="font-sans font-bold text-white text-[20px] portrait:text-[10px] tracking-widest uppercase portrait:w-[66vw] portrait:max-w-[66vw] portrait:text-center portrait:leading-tight">
            {subtitle || "Exploring the essence of things"}
          </span>
        </motion.div>
      )}

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="absolute bottom-12 left-12 portrait:left-1/2 portrait:-translate-x-1/2 portrait:bottom-[max(env(safe-area-inset-bottom,0px)+3rem,4rem)] z-20 flex flex-col items-center pointer-events-auto mix-blend-difference"
      >
        <motion.button
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          onClick={() => {
            if (containerRef && containerRef.current) {
              containerRef.current.scrollTo({ top: containerRef.current.clientHeight, behavior: 'smooth' });
            } else {
              const el = document.getElementById('content-section-landscape');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
              }
            }
          }}
          className="relative text-white border-2 border-white/80 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-300 shadow-lg backdrop-blur-md bg-white/10"
        >
          {/* Invisible larger hit area to ensure inside and outside clicks both work seamlessly */}
          <div className="absolute inset-[-15px]" />
          <ChevronDown size={40} strokeWidth={2.5} className="pointer-events-none" />
        </motion.button>
      </motion.div>
    </div>
  );
};
