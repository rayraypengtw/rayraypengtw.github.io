import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useInView } from 'motion/react';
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
  const arrowRef = useRef<HTMLDivElement>(null);
  const isArrowInView = useInView(arrowRef, { once: true, amount: 0.5 });
  const [isTypewriterDone, setIsTypewriterDone] = React.useState(false);
  
  const { scrollYProgress: containerScroll } = useScroll({
    container: containerRef,
  });

  const { scrollYProgress: contentScrollProgress } = useScroll({
    container: containerRef,
    target: contentRef,
    offset: ["start end", "start start"]
  });

  // Background fades in as we approach the content section
  const bgOpacity = useTransform(contentScrollProgress, [0, 0.6], [0, 1]);
  
  // Synchronize logo progress with background opacity
  useMotionValueEvent(bgOpacity, "change", (latest) => {
    if (onLogoProgress) {
      onLogoProgress(latest);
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
      <div className="sticky top-0 h-screen w-full z-10">
        <SubPageCover 
          title={LEVEL3_ASSETS.about.title}
          subtitle={LEVEL3_ASSETS.about.subtitle}
          bgImage={LEVEL3_ASSETS.about.coverBg}
          bottomLeftText="↓ 下滑捲動"
          bottomRightText="更多關於我"
          onHomeClick={onHome}
          onTypewriterComplete={() => setIsTypewriterDone(true)}
          containerRef={containerRef}
        />
      </div>

      {/* Content Section - Zine Style Redesign */}
      <motion.div 
        ref={contentRef}
        style={{ 
          opacity: contentOpacity,
          y: contentY,
          pointerEvents: pointerEvents
        }}
        className="relative z-30 min-h-screen w-full flex flex-col pt-32 pb-40 pl-24 md:pl-48 pr-6 md:pr-12 lg:pr-24 text-[#050505]"
      >
        <div className="max-w-4xl">
          
          {/* Header Area */}
          <div className="mb-24 flex items-baseline gap-4">
            <h2 className="font-courier text-4xl md:text-6xl tracking-tighter">
              [ ABOUT ME ]
            </h2>
            <span className="font-handwritten text-[#e85d00] text-xl md:text-2xl">
              關於我
            </span>
          </div>

          {/* Chinese Content Section */}
          <div className="mb-24">
            <p className="font-serif text-lg md:text-xl leading-[1.8] text-justify space-y-6">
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
            className="mb-40 relative flex justify-start"
          >
            <div className="relative">
              {/* Photo - Clean, No border, No rotation */}
              <div className="relative z-10 w-72 md:w-96">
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
                className="absolute top-0 -right-36 md:-right-52 h-full w-64 pointer-events-none select-none z-50"
              >
                {/* SVG Arrow with Drawing Animation triggered by Viewport */}
                <svg width="180" height="250" viewBox="0 0 180 250" fill="none" className="text-[#e85d00] drop-shadow-sm overflow-visible">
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
                  className="absolute top-16 right-0 font-script text-4xl md:text-5xl text-[#e85d00] -rotate-6"
                >
                  me!
                </motion.span>
              </motion.div>
            </div>
          </motion.div>

          {/* English Content Section */}
          <div className="mb-24">
            <p className="font-sans text-base md:text-lg leading-[1.8] text-justify opacity-80">
              Hi! I'm <span className="text-[#e85d00] font-medium">Rayray Peng</span>, from Taiwan.
              <br /><br />
              BTW, thank you for being here!
              <br /><br />
              For my whole life, I've tried to embrace <span className="text-[#e85d00] font-medium">freedom</span>. It's hard, but I want to prove myself so much. I enjoy creating stuff a lot. 
              Using <span className="text-[#e85d00] font-medium">art to communicate</span> is such a wonderful thing; I don't even have to be awkward when speaking like I always am. xd
            </p>
          </div>

          {/* Footer - IG Icon */}
          <div className="mt-32 border-t border-black/5 pt-12 pb-32 flex flex-col items-center justify-center w-full">
            <a 
              href={`https://instagram.com/${CONTACT_INFO.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:text-[#e85d00] transition-colors duration-300 flex items-center justify-center"
            >
              <Instagram size={40} strokeWidth={1} />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
