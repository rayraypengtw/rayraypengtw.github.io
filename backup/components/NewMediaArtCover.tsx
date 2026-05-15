
import React from 'react';
import { motion } from 'motion/react';

interface NewMediaArtCoverProps {
  title: string;
  subtitle: string;
  bgImage: string;
  logoUrl?: string; 
  tags?: string[]; 
  onHomeClick?: () => void;
  hideBg?: boolean;
  hideLogo?: boolean;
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
}) => {
  return (
    <div className={`relative h-screen w-full overflow-hidden ${hideBg ? '' : 'bg-zinc-950'}`}>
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
            className="w-full h-full object-cover"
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

      {/* Layer 3: New Media ART Logo (Image) */}
      {!hideLogo && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
          className="absolute right-12 bottom-[74px] z-10 cursor-pointer"
          onClick={onHomeClick}
        >
          {logoUrl ? (
            <img 
              src={logoUrl} 
              alt="Logo" 
              className="w-[90vw] md:w-[80vw] h-auto object-contain brightness-0 invert"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex flex-col items-end leading-[0.8] text-white">
              <span className="font-display text-4xl md:text-[6vw] tracking-tighter opacity-50 uppercase">New</span>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-4xl md:text-[6vw] tracking-tighter opacity-50 uppercase">Media</span>
                <span className="font-display font-bold text-6xl md:text-[12vw] tracking-tighter uppercase">ART</span>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Bottom Subtitle - Adjusted position and font size */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="absolute bottom-[24px] right-12 z-20"
      >
        <span className="font-sans font-bold text-white text-[20px] tracking-[0.3em] uppercase">
          {subtitle || "Exploring the essence of things"}
        </span>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 left-12 z-20 flex flex-col items-start gap-4"
      >
        <div className="text-2xl animate-bounce text-white">↓</div>
        <span className="font-mono text-[9px] text-white/60 tracking-[0.5em] uppercase">Scroll</span>
      </motion.div>
    </div>
  );
};
