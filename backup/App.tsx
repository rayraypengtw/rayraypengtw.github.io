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
  BACK_HOME_LOGO
} from './constants';

import { Navigation } from './components/Navigation';
import { Landing } from './components/Landing';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Projects } from './components/Projects';
import { Photography } from './components/Photography';
import { CV } from './components/CV';

const App: React.FC = () => {
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [projectsSubPage, setProjectsSubPage] = useState<number>(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [logoThemeProgress, setLogoThemeProgress] = useState<number>(0); // 0 = White, 1 = Black
  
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
      
      // If in Level 3 sections (About, Gallery, CV, Contact), disable section-to-section scroll
      if (currentIndex >= 2) return;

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
          // If at HERO (index 1), don't scroll down to level 3
          if (currentIndex === 1) return;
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
      
      // If in Level 3 sections, disable section-to-section scroll
      if (currentIndex >= 2) return;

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
          // If at HERO, don't scroll down to level 3
          if (currentIndex === 1) return;
          navigateTo(currentIndex + 1);
        } else {
          navigateTo(currentIndex - 1);
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const currentIndex = activeIndexRef.current;
      
      // If in Level 3 sections, disable section-to-section keyboard navigation
      if (currentIndex >= 2) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
        // Only trigger section jump if not inside a scrollable area or at the bottom
        let target = document.activeElement as HTMLElement;
        const isAtBottom = !target || target === document.body || (target.scrollHeight - target.scrollTop === target.clientHeight);
        
        if (isAtBottom) {
          // If at HERO, don't scroll down to level 3
          if (currentIndex === 1) return;
          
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

  const renderSection = (id: SectionId) => {
    const onHome = () => navigateTo(1); // Navigate to Hero section
    const onLogoProgress = useCallback((progress: number) => {
      setLogoThemeProgress(progress);
    }, []);

    switch (id) {
      case SectionId.LANDING: return <Landing />;
      case SectionId.HERO: return <Hero onNavigate={handleNavClick} />;
      case SectionId.ABOUT: return <About onHome={onHome} onLogoProgress={onLogoProgress} />;
      case SectionId.GALLERY_1: 
        return (
          <Projects 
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
          <Photography onHome={onHome} />
        );
      case SectionId.CV: return <CV onHome={onHome} onLogoProgress={onLogoProgress} />;
      default: return null;
    }
  };

  return (
    <div className="h-screen w-screen bg-zinc-950 overflow-hidden">
      
      {/* Fixed Smiley Logo for Sub-pages */}
      {activeSectionIndex > 1 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed top-8 left-8 z-[120] group cursor-pointer"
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
            {/* Tooltip */}
            <span 
              style={{ color: logoThemeProgress > 0.5 ? 'black' : 'white' }}
              className="absolute left-full ml-4 top-1/2 -translate-y-1/2 font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap tracking-widest"
            >
              BACK HOME
            </span>
          </motion.div>
        </motion.div>
      )}

      <main className="relative h-full w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSectionIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full w-full"
          >
            {renderSection(SECTIONS[activeSectionIndex].id)}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
};

export default App;
