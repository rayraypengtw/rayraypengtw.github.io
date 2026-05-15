import React, { useRef } from 'react';
import { motion, useTransform, useScroll } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Typewriter } from './Typewriter';

interface SubPageCoverProps {
  title: string;
  subtitle: string;
  bgImage: string;
  bgVideo?: string;
  bottomLeftText?: string;
  bottomRightText?: string;
  arrowRightText?: string;
  onHomeClick?: () => void;
  onTypewriterComplete?: () => void;
  containerRef?: React.RefObject<HTMLDivElement | null>;
  portraitFullHeight?: boolean;
}

export const SubPageCover: React.FC<SubPageCoverProps> = ({
  title,
  subtitle,
  bgImage,
  bgVideo,
  bottomLeftText = "",
  bottomRightText,
  arrowRightText,
  onHomeClick,
  onTypewriterComplete,
  containerRef,
  portraitFullHeight = false
}) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = React.useState(false);
  const [isImageLoaded, setIsImageLoaded] = React.useState(false);
  
  // If containerRef is provided, use it to track scroll. 
  // Otherwise, fallback to a motion value of 0.
  const { scrollYProgress } = useScroll({
    container: containerRef || undefined,
    target: targetRef,
    offset: ["start start", "end start"]
  });

  // Parallax and fade effects based on scroll
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <div ref={targetRef} className={`relative h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center bg-zinc-950 ${portraitFullHeight ? '' : 'portrait:h-[50dvh]'}`}>
      {/* Background Section */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0 bg-black"
      >
        {bgVideo ? (
          <>
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onPlaying={() => setIsVideoLoaded(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
            >
              <source src={bgVideo} type="video/mp4" />
            </video>
            
            <motion.div 
              initial={{ opacity: 1 }}
              animate={{ opacity: isVideoLoaded ? 0 : 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center"
            >
              <motion.div
                animate={{ backgroundColor: ['rgba(245,245,245,0.7)', 'rgba(235,235,235,0.9)', 'rgba(245,245,245,0.7)'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full backdrop-blur-[2px]"
              />
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-20 font-mono text-[10px] md:text-[11px] text-[#E97040] tracking-[0.4em]"
              >
                [ LOADING ]
              </motion.div>
            </motion.div>
          </>
        ) : (
          <>
            <motion.img 
              src={bgImage} 
              alt="Cover Background" 
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: isImageLoaded ? 1 : 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              referrerPolicy="no-referrer"
              onLoad={() => setIsImageLoaded(true)}
            />
            
            <motion.div 
              initial={{ opacity: 1 }}
              animate={{ opacity: isImageLoaded ? 0 : 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center"
            >
              <motion.div
                animate={{ backgroundColor: ['rgba(245,245,245,0.7)', 'rgba(235,235,235,0.9)', 'rgba(245,245,245,0.7)'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full backdrop-blur-[2px]"
              />
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-20 font-mono text-[10px] md:text-[11px] text-[#E97040] tracking-[0.4em]"
              >
                [ LOADING ]
              </motion.div>
            </motion.div>
          </>
        )}
      </motion.div>

      {/* Central Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-4"
      >
        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-courier text-5xl md:text-8xl text-white mb-4 tracking-tight"
          style={{ fontWeight: 100 }}
        >
          <Typewriter 
            text={title} 
            delay={120} 
            pauseIndex={Math.floor(title.length * 0.7)} 
            pauseDuration={600}
            backtrackCount={2}
            onComplete={onTypewriterComplete}
          />
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 1.5 }}
          className="font-serif text-sm md:text-base text-white/80 tracking-[0.3em]"
        >
          {subtitle}
        </motion.p>
      </motion.div>

      {/* Bottom Labels */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-12 left-0 w-full px-12 flex justify-between items-end z-10 pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex items-center pointer-events-auto portrait:absolute portrait:left-8 mix-blend-difference"
        >
          <motion.div 
            animate={{ y: [0, 30, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center"
          >
            <motion.button
              onClick={() => {
                const el = document.getElementById('content-section-portrait');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else if (containerRef && containerRef.current) {
                  containerRef.current.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
                }
              }}
              className="portrait:-translate-x-1 relative text-white border-2 border-white/80 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-300 shadow-lg backdrop-blur-md bg-white/10"
            >
              {/* Invisible larger hit area to ensure inside and outside clicks both work seamlessly */}
              <div className="absolute inset-[-15px]" />
              <ChevronDown size={40} strokeWidth={2.5} className="pointer-events-none" />
            </motion.button>
            
            {arrowRightText && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="ml-6 pointer-events-none flex items-center h-10"
              >
                <span className="font-sans font-medium text-sm md:text-base text-white/90 tracking-[0.2em] portrait:tracking-[0.3em]">
                  {arrowRightText}
                </span>
              </motion.div>
            )}
          </motion.div>
        </motion.div>

        {bottomRightText && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="pointer-events-auto"
          >
            <span className="font-mono text-[10px] md:text-xs text-white uppercase tracking-widest">
              {bottomRightText}
            </span>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
