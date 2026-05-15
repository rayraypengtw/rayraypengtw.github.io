import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useInView, useMotionValue } from 'motion/react';
import { Instagram } from 'lucide-react';
import { THEME_COLORS, ABOUT_CONTENT, LEVEL3_ASSETS, CONTACT_INFO } from '../constants';
import { SubPageCover } from './SubPageCover';

interface AboutProps {
  onHome?: () => void;
  onLogoProgress?: (progress: number) => void;
}

export const About: React.FC<AboutProps> = ({ onHome, onLogoProgress }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const aboutContentRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const isArrowInView = useInView(arrowRef, { once: true, amount: 0.5 });
  const [isTypewriterDone, setIsTypewriterDone] = React.useState(false);
  
  const { scrollYProgress: containerScroll, scrollY } = useScroll({
    container: containerRef,
  });

  const { scrollYProgress: contentScrollProgress } = useScroll({
    container: containerRef,
    target: contentRef,
    offset: ["start end", "start start"]
  });

  const { scrollYProgress: articleScrollProgress } = useScroll({
    container: containerRef,
    target: aboutContentRef,
    offset: ["start 65%", "end end"]
  });

  // Background fades in as we approach the content section
  const bgOpacity = useTransform(contentScrollProgress, [0, 0.6], [0, 1]);
  
  // Synchronize logo progress with background opacity
  useMotionValueEvent(bgOpacity, "change", (latest) => {
    if (onLogoProgress) {
      if (window.innerWidth >= 768 && scrollY.get() <= 50) {
        onLogoProgress(0);
      } else {
        onLogoProgress(latest);
      }
    }
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (onLogoProgress) {
      if (window.innerWidth >= 768) {
        if (latest <= 50) {
          onLogoProgress(0);
        } else {
          onLogoProgress(bgOpacity.get());
        }
      }
    }
  });

  // Force initial state
  useEffect(() => {
    if (onLogoProgress) onLogoProgress(0);
    return () => {
      if (onLogoProgress) onLogoProgress(0);
    };
  }, [onLogoProgress]);

  // Content layer starts appearing and sliding up after 20% progress
  const contentOpacity = useTransform(contentScrollProgress, [0.2, 0.8], [0, 1]);
  const contentY = useTransform(contentScrollProgress, [0.2, 0.8], [40, 0]);
  
  const pointerEvents = useTransform(contentScrollProgress, (v) => v > 0.6 ? 'auto' : 'none');

  return (
    <div 
      ref={containerRef} 
      className="h-full w-full overflow-y-auto scrollable-content bg-zinc-950 no-scrollbar relative"
    >
      {/* Fixed Background Layer - Fades in over the cover */}
      <motion.div 
        style={{ 
          opacity: bgOpacity,
          backgroundColor: '#f8f5f0',
        }}
        className="fixed inset-0 z-20 pointer-events-none"
      >
        {/* Grid Pattern Background */}
        <div 
          className="absolute inset-0 opacity-100"
          style={{
            backgroundImage: `
              linear-gradient(to right, #e8e3dc 1px, transparent 1px),
              linear-gradient(to bottom, #e8e3dc 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      </motion.div>

      {/* Cover Section - Sticky */}
      <div className="sticky top-0 h-[100dvh] w-full z-10 portrait:static">
        <SubPageCover 
          title={LEVEL3_ASSETS.about.title}
          subtitle={LEVEL3_ASSETS.about.subtitle}
          bgImage={LEVEL3_ASSETS.about.coverBg}
          bottomLeftText=""
          arrowRightText="更多關於我"
          onHomeClick={onHome}
          onTypewriterComplete={() => setIsTypewriterDone(true)}
          containerRef={containerRef}
          portraitFullHeight={true}
        />
      </div>

      {/* Content Section - Zine Style Redesign */}
      <motion.div 
        id="content-section-landscape"
        ref={contentRef}
        style={{ 
          opacity: contentOpacity,
          y: contentY,
          pointerEvents: pointerEvents
        }}
        className="relative z-30 portrait:!opacity-100 portrait:!translate-y-0 portrait:!pointer-events-auto min-h-[100dvh] w-full flex flex-col pt-32 pb-20 pl-24 md:pl-48 pr-6 md:pr-12 lg:pr-24 text-[#050505] portrait:px-8 portrait:items-center portrait:text-center overflow-hidden"
      >
        <div className="max-w-4xl w-full" ref={aboutContentRef}>
          
          {/* Header Area */}
          <div className="mb-24 flex items-baseline gap-4 portrait:justify-center">
            <h2 className="font-courier text-4xl md:text-6xl tracking-tighter portrait:text-3xl">
              [ ABOUT ME ]
            </h2>
            <span className="font-handwritten text-[#e85d00] text-xl md:text-2xl">
              關於我
            </span>
          </div>

          {/* Chinese Content Section */}
          <div className="mb-24 w-full">
            <p className="font-serif text-lg md:text-xl leading-[1.8] text-justify space-y-6 break-words w-full">
              你好！我是<span className="text-[#e85d00] font-bold">睿，千禧年生，新竹人。</span>
              <br /><br />
              很開心能以此種形式認識你。
              <br /><br />
              用一句話形容自己的話，我覺得我是個被<span className="text-[#e85d00] font-bold">自由</span>綁架的人（經常讓家母頭痛不已），面對太多選擇我會徬徨，卻又不願被他人決定人生路線，是一個一直在糾結但又樂此不疲的人。
              <br /><br />
              最近喜歡嘗試把<span className="text-[#e85d00] font-bold">藝術當簡單的語言</span>與他人溝通，將藝術轉化為<span className="text-[#e85d00] font-bold">對話的橋樑</span>是一件很有趣的事！就算是同一個物件，你看和我看得到的感想也不盡相同，這就是人類的有趣之處，不是嗎？
            </p>
          </div>

          {/* Photo Section - Offset & Adjusted */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mb-24 relative flex justify-start portrait:justify-center w-full"
          >
            <div className="relative">
              {/* Photo - Clean, No border, No rotation */}
              <div className="relative z-10 w-64 md:w-96 portrait:w-full portrait:max-w-[280px]">
                <img 
                  src={LEVEL3_ASSETS.about.profilePhoto} 
                  alt="Rayray Profile" 
                  className="w-full h-auto block grayscale-[0.05] hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Handwritten Note + Arrow - Animated Drawing on Scroll */}
              <motion.div 
                ref={arrowRef}
                initial={{ opacity: 0 }}
                animate={isArrowInView ? { opacity: 1 } : {}}
                className="absolute top-0 -right-36 md:-right-52 h-full w-64 portrait:w-32 portrait:h-24 portrait:-right-8 portrait:-bottom-8 portrait:top-auto pointer-events-none select-none z-50"
              >
                {/* SVG Arrow with Drawing Animation triggered by Viewport */}
                <svg width="180" height="250" viewBox="0 0 180 250" fill="none" className="text-[#e85d00] drop-shadow-sm overflow-visible" preserveAspectRatio="xMidYMid meet">
                  {/* The Curved Path with Loop */}
                  <motion.path 
                    d="M10,220 C60,220 100,220 100,185 C100,150 45,150 45,185 C45,220 100,220 155,95" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={isArrowInView ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 1.0, ease: "easeInOut" }}
                  />
                  {/* Arrow Head */}
                  <motion.path 
                    d="M135,110 L155,95 L165,115" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={isArrowInView ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 0.3, delay: 1.0, ease: "easeOut" }}
                  />
                </svg>

                {/* Text: me! - Fade in after arrow is drawn in viewport */}
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={isArrowInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: 1.3 }}
                  className="absolute top-16 right-0 portrait:top-4 portrait:right-0 font-script text-4xl md:text-5xl portrait:text-2xl text-[#e85d00] -rotate-6"
                >
                  me!
                </motion.span>
              </motion.div>
            </div>
          </motion.div>

          {/* English Content Section */}
          <div className="mb-24 w-full">
            <p className="font-caveat text-2xl md:text-3xl portrait:text-2xl leading-[1.6] text-justify portrait:text-center opacity-90 break-words w-full">
              Hi! I'm <span className="text-[#e85d00] font-bold">Rayray Peng</span>, from Taiwan.
              <br /><br />
              BTW, thank you for being here!
              <br /><br />
              For my whole life, I’ve tried to embrace freedom — it’s hard, but I want so much to prove myself. Creating things is where I feel most alive; art lets me communicate in such a wonderful way that speaking never quite does, without the awkwardness I always carry. xd
            </p>
          </div>
        </div>
      </motion.div>

      {/* Full Width Footer - Horizontally Aligned and Centered */}
      <motion.div 
        style={{ 
          opacity: contentOpacity,
          y: contentY,
          pointerEvents: pointerEvents
        }}
        className="relative z-30 portrait:z-auto portrait:!opacity-100 portrait:!translate-y-0 portrait:!pointer-events-auto w-full max-w-6xl mx-auto px-6 md:px-12 pb-32 text-[#050505]"
      >
        <div className="border-t border-black/5 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12 w-full">
            {/* Email */}
            <div className="font-mono text-xs tracking-widest text-[#050505] hover:text-[#e85d00] transition-colors flex-1 text-center md:text-left">
              {CONTACT_INFO.email}
            </div>

            {/* Centered IG Icon */}
            <div className="flex justify-center items-center flex-shrink-0">
              <a 
                href={`https://instagram.com/${CONTACT_INFO.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#050505] hover:text-[#e85d00] transition-colors duration-300"
              >
                <Instagram size={40} strokeWidth={1} />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Vertical Progress Bar UI */}
      <motion.div 
        className="fixed top-0 right-0 h-[100dvh] w-[4px] z-[999] origin-top bg-[#E97040]"
        style={{ scaleY: articleScrollProgress }}
      />
    </div>
  );
};

