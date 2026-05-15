import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionId } from './types';
import { 
  GALLERY_URBAN_DATA, 
  GALLERY_PORTRAIT_DATA, 
  URBAN_SECTION_CONFIG,
  PORTRAIT_SECTION_CONFIG,
  SECTIONS, 
  THEME_COLORS, 
  ARTIST_NAME,
  BACK_HOME_LOGO,
  LEVEL3_ASSETS,
  CONTACT_INFO
} from './constants';
import { Instagram } from 'lucide-react';

import { Navigation as NavLandscape } from './components_landscape/Navigation';
import { Landing as LandingLandscape } from './components_landscape/Landing';
import { Hero as HeroLandscape } from './components_landscape/Hero';
import { About as AboutLandscape } from './components_landscape/About';
import { Gallery as GalleryLandscape } from './components_landscape/Gallery';
import { Projects as ProjectsLandscape } from './components_landscape/Projects';
import { Photography as PhotographyLandscape } from './components_landscape/Photography';
import { CV as CVLandscape } from './components_landscape/CV';

import { Navigation as NavPortrait } from './components_portrait/Navigation';
import { Landing as LandingPortrait } from './components_portrait/Landing';
import { Hero as HeroPortrait } from './components_portrait/Hero';
import { About as AboutPortrait } from './components_portrait/About';
import { Gallery as GalleryPortrait } from './components_portrait/Gallery';
import { Projects as ProjectsPortrait } from './components_portrait/Projects';
import { Photography as PhotographyPortrait } from './components_portrait/Photography';
import { CV as CVPortrait } from './components_portrait/CV';

const App: React.FC = () => {
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [projectsSubPage, setProjectsSubPage] = useState<number>(1);
  const [isDetailViewOpen, setIsDetailViewOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [logoThemeProgress, setLogoThemeProgress] = useState<number>(0); // 0 = White, 1 = Black
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const currentSection = SECTIONS[activeSectionIndex]?.id || "";
  
  // Default dark condition (where logo should be black by default)
  const isDefaultDark = (currentSection === SectionId.GALLERY_1 && projectsSubPage >= 2) || 
                         currentSection === SectionId.PHOTOGRAPHY;
  
  // Update internal progress based on default state if not forced
  useEffect(() => {
    setLogoThemeProgress(isDefaultDark ? 1 : 0);
  }, [isDefaultDark, currentSection]);

  const activeIndexRef = useRef(activeSectionIndex);
  const isAnimatingRef = useRef(isAnimating);

  useEffect(() => {
    activeIndexRef.current = activeSectionIndex;
    isAnimatingRef.current = isAnimating;
  }, [activeSectionIndex, isAnimating]);

  const navigateTo = useCallback((index: number) => {
    if (index >= 0 && index < SECTIONS.length && !isAnimatingRef.current) {
      setIsAnimating(true);
      setActiveSectionIndex(index);
      
      const targetId = SECTIONS[index].id;
      if (targetId === SectionId.PHOTOGRAPHY) {
        setLogoThemeProgress(1); // Photography initial color is Black
      } else {
        setLogoThemeProgress(0); // About, Projects, CV initial color is White
      }

      if (targetId === SectionId.GALLERY_1) {
        setProjectsSubPage(1); // Reset to ensure initial subpage is always 1
      }
      
      setTimeout(() => setIsAnimating(false), 1000); 
    }
  }, []);

  const handleNavClick = (id: SectionId) => {
    const index = SECTIONS.findIndex(s => s.id === id);
    if (index !== -1) {
      navigateTo(index);
    }
  };

  useEffect(() => {
    let touchStartY = 0;
    
    const handleWheel = (e: WheelEvent) => {
      if (isAnimatingRef.current) return;

      const currentIndex = activeIndexRef.current;
      
      // If in Hero (index 1) or Level 3 sections (index >= 2), disable section-to-section scroll
      if (currentIndex >= 1) return;

      let target = e.target as HTMLElement;
      while (target && target !== document.body) {
        if (target.classList.contains('scrollable-content') || 
            (target.scrollHeight > target.clientHeight && 
             (getComputedStyle(target).overflowY === 'auto' || getComputedStyle(target).overflowY === 'scroll'))) {
          
          const isAtTop = target.scrollTop <= 0;
          const isAtBottom = Math.abs(target.scrollHeight - target.scrollTop - target.clientHeight) < 2;

          if ((e.deltaY > 0 && !isAtBottom) || (e.deltaY < 0 && !isAtTop)) {
             return; 
          }
          break; 
        }
        target = target.parentElement as HTMLElement;
      }

      if (Math.abs(e.deltaY) > 20) {
        if (e.deltaY > 0) {
          navigateTo(currentIndex + 1);
        } else {
          navigateTo(currentIndex - 1);
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isAnimatingRef.current) return;
      
      const currentIndex = activeIndexRef.current;
      
      // If in Hero (index 1) or Level 3 sections (index >= 2), disable section-to-section scroll
      if (currentIndex >= 1) return;

      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartY - touchEndY;

       let target = e.target as HTMLElement;
       while (target && target !== document.body) {
         if (target.classList.contains('scrollable-content') || 
            (target.scrollHeight > target.clientHeight && 
             (getComputedStyle(target).overflowY === 'auto' || getComputedStyle(target).overflowY === 'scroll'))) {
           
           const isAtTop = target.scrollTop <= 0;
           const isAtBottom = Math.abs(target.scrollHeight - target.scrollTop - target.clientHeight) < 2;

           if ((deltaY > 0 && !isAtBottom) || (deltaY < 0 && !isAtTop)) {
              return; 
           }
           break;
         }
         target = target.parentElement as HTMLElement;
       }

      if (Math.abs(deltaY) > 50) {
        if (deltaY > 0) {
          navigateTo(currentIndex + 1);
        } else {
          navigateTo(currentIndex - 1);
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const currentIndex = activeIndexRef.current;
      
      // If in Hero (index 1) or Level 3 sections, disable section-to-section keyboard navigation
      if (currentIndex >= 1) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
        // Only trigger section jump if not inside a scrollable area or at the bottom
        let target = document.activeElement as HTMLElement;
        const isAtBottom = !target || target === document.body || (target.scrollHeight - target.scrollTop === target.clientHeight);
        
        if (isAtBottom) {
          if (currentIndex < SECTIONS.length - 1) {
            e.preventDefault();
            navigateTo(currentIndex + 1);
          }
        }
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        const isAtTop = !document.activeElement || document.activeElement === document.body || (document.activeElement.scrollTop === 0);
        
        if (isAtTop) {
          if (currentIndex > 0) {
            e.preventDefault();
            navigateTo(currentIndex - 1);
          }
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigateTo]); 

  const renderLandscapeSection = (id: SectionId) => {
    const onHome = () => navigateTo(1); // Navigate to Hero section
    const onLogoProgress = useCallback((progress: number) => {
      setLogoThemeProgress(progress);
    }, []);

    switch (id) {
      case SectionId.LANDING: return <LandingLandscape onNext={() => navigateTo(1)} />;
      case SectionId.HERO: return <HeroLandscape onNavigate={handleNavClick} />;
      case SectionId.ABOUT: return <AboutLandscape onHome={onHome} onLogoProgress={onLogoProgress} />;
      case SectionId.GALLERY_1: 
        return (
          <ProjectsLandscape 
            title={URBAN_SECTION_CONFIG.title} 
            subtitle={URBAN_SECTION_CONFIG.subtitle}
            items={GALLERY_URBAN_DATA} 
            themeColor={URBAN_SECTION_CONFIG.themeColor} 
            coverBgImage={URBAN_SECTION_CONFIG.coverBg}
            logoUrl={URBAN_SECTION_CONFIG.logoUrl}
            tags={URBAN_SECTION_CONFIG.tags}
            onHome={onHome}
            onPageChange={setProjectsSubPage}
            onDetailViewChange={setIsDetailViewOpen}
          />
        );
      case SectionId.PHOTOGRAPHY: 
        return (
          <PhotographyLandscape onHome={onHome} onDetailViewChange={setIsDetailViewOpen} />
        );
      case SectionId.CV: return <CVLandscape onHome={onHome} onLogoProgress={onLogoProgress} />;
      default: return null;
    }
  };

  const renderPortraitSection = (id: SectionId) => {
    const onHome = () => navigateTo(1); // Navigate to Hero section
    const onLogoProgress = useCallback((progress: number) => {
      setLogoThemeProgress(progress);
    }, []);

    switch (id) {
      case SectionId.LANDING: return <LandingPortrait onNext={() => navigateTo(1)} />;
      case SectionId.HERO: return <HeroPortrait onNavigate={handleNavClick} />;
      case SectionId.ABOUT: return <AboutPortrait onHome={onHome} onLogoProgress={onLogoProgress} />;
      case SectionId.GALLERY_1: 
        return (
          <ProjectsPortrait 
            title={URBAN_SECTION_CONFIG.title} 
            subtitle={URBAN_SECTION_CONFIG.subtitle}
            items={GALLERY_URBAN_DATA} 
            themeColor={URBAN_SECTION_CONFIG.themeColor} 
            coverBgImage={URBAN_SECTION_CONFIG.coverBg}
            logoUrl={URBAN_SECTION_CONFIG.logoUrl}
            tags={URBAN_SECTION_CONFIG.tags}
            onHome={onHome}
            onPageChange={setProjectsSubPage}
          />
        );
      case SectionId.PHOTOGRAPHY: 
        return (
          <PhotographyPortrait onHome={onHome} onDetailViewChange={setIsDetailViewOpen} />
        );
      case SectionId.CV: return <CVPortrait onHome={onHome} onLogoProgress={onLogoProgress} />;
      default: return null;
    }
  };

  return (
    <div className="h-[100dvh] w-screen bg-zinc-950 overflow-hidden relative">
      
      {/* 橫向模式專屬：固定 Smiley Logo (回到首頁) */}
      <div className="hidden landscape:block">
        {activeSectionIndex > 1 && !isDetailViewOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed top-[max(env(safe-area-inset-top,0px)+2rem,2rem)] left-[max(env(safe-area-inset-left,0px)+2rem,2rem)] z-[120] group cursor-pointer"
            onClick={() => navigateTo(1)}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 md:w-28 md:h-28"
              >
                <img 
                  src={BACK_HOME_LOGO} 
                  alt="Logo"
                  style={{ 
                    filter: `brightness(0) invert(${1 - logoThemeProgress})` 
                  }}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        )}

        <main className="relative h-[100dvh] w-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSectionIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-full w-full"
            >
              {renderLandscapeSection(SECTIONS[activeSectionIndex].id)}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* 直向模式專屬：導覽列 (Logo + 漢堡選單) */}
      <div className="portrait:block landscape:hidden">
        {/* 在內頁顯示 Logo */}
        {activeSectionIndex >= 1 && (
          <header className="fixed top-[max(env(safe-area-inset-top,0px)+1.5rem,1.5rem)] right-6 md:right-12 z-[150] flex justify-end items-center pointer-events-none">
            {/* 右上角漢堡 / 關閉按鈕 */}
            <button 
              className="cursor-pointer pointer-events-auto flex items-center justify-center w-12 h-12 bg-white/95 text-black rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.1)] backdrop-blur-sm transition-transform hover:scale-105"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
              )}
            </button>
          </header>
        )}

        {/* --- 全螢幕選單 --- */}
        <div 
          className={`fixed inset-0 z-[140] bg-[#f8f5f0] flex flex-col items-center justify-center transition-opacity duration-300 ease-in-out ${
            isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div 
            className="absolute inset-0 z-0 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(to right, #e8e3dc 1px, transparent 1px),
                linear-gradient(to bottom, #e8e3dc 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          />
          {/* Decorative hand-drawn star/burst SVG in background */}
          <motion.svg 
            animate={{ rotate: 360, skewX: [0, 5, 0, -5, 0], scale: [1, 1.05, 1] }} 
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 right-8 w-24 h-24 text-[#e85d00] opacity-20 pointer-events-none" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M43.6,-59.6C54.4,-47.9,59.8,-31.1,65.3,-14.2C70.9,2.8,76.6,20,69.5,32.7C62.5,45.3,42.7,53.4,24.4,60.5C6.1,67.6,-10.8,73.8,-26.6,69.9C-42.3,65.9,-57,51.9,-65.4,35.1C-73.8,18.4,-75.8,-1.1,-70.7,-18.2C-65.5,-35.4,-53.2,-50.2,-39.3,-61.2C-25.5,-72.1,-10.1,-79.1,3.4,-83.1C16.9,-87.1,32.8,-71.4,43.6,-59.6Z" transform="translate(100 100) scale(1)"/>
          </motion.svg>
          <motion.svg 
            animate={{ rotate: -360, skewY: [0, -5, 0, 5, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 left-8 w-32 h-32 text-zinc-300 opacity-30 pointer-events-none" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="none" stroke="currentColor" strokeWidth="2" d="M100,20 C140,20 180,60 180,100 C180,140 140,180 100,180 C60,180 20,140 20,100 C20,60 60,20 100,20 Z" transform="scale(1.2) translate(-10 -10)" strokeDasharray="10 10" />
            <path fill="currentColor" d="M72.4,-85.4C88.7,-74.6,93.4,-48.5,91.8,-25.1C90.2,-1.6,82.4,19.2,70.1,35.4C57.7,51.6,40.9,63.1,21.5,70.5C2,77.9,-20.1,81.1,-39.4,74.7C-58.6,68.2,-75,52.2,-83.1,33.5C-91.2,14.8,-91.1,-6.7,-83.2,-24.1C-75.3,-41.5,-59.6,-54.9,-43.3,-65.6C-27,-76.3,-10,-84.3,9.1,-94.1C28.2,-103.9,46.1,-106.3,72.4,-85.4Z" transform="translate(100 100)" />
          </motion.svg>

          <nav className="relative z-10 flex flex-col gap-8 text-center font-courier uppercase text-black font-normal w-full mx-auto px-6">
            <button className="flex flex-col items-center gap-0.5 hover:scale-110 transition-all duration-300 group" onClick={() => { navigateTo(2); setIsMobileMenuOpen(false); }}>
              <span className="text-2xl md:text-3xl tracking-widest group-hover:text-[#e85d00] transition-colors leading-none">About</span>
              <span className="text-[15px] md:text-base font-sans tracking-normal text-black/60 group-hover:text-[#e85d00]/80 transition-colors leading-normal mt-1">關於我</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 hover:scale-110 transition-all duration-300 group" onClick={() => { navigateTo(3); setIsMobileMenuOpen(false); }}>
              <span className="text-2xl md:text-3xl tracking-widest group-hover:text-[#e85d00] transition-colors leading-none">Projects</span>
              <span className="text-[15px] md:text-base font-sans tracking-normal text-black/60 group-hover:text-[#e85d00]/80 transition-colors leading-normal mt-1">媒體設計 / 公共藝術</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 hover:scale-110 transition-all duration-300 group" onClick={() => { navigateTo(4); setIsMobileMenuOpen(false); }}>
              <span className="text-2xl md:text-3xl tracking-widest group-hover:text-[#e85d00] transition-colors leading-none">Photography</span>
              <span className="text-[15px] md:text-base font-sans tracking-normal text-black/60 group-hover:text-[#e85d00]/80 transition-colors leading-normal mt-1">攝影</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 hover:scale-110 transition-all duration-300 group" onClick={() => { navigateTo(5); setIsMobileMenuOpen(false); }}>
              <span className="text-2xl md:text-3xl tracking-widest group-hover:text-[#e85d00] transition-colors leading-none">Resume</span>
              <span className="text-[15px] md:text-base font-sans tracking-normal text-black/60 group-hover:text-[#e85d00]/80 transition-colors leading-normal mt-1">履歷</span>
            </button>
            
            <a 
              href={`https://instagram.com/${CONTACT_INFO.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex justify-center text-black hover:text-[#e85d00] transition-colors duration-300"
            >
              <Instagram size={28} strokeWidth={1} />
            </a>
          </nav>
        </div>

        <main className="relative h-[100dvh] w-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSectionIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-full w-full"
            >
              {renderPortraitSection(SECTIONS[activeSectionIndex].id)}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

    </div>
  );
};

export default App;
