import React, { useRef } from 'react';
import { motion, useTransform, useScroll } from 'motion/react';
import { Typewriter } from './Typewriter';

interface SubPageCoverProps {
  title: string;
  subtitle: string;
  bgImage: string;
  bgVideo?: string;
  bottomLeftText?: string;
  bottomRightText?: string;
  onHomeClick?: () => void;
  onTypewriterComplete?: () => void;
  containerRef?: React.RefObject<HTMLDivElement | null>;
}

export const SubPageCover: React.FC<SubPageCoverProps> = ({
  title,
  subtitle,
  bgImage,
  bgVideo,
  bottomLeftText = "↓ 下滑捲動",
  bottomRightText = "更多關於我的",
  onHomeClick,
  onTypewriterComplete,
  containerRef
}) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = React.useState(false);
  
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
    <div ref={targetRef} className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-zinc-950">
      {/* Background Section */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0 bg-[#fdfdfd]"
      >
        {/* Grid Pattern Background - Bottom layer */}
        <div 
          className="absolute inset-0 opacity-[0.4] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, #e8e8e8 1px, transparent 1px),
              linear-gradient(to bottom, #e8e8e8 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />

        {bgVideo ? (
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
        ) : (
          <img 
            src={bgImage} 
            alt="Cover Background" 
            className="absolute inset-0 w-full h-full object-cover opacity-100"
            referrerPolicy="no-referrer"
          />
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
        className="absolute bottom-8 left-0 w-full px-8 md:px-12 flex justify-between items-end z-10"
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex items-center gap-2"
        >
          <span className="font-mono text-[10px] md:text-xs text-white uppercase tracking-widest">
            {bottomLeftText}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <span className="font-mono text-[10px] md:text-xs text-white uppercase tracking-widest">
            {bottomRightText}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};
