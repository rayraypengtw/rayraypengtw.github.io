import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import { Instagram } from 'lucide-react';
import { Typewriter } from './Typewriter';
import { LEVEL3_ASSETS, CONTACT_INFO } from '../constants';
import { SubPageCover } from './SubPageCover';

const RESUME_DATA = {
  experience: [
     { 
      year: '8.2025–10.2025', 
      company: '穀米機工有限公司 Okome Studio', 
      title: '2025大阪世博玉山館展場維運協助',
      description: '於玉山館開展期間協助展場維運並回報狀況，駐點大阪。',
      descriptionEn: 'Exhibition Operations & On-site Support (Osaka).'
    },
    { 
      year: '9.2024–7.2025, 1.2026-3.2026', 
      company: '穀米機工有限公司 Okome Studio', 
      title: '提案實習生 Intern',
      description: '協助公司製作公共藝術投標企劃書，並協助機動處理公司其他案件。如：2025竹北燈節主燈動態設計、桃園兒童美術館＿裝置音效設計、新年賀卡設計。',
      descriptionEn: 'Assisted in public art project proposals and supported other company tasks as needed.'
    },
    { 
      year: '9.2022–1.2024', 
      company: '無明股份有限公司', 
      title: '攝影師 Photographer',
      description: '作為品牌攝影師，與夥伴合作打造季節形象，負責拍攝、修圖與品牌影片製作。',
      descriptionEn: 'As a Photographer and Videographer at Moonsun Fashion Select Shop, I collaborated with colleagues to create seasonal brand images. My responsibilities included conducting photoshoots, editing photographs, and producing brand image videos.'
    },
    { 
      year: '4.2022–8.2022', 
      company: '時尚雜誌 MilkX', 
      title: '編輯實習 Intern Editor',
      description: '協助雜誌編輯和經營粉絲團。',
      descriptionEn: 'Assistant Editor in fashion magazine, responsible for website and social media editing.'
    },
    { 
      year: '4.2022–9.2022', 
      company: '夢田影像', 
      title: '影像剪輯 Video Editor',
      description: '參與剪輯兒童電視節目及官方音樂影片。',
      descriptionEn: "During my tenure at Dreamland Productions, I contributed to editing children's TV shows and official music videos derived from documentary TV show content produced by the company."
    }
  ],
  education: [
    '服裝設計學系 實踐大學．',
    '科技藝術碩士班 成功大學．',
    'Master of Medialogy Aalborg University CPH．'
  ],
  expertise: [
    '攝影 Photography',
    '影像後製 Video Editing',
    '互動式生成藝術 Interactive Art',
    '資源與溝通對位 Project Coordination'
  ],
  language: [
    '中文 Mandarin',
    '英文 English'
  ],
  about: [
    '我是Ray，目前自成大科技藝術研究所休學中，預計2026年9月會復讀。',
    '在復讀之前，我期望自己能夠獲取更多業界養分並累積作品，為創作累積能量。'
  ],
  aboutEn: [
    'I am Ray, currently taking a leave of absence from the Institute of Technology Art at National Cheng Kung University, and plan to resume my studies in September 2026.',
    'Before returning to school, I hope to gain more industry experience and accumulate works to build up creative energy.'
  ],
  contact: {
    email: 'emily89717@gmail.com',
    phone: '0976550772',
    location: 'Currently based in Taipei, Taiwan.'
  }
};

interface CVProps {
  onHome?: () => void;
  onLogoProgress?: (progress: number) => void;
}

export const CV: React.FC<CVProps> = ({ onHome, onLogoProgress }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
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

  // Synchronize logo progress with background opacity for a smooth transition
  useMotionValueEvent(bgOpacity, "change", (latest) => {
    if (onLogoProgress) {
      onLogoProgress(latest);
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
      <div className="sticky top-0 h-screen w-full z-10">
        <SubPageCover 
          title="Resume"
          subtitle={LEVEL3_ASSETS.cv.subtitle}
          bgImage={LEVEL3_ASSETS.cv.coverBg}
          bgVideo="https://emily89717.github.io/CV_BgVideo.mp4"
          bottomLeftText="↓ 下滑捲動"
          bottomRightText="更多經歷"
          onHomeClick={onHome}
          onTypewriterComplete={() => setIsTypewriterDone(true)}
          containerRef={containerRef}
        />
      </div>

      {/* Content Section (Zine Style) */}
      <motion.div 
        ref={contentRef}
        style={{ 
          opacity: contentOpacity,
          y: contentY,
          pointerEvents: pointerEvents
        }}
        className="relative z-30 min-h-screen w-full max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-32 font-courier text-[#050505]"
      >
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
              className="w-full h-full object-cover grayscale brightness-105 border-4 border-white shadow-xl"
            />
            {/* Hand-drawn tape effect */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#e8e8e8]/60 backdrop-blur-sm rotate-2 border-x border-black/5" />
          </div>
          <p className="font-handwritten text-2xl text-[#e85d00] mb-2">HI, I AM A</p>
          <p className="font-script text-3xl text-[#e85d00] tracking-wider">Visual & Concept Creator</p>
        </div>

        {/* Experience Section */}
        <div className="mb-40">
          <div className="space-y-12 max-w-4xl mx-auto">
            {RESUME_DATA.experience.map((exp, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-12 group">
                <div className="font-mono text-sm opacity-40 group-hover:text-[#e85d00] group-hover:opacity-100 transition-colors duration-300">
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

        {/* Bottom Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-48 border-t border-black/5 pt-16">
          <GridCol title="EDUCATION" items={RESUME_DATA.education} />
          <GridCol title="EXPERTISE" items={RESUME_DATA.expertise} />
          <GridCol title="LANGUAGE" items={RESUME_DATA.language} />
          <GridCol title="ABOUT" items={RESUME_DATA.about} itemsEn={(RESUME_DATA as any).aboutEn} />
        </div>

        {/* Footer - Horizontal Alignment */}
        <div className="border-t border-black/5 pt-12 pb-32">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12">
            {/* Email */}
            <div className="font-mono text-xs tracking-widest opacity-40 hover:opacity-100 transition-opacity flex-1 text-center md:text-left">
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
            
            {/* Phone */}
            <div className="font-mono text-xs tracking-widest opacity-40 hover:opacity-100 transition-opacity flex-1 text-center md:text-right">
              {RESUME_DATA.contact.phone}
            </div>
          </div>
        </div>

        {/* Back Home Button */}
        <div className="mt-32 text-center pb-20">
          <button 
            onClick={onHome}
            className="font-mono text-[10px] tracking-[0.5em] opacity-20 hover:opacity-100 hover:text-[#e85d00] transition-all uppercase"
          >
            Back Home / 回首頁
          </button>
        </div>
      </motion.div>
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
