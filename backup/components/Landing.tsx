import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'motion/react';
import { MousePointer2, ChevronDown } from 'lucide-react';
import { ARTIST_NAME, HERO_CONTENT } from '../constants';

export const Landing: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Use progress of scroll within the container for animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload Level 2 Background image for seamless transition
  useEffect(() => {
    const desktopBg = "https://image2url.com/r2/default/images/1774171774256-d199ec00-33bd-4e88-90a6-cdcbbd9140dd.jpg";
    const img = new Image();
    img.src = desktopBg;
  }, []);

  // Opacity for elements throughout scroll
  const initialOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const textScale = useTransform(smoothProgress, [0, 0.3], [1, 0.8]);
  const scrollPromptOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);
  
  // Title animations
  const titleX = useTransform(smoothProgress, [0, 0.5], [0, -100]);
  const secondaryTitleX = useTransform(smoothProgress, [0, 0.5], [0, 100]);

  // Background overlay darkening
  const overlayOpacity = useTransform(smoothProgress, [0.3, 0.6], [0, 1]);

  return (
    <div ref={containerRef} className="h-[250vh] w-full relative bg-zinc-950">
      {/* Fixed Sticky Container for Content */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Deep Abstract Background Visual */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/20 to-zinc-950 z-10" />
          <motion.div 
            style={{ opacity: initialOpacity }}
            className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/20 via-zinc-950 to-zinc-950"
          />
        </div>

        {/* Dynamic Darkening Overlay as we transition to Hero */}
        <motion.div 
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-zinc-950 z-20 pointer-events-none"
        />

        {/* Main Landing Content */}
        <div className="relative z-30 w-full max-w-7xl px-8 flex flex-col items-center select-none">
          
          {/* Top Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            style={{ opacity: initialOpacity }}
            className="mb-12"
          >
            <span className="font-mono text-[10px] md:text-[12px] tracking-[0.5em] text-zinc-500 uppercase">
              // Creative Portfolio 0202
            </span>
          </motion.div>

          {/* Large Stylized Name */}
          <div className="relative flex flex-col items-center">
            <motion.h2 
              style={{ x: titleX, scale: textScale, opacity: initialOpacity }}
              className="font-display text-[15vw] md:text-[18vw] leading-[0.8] tracking-tighter text-white antialiased"
            >
              {ARTIST_NAME.split(' ')[0]}
            </motion.h2>
            
            <motion.h2 
              style={{ x: secondaryTitleX, scale: textScale, opacity: initialOpacity }}
              className="font-display text-[15vw] md:text-[18vw] leading-[0.8] tracking-tighter text-outline antialiased -mt-4 md:-mt-8"
              style={{ 
                WebkitTextStroke: '1px rgba(255, 255, 255, 0.4)',
                color: 'transparent'
              }}
            >
              {ARTIST_NAME.split(' ')[1]}
            </motion.h2>
          </div>

          {/* Description Snippet */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1.5 }}
            style={{ opacity: initialOpacity }}
            className="mt-16 md:mt-24 max-w-md text-center space-y-6"
          >
            <p className="font-courier text-zinc-400 text-sm md:text-base leading-relaxed tracking-tight">
              Exploring the intersection of visual narratives and digital practice through intentional design.
            </p>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            style={{ opacity: scrollPromptOpacity }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="font-mono text-[10px] tracking-[0.4em] text-zinc-600 uppercase vertical-text">
              SCROLL TO ENTER
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="text-zinc-600" size={20} />
            </motion.div>
          </motion.div>
        </div>

        {/* Subtle Decorative Elements (Parallax) */}
        <motion.div 
          style={{ opacity: initialOpacity, y: titleX }}
          className="absolute top-24 left-24 w-px h-32 bg-zinc-800 hidden lg:block"
        />
        <motion.div 
          style={{ opacity: initialOpacity, y: secondaryTitleX }}
          className="absolute bottom-24 right-24 w-px h-32 bg-zinc-800 hidden lg:block"
        />

      </div>

      {/* Spacing to allow for scroll behavior */}
      <div className="h-[150vh] pointer-events-none" />
    </div>
  );
};
