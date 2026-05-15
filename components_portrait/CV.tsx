import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue } from 'motion/react';
import { Instagram } from 'lucide-react';
import { Typewriter } from './Typewriter';
import { LEVEL3_ASSETS, CONTACT_INFO, BACK_HOME_LOGO } from '../constants';
import { SubPageCover } from './SubPageCover';

import { RESUME_DATA } from '../resumeData';

interface CVProps {
  onHome?: () => void;
  onLogoProgress?: (progress: number) => void;
}

export const CV: React.FC<CVProps> = ({ onHome, onLogoProgress }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isTypewriterDone, setIsTypewriterDone] = React.useState(false);
  
  const { scrollYProgress: containerScroll, scrollY } = useScroll({
    container: containerRef,
  });

  const { scrollYProgress: contentScrollProgress } = useScroll({
    container: containerRef,
    target: contentRef,
    offset: ["start end", "start start"]
  });

  const cvContentRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: articleScrollProgress } = useScroll({
    container: containerRef,
    target: cvContentRef,
    offset: ["start 65%", "end end"]
  });

  // Background fades in as we approach the content section
  const bgOpacity = useTransform(contentScrollProgress, [0, 0.6], [0, 1]);

  // Synchronize logo progress with background opacity for a smooth transition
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

  // Initial state
  useEffect(() => {
    if (onLogoProgress) onLogoProgress(0);
    return () => {
      if (onLogoProgress) onLogoProgress(0);
    };
  }, [onLogoProgress]);

  const contentOpacity = useTransform(contentScrollProgress, [0.1, 0.5], [0, 1]);
  const headerOpacity = useTransform(contentScrollProgress, [0, 0.2], [0, 1]);
  const contentY = useTransform(contentScrollProgress, [0.1, 0.5], [30, 0]);
  const pointerEvents = useTransform(contentScrollProgress, (v) => v > 0.6 ? 'auto' : 'none');

  return (
    <div 
      ref={containerRef} 
      className="h-full w-full overflow-y-auto scrollable-content bg-zinc-950 no-scrollbar relative"
    >
      {/* Fixed Background Layer */}
      <motion.div 
        style={{ opacity: bgOpacity }}
        className="fixed inset-0 z-20 pointer-events-none bg-[#ffffff]"
      >
        <div 
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #ebebeb 1px, transparent 1px),
              linear-gradient(to bottom, #ebebeb 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      </motion.div>

      {/* Cover Section */}
      <div className="sticky top-0 h-[100dvh] w-full z-10">
        <SubPageCover 
          title="Resume"
          subtitle={LEVEL3_ASSETS.cv.subtitle}
          bgImage={LEVEL3_ASSETS.cv.coverBg}
          bgVideo="https://emily89717.github.io/CV_BgVideo.mp4"
          bottomLeftText=""
          arrowRightText="更多經歷"
          onHomeClick={onHome}
          onTypewriterComplete={() => setIsTypewriterDone(true)}
          containerRef={containerRef}
          portraitFullHeight={true}
        />
      </div>

      {/* Content Section (Zine Style) */}
      <motion.div 
        id="content-section-portrait"
        ref={contentRef}
        style={{ 
          opacity: contentOpacity,
          y: contentY,
          pointerEvents: pointerEvents
        }}
        className="relative z-30 min-h-[100dvh] w-full max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-20 md:pt-40 md:pb-32 font-courier text-[#050505]"
      >
        <div ref={cvContentRef} className="w-full">
          {/* Header - Staggered Name */}
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={isTypewriterDone ? { opacity: 1, y: 0 } : {}}
          style={{ opacity: isTypewriterDone ? undefined : headerOpacity }}
          transition={{ duration: 0.3, ease: "linear" }}
          className="flex flex-col md:flex-row justify-between items-start mb-32 relative"
        >
          <div className="relative">
            <h1 className="text-6xl md:text-8xl font-handwritten tracking-tighter text-[#e85d00] -rotate-12 origin-bottom-left font-thin relative z-10 -mb-6 md:-mb-10">
              Rayray
            </h1>
            <h2 className="text-2xl md:text-4xl font-mono opacity-80 tracking-widest ml-12 md:ml-24 relative z-0">
              HSIN JUI PENG
            </h2>
          </div>

          <div className="mt-12 md:mt-0 relative">
            {/* SVG Paperclip (Updated to Orange & More Detailed) */}
            <div className="absolute -top-12 -right-4 hidden md:block z-40 transform rotate-12">
              <svg width="45" height="90" viewBox="0 0 45 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 25V65C12 72.7 18.3 79 26 79C33.7 79 40 72.7 40 65V18C40 10.3 33.7 4 26 4C18.3 4 12 10.3 12 18V55C12 59.4 15.6 63 20 63C24.4 63 28 59.4 28 55V22" 
                      stroke="#e85d00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" 
                      style={{ filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.1))' }} />
              </svg>
            </div>

            <div className="bg-white/40 backdrop-blur-sm border border-black/5 p-6 transform -rotate-1 relative z-30 shadow-sm">
              <h3 className="font-handwritten text-4xl mb-1">CV</h3>
              <p className="font-mono text-[10px] md:text-xs tracking-widest opacity-60">
                攝影 Photography / 科技藝術 Techno-Art
              </p>
            </div>
          </div>
        </motion.div>

        {/* Photo Section */}
        <div className="flex flex-col items-center mb-40">
          <div className="w-64 h-64 md:w-80 md:h-80 relative mb-8">
            <img 
              src="https://emily89717.github.io/CV_Profile.jpg" 
              alt="Rayray Profile" 
              className="w-full h-full object-cover border-4 border-white shadow-xl"
            />
            {/* Hand-drawn tape effect */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#e8e8e8]/60 backdrop-blur-sm rotate-2 border-x border-black/5" />
          </div>
          <p className="font-handwritten text-2xl text-[#e85d00] mb-2 text-center">HI, I AM A</p>
          <p className="font-script text-3xl md:text-4xl text-[#e85d00] tracking-wider portrait:text-[20px] text-center w-full">Visual & Concept Creator</p>
        </div>

        {/* Info Grid Section (Moved to Top) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-32 md:mb-40 border-t border-black/5 pt-16 mt-8">
          <GridCol title="ABOUT" items={RESUME_DATA.about} itemsEn={(RESUME_DATA as any).aboutEn} />
          <GridCol title="EDUCATION" items={RESUME_DATA.education} />
          <GridCol title="EXPERTISE" items={RESUME_DATA.expertise} />
          <GridCol title="LANGUAGE" items={RESUME_DATA.language} />
        </div>

        {/* Experience Section */}
        <div className="mb-40">
          <div className="flex flex-col md:space-y-12 max-w-4xl mx-auto border-t md:border-none border-black/10">
            {RESUME_DATA.experience.map((exp, i) => (
              <div key={i} className="flex flex-col md:grid md:grid-cols-[180px_1fr] md:gap-12 group py-8 md:py-0 border-b md:border-b-0 border-black/10">
                <div className="font-mono text-xs md:text-sm text-gray-500 md:text-inherit md:opacity-40 mb-2 md:mb-0 group-hover:text-[#e85d00] md:group-hover:opacity-100 transition-colors duration-300">
                  {exp.year}
                </div>
                <div className="relative">
                  {/* Handwritten Divider Line */}
                  <div className="absolute left-[-30px] top-6 hidden md:block">
                    <svg width="20" height="2" viewBox="0 0 20 2" className="opacity-20 group-hover:opacity-100 transition-opacity">
                      <path d="M0 1 T 10 0.5 T 20 1" stroke="currentColor" fill="none" strokeWidth="1" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold mb-2 group-hover:text-[#e85d00] transition-colors duration-300">
                    {exp.company} <span className="font-mono font-normal text-base opacity-60 ml-2">[{exp.title}]</span>
                  </h4>
                  <p className="text-sm opacity-60 leading-relaxed font-mono">
                    {exp.description}
                  </p>
                  {(exp as any).descriptionEn && (
                    <p className="text-[11px] opacity-40 leading-relaxed font-mono mt-2 italic">
                      {(exp as any).descriptionEn}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer - Horizontal Alignment */}
        <div className="border-t border-black/5 pt-12 pb-32">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12">
            {/* Email */}
            <div className="font-mono text-xs tracking-widest text-black hover:text-[#e85d00] transition-colors flex-1 text-center md:text-left">
              {RESUME_DATA.contact.email}
            </div>

            {/* Centered IG Icon */}
            <div className="flex justify-center items-center flex-shrink-0">
              <a 
                href={`https://instagram.com/${CONTACT_INFO.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-[#e85d00] transition-colors duration-300"
              >
                <Instagram size={40} strokeWidth={1} />
              </a>
            </div>
          </div>
        </div>

        {/* Smiley Home Logo */}
        <div className="mt-20 flex justify-center pb-32 relative z-[150]">
           <motion.div 
             className="w-16 h-16 md:w-20 md:h-20 cursor-pointer"
             animate={{ rotate: 360 }}
             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
             whileHover={{ scale: 1.1 }}
             onClick={onHome}
           >
             <img 
               src={BACK_HOME_LOGO} 
               alt="Smile Home"
               className="w-full h-full object-contain opacity-100 hover:opacity-80 transition-opacity"
               style={{ filter: "brightness(0)" }}
               referrerPolicy="no-referrer"
             />
           </motion.div>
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

const GridCol: React.FC<{ title: string; items: string[]; itemsEn?: string[] }> = ({ title, items, itemsEn }) => (
  <div className="flex flex-col gap-6">
    <h5 className="font-mono text-xs text-[#e85d00] font-bold tracking-widest">
      [{title}]
    </h5>
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <div key={i}>
          <p className="font-mono text-sm opacity-60 leading-tight">
            {item}
          </p>
          {itemsEn && itemsEn[i] && (
            <p className="font-mono text-[11px] opacity-30 leading-tight mt-1 italic">
              {itemsEn[i]}
            </p>
          )}
        </div>
      ))}
    </div>
  </div>
);

const ResumeItem: React.FC<{ title: string; year: string }> = ({ title, year }) => (
  <div className="flex justify-between items-start group py-2 relative">
    <div className="absolute left-[-20px] top-0 bottom-0 w-[1px] overflow-hidden hidden md:block">
      <svg width="2" height="100%" preserveAspectRatio="none" className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <path d="M1 0 C 0.5 25, 1.5 50, 1 100" stroke="#e85d00" strokeWidth="1" fill="none" />
      </svg>
    </div>

    <h4 className="text-[13px] md:text-[16px] font-medium transition-colors duration-300 group-hover:text-[#e85d00] max-w-[70%]">
      {title}
    </h4>
    <span className="font-mono text-[10px] md:text-[12px] opacity-30 mt-1 transition-colors duration-300 group-hover:text-[#e85d00] group-hover:opacity-100">
      {year}
    </span>
  </div>
);

