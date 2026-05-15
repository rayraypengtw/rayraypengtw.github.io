
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValueEvent } from 'motion/react';
import { GalleryItem } from '../types';
import { Play, ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { NewMediaArtCover } from './NewMediaArtCover';
import { ProjectModal } from './ProjectModal';
import { PROJECTS_INTRO_TEXTS } from '../constants';

interface ProjectsProps {
  title: string;
  subtitle?: string;
  items: GalleryItem[];
  themeColor?: string;
  coverBgImage?: string;
  logoUrl?: string; 
  tags?: string[]; 
  onHome?: () => void;
  onPageChange?: (page: number) => void;
  onDetailViewChange?: (isOpen: boolean) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ 
  title, 
  subtitle = "", 
  items, 
  themeColor = "#E97040",
  coverBgImage = "https://picsum.photos/seed/gallery/1920/1080?grayscale",
  logoUrl,
  tags = [],
  onHome,
  onPageChange,
  onDetailViewChange
}) => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleSelectItem = (item: GalleryItem | null, index: number | null = null) => {
    setSelectedItem(item);
    if (index !== null) setSelectedIndex(index);
    if (onDetailViewChange) onDetailViewChange(!!item);
  };
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);

  const { scrollY, scrollYProgress } = useScroll({
    container: containerRef,
  });

  const getDimensions = () => {
    if (typeof window === 'undefined') return { w1: 1920, h1: 1080, w2: 768, h2: 432, vh: 1080, w: 1920 };
    const w = window.innerWidth;
    const h = window.innerHeight;
    
    // Page 1: Always maintain 16:9, but scale up to cover the screen if needed
    let w1 = w;
    let h1 = w * (9 / 16);
    if (h1 < h) {
      // Screen is taller than 16:9 (e.g., tablet/mobile). Scale up to cover height.
      h1 = h;
      w1 = h * (16 / 9);
    }
    
    // Page 2: 45vw on desktop (adjusted from 40vw), 90vw on mobile (adjusted from 80vw), maintain aspect ratio conditionally
    const isMobile = w < 768;
    const isPortrait = h > w;
    const w2 = isMobile ? w * 0.90 : w * 0.45;
    const h2 = isPortrait ? h * 0.8 : w2 * (9 / 16);
    
    return { w1, h1, w2, h2, vh: h, w };
  };

  const [dim, setDim] = useState(getDimensions);

  // Snappier scroll progress for better responsiveness
  const smoothProgress = useSpring(scrollYProgress, {
    mass: 0.05,
    stiffness: 150,
    damping: 30,
    restDelta: 0.0001
  });

  // Derive smooth scroll Y value for transitions
  const smoothScrollY = useTransform(smoothProgress, [0, 1], [0, dim.vh * 3]); // Changed to 3 jumps
  
  React.useEffect(() => {
    const handleResize = () => setDim(getDimensions());
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [selectedItem]);

  // Page 1 to Page 2 transition range (0 to 1vh)
  const transitionProgress = useTransform(smoothScrollY, [0, dim.vh], [0, 1]); // Keeping name for compatibility
  
  // Page 2 to Page 2.5 transition range (1vh to 2vh)
  const p2ToP25Progress = useTransform(smoothScrollY, [dim.vh, dim.vh * 2], [0, 1]);

  // Page 2.5 to Page 3 transition range (2vh to 3vh)
  const p25ToP3Progress = useTransform(smoothScrollY, [dim.vh * 2, dim.vh * 3], [0, 1]);

  // Page 3 Specific Reveals (More gradual and delayed)
  const p3TitleOpacity = useTransform(p25ToP3Progress, [0.5, 0.8], [0, 1]);
  const p3TitleY = useTransform(p25ToP3Progress, [0.5, 0.95], [100, 0]);
  const p3ContentOpacity = useTransform(p25ToP3Progress, [0.6, 0.9], [0, 1]);
  const p3ContentY = useTransform(p25ToP3Progress, [0.6, 1.0], [150, 0]);

  // Shared Element: Background Image / Central Image
  const bgBorderRadius = useTransform(transitionProgress, [0, 1], ["0px", "12px"]);
  
  // Maintain 16:9 ratio throughout the transition to avoid cropping
  const bgWidth = useTransform(transitionProgress, [0, 1], [dim.w1, dim.w2], { clamp: true });
  const bgHeight = useTransform(transitionProgress, [0, 1], [dim.h1, dim.h2], { clamp: true }); 

  // Shared Pivot: The exact Y-coordinate of the top edge of both image and text box
  const topPivot = useTransform(bgHeight, (h) => `calc(50% - ${h / 2}px)`);

  // Page 1 specific elements (Slide up and disappear)
  const p1SpecificY = useTransform(transitionProgress, [0, 1], [0, -100], { clamp: true });
  const p1SpecificOpacity = useTransform(transitionProgress, [0, 0.15], [1, 0], { clamp: true }); // Faster fade out

  // Page 2 specific elements
  const p2SpecificY = useTransform(p2ToP25Progress, [0.3, 0.8], [50, 0], { clamp: true });
  
  // English text fades in at end of transitionProgress, fades out on mobile during p2ToP25Progress
  const engOpacity = useTransform(
    smoothScrollY, 
    [dim.vh * 0.5, dim.vh, dim.vh * 1.5, dim.vh * 2], 
    [0, 1, 1, dim.w >= 1024 ? 1 : 0], { clamp: true }
  );
  
  const engY = useTransform(
    smoothScrollY,
    [dim.vh * 1.5, dim.vh * 2],
    [0, dim.w >= 1024 ? 0 : -30], { clamp: true }
  );
  
  const engPointerEvents = useTransform(engOpacity, (opacity) => opacity > 0 ? "auto" : "none");

  // Orange boxes fade in earlier
  const p2SpecificOpacity = useTransform(
    smoothScrollY, 
    [dim.vh * 1.05, dim.vh * 1.3, dim.vh * 2.8, dim.vh * 3], 
    [0, 1, 1, 0], { clamp: true }
  );

  const p2SpecificPointerEvents = useTransform(p2SpecificOpacity, (opacity) => opacity > 0 ? "auto" : "none");

  const p2GlobalOpacity = useTransform(
    smoothScrollY, 
    [dim.vh * 0.5, dim.vh * 0.8, dim.vh * 2.8, dim.vh * 3], 
    [0, 1, 1, 0], { clamp: true }
  );

  const p2GlobalPointerEvents = useTransform(p2GlobalOpacity, (opacity) => opacity > 0 ? "auto" : "none");

  const isPortrait = dim.vh > dim.w;

  // Background Color Transition (P1 -> P2 -> P3)
  const bgColor = useTransform(smoothScrollY, [dim.vh, dim.vh * 3], ["#E4E3E0", "#ffffff"]);

  // Logo Transition (Shared feel across all pages)
  const logoScaleLandscape = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], [1, 0.34, 0.34, 0.17], { clamp: true });
  const logoScalePortrait = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], [1, 0.34, 0.34, 0.45], { clamp: true });
  const logoScale = isPortrait ? logoScalePortrait : logoScaleLandscape;

  const logoOpacity = useTransform(smoothScrollY, [0, dim.vh * 3], [1, 1], { clamp: true }); 
  const logoFilter = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], ["brightness(0) invert(1)", "brightness(0) invert(0)", "brightness(0) invert(0)", "brightness(0) invert(0)"], { clamp: true });
  const logoColor = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], ["#ffffff", "#18181b", "#18181b", "#18181b"], { clamp: true });

  const logoBottomLandscape = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], ["74px", "24px", "24px", "24px"], { clamp: true });
  const logoBottomPortrait = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], ["40vh", "24px", "24px", "24px"], { clamp: true });
  const logoBottom = isPortrait ? logoBottomPortrait : logoBottomLandscape;

  const logoRightLandscape = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], ["3rem", "1.5rem", "1.5rem", "1.5rem"], { clamp: true });
  const logoRightPortrait = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], ["50%", "1.5rem", "1.5rem", "1.5rem"], { clamp: true });
  const logoRight = isPortrait ? logoRightPortrait : logoRightLandscape;

  const logoXLandscape = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], ["0%", "0%", "0%", "0%"], { clamp: true });
  const logoXPortrait = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2, dim.vh * 3], ["50%", "0%", "0%", "0%"], { clamp: true });
  const logoX = isPortrait ? logoXPortrait : logoXLandscape;

  // In Page 2, put logo behind orange text (orange wrapper is z-40) but above gallery sections (z-20)
  const logoZIndex = useTransform(smoothScrollY, [0, dim.vh * 0.5, dim.vh * 1.5, dim.vh * 2.5, dim.vh * 3], [50, 45, 35, 35, 70], { clamp: true });

  // Image Slide-up Transition (P2.5 -> P3)
  const bgSlideY = useTransform(smoothScrollY, [0, dim.vh * 2, dim.vh * 3], [0, 0, -dim.vh], { clamp: true });
  const bgOpacity = useTransform(smoothScrollY, [dim.vh * 2.5, dim.vh * 3], [1, 0], { clamp: true });

  // Expertise List Transition (Top Right)
  const expertiseOpacity = useTransform(smoothScrollY, [dim.vh * 0.8, dim.vh, dim.vh * 3, dim.vh * 3.2], [0, 1, 1, 0], { clamp: true });
  const expertiseY = useTransform(smoothScrollY, [dim.vh, dim.vh * 3], [0, 0]);
  const expertiseFontSize = useTransform(p25ToP3Progress, [0, 1], ["14px", "18px"]);
  const expertisePointerEvents = useTransform(expertiseOpacity, (opacity) => opacity > 0 ? "auto" : "none");

  const categories = ['互動裝置設計', '音樂及音效製作', '人工智慧生成藝術', '平面設計', '公共藝術提案'];

  const filteredItems = activeCategory === 'ALL' 
    ? items 
    : items.filter(item => item.category.toUpperCase() === activeCategory);

  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [lastInteractionTime, setLastInteractionTime] = useState(Date.now());
  const horizontalScrollRef = useRef<HTMLDivElement>(null);
// Remove 'isJumping' and add 'isLocked'
  const isJumping = useRef(false);
  const [isLocked, setIsLocked] = useState(false);

  // Triple the items for infinite scroll effect
  const displayItems = [...items, ...items, ...items];

  // Check scroll lock
  React.useEffect(() => {
    return scrollYProgress.onChange((v) => {
      // Lock only when fully reached the end
      if (v >= 0.995 && !isLocked) {
        setIsLocked(true);
      }
    });
  }, [scrollYProgress, isLocked]);

  React.useEffect(() => {
    if (isLocked && containerRef.current) {
      // Force it to snap perfectly to the bottom just to be sure
      containerRef.current.scrollTo({ top: containerRef.current.scrollHeight, behavior: 'instant' });
    }
  }, [isLocked, dim]);

  // Initial scroll to the middle set
  const hasEnteredGallery = useRef(false);
  
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v >= 0.8 && !hasEnteredGallery.current) {
      hasEnteredGallery.current = true;
      const container = horizontalScrollRef.current;
      if (!container) return;
      const isPortrait = window.innerHeight > window.innerWidth;
      const itemSize = isPortrait ? container.clientHeight : container.clientWidth;
      if (itemSize > 0) {
        const middleOffset = items.length * itemSize;
        container.style.scrollSnapType = 'none';
        if (isPortrait) {
          container.scrollTop = middleOffset;
        } else {
          container.scrollLeft = middleOffset;
        }
        requestAnimationFrame(() => {
          if (container) container.style.scrollSnapType = isPortrait ? 'y mandatory' : 'x mandatory';
        });
        setActiveProjectIndex(0);
      }
    } else if (v < 0.8 && hasEnteredGallery.current) {
      hasEnteredGallery.current = false;
    }
  });

  React.useEffect(() => {
    const container = horizontalScrollRef.current;
    if (!container) return;

    const scrollToInitial = () => {
      const isPortrait = window.innerHeight > window.innerWidth;
      const itemSize = isPortrait ? container.clientHeight : container.clientWidth;
      
      if (itemSize > 0) {
        const middleOffset = items.length * itemSize;
        
        // Temporarily disable snap to prevent the browser from fighting the manual scroll
        container.style.scrollSnapType = 'none';
        
        if (isPortrait) {
          container.scrollTop = middleOffset;
        } else {
          container.scrollLeft = middleOffset;
        }
        
        // Re-enable snap after the scroll has been applied
        requestAnimationFrame(() => {
          if (container) {
            container.style.scrollSnapType = isPortrait ? 'y mandatory' : 'x mandatory';
          }
        });
      }
    };

    // Try multiple times to ensure it catches the layout after images/fonts load
    const timer1 = setTimeout(scrollToInitial, 50);
    const timer2 = setTimeout(scrollToInitial, 300);
    
    window.addEventListener('resize', scrollToInitial);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener('resize', scrollToInitial);
    };
  }, [items.length]);

  // Auto-scroll logic
  React.useEffect(() => {
    const checkAutoScroll = () => {
      if (scrollYProgress.get() < 0.8) return;
      if (selectedItem) return;
      
      const now = Date.now();
      if (now - lastInteractionTime >= 5000) {
        if (horizontalScrollRef.current) {
          const container = horizontalScrollRef.current;
          const isPortrait = window.innerHeight > window.innerWidth;
          const totalItemSize = isPortrait ? container.clientHeight : container.clientWidth;
          
          const currentScroll = isPortrait ? container.scrollTop : container.scrollLeft;
          // Use a more robust index calculation
          const currentIndex = Math.round(currentScroll / totalItemSize);
          
          // Simply move to the next item in the triple array
          scrollToProject(currentIndex + 1);
        }
      }
    };

    const timer = setInterval(checkAutoScroll, 1000);
    return () => clearInterval(timer);
  }, [lastInteractionTime, items.length, selectedItem]);

  const handleHorizontalScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (isJumping.current) {
      isJumping.current = false;
      return;
    }

    const container = e.currentTarget;
    const isPortrait = window.innerHeight > window.innerWidth;
    const scrollPos = isPortrait ? container.scrollTop : container.scrollLeft;
    const totalItemSize = isPortrait ? container.clientHeight : container.clientWidth;
    
    if (totalItemSize === 0) return;

    // Calculate index relative to the middle set for the indicator
    const rawIndex = Math.round(scrollPos / totalItemSize);
    const realIndex = rawIndex % items.length;
    
    if (realIndex !== activeProjectIndex) {
      setActiveProjectIndex(realIndex);
    }
    
    // Infinite Scroll Jump Logic
    const setSize = items.length * totalItemSize;
    
    // Jump when we reach the end of the 3rd set or start of the 1st set
    if (scrollPos >= setSize * 2) {
      isJumping.current = true;
      if (isPortrait) container.scrollTop = setSize;
      else container.scrollLeft = setSize;
    } else if (scrollPos <= 0) {
      isJumping.current = true;
      if (isPortrait) container.scrollTop = setSize;
      else container.scrollLeft = setSize;
    }
    
    setLastInteractionTime(Date.now());
  };

  const scrollToProject = (index: number) => {
    if (horizontalScrollRef.current) {
      const container = horizontalScrollRef.current;
      const isPortrait = window.innerHeight > window.innerWidth;
      
      if (isPortrait) {
        const itemHeight = container.clientHeight;
        container.scrollBy({ top: (index * itemHeight) - container.scrollTop, behavior: 'smooth' });
      } else {
        const totalItemWidth = container.clientWidth;
        container.scrollBy({ left: (index * totalItemWidth) - container.scrollLeft, behavior: 'smooth' });
      }
      setLastInteractionTime(Date.now());
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    const height = e.currentTarget.clientHeight;
    const page = Math.round(scrollTop / height) + 1;
    onPageChange?.(page);
  };

  return (
    <div 
      ref={containerRef}
      onScroll={handleScroll}
      style={{ overflowY: isLocked ? 'hidden' : 'auto' }}
      className="h-[100dvh] w-full snap-y snap-mandatory relative no-scrollbar"
    >
      {/* BACKGROUND COLOR FADE LAYER */}
      <motion.div 
        style={{ backgroundColor: bgColor }}
        className="fixed inset-0 z-0"
      />
      
      {/* SHARED BACKGROUND LAYER (TRANSITIONS BETWEEN P1 AND P2) */}
      <div className="fixed inset-0 pointer-events-none z-10">
        <motion.div 
          style={{ 
            width: bgWidth,
            height: bgHeight,
            borderRadius: bgBorderRadius,
            x: "-50%",
            left: "50%",
            top: topPivot, // Unified top edge
            y: bgSlideY,
            opacity: bgOpacity
          }}
          className="absolute overflow-hidden shadow-2xl will-change-transform"
        >
          <picture className="w-full h-full block">
            <source media="(orientation: portrait)" srcSet={coverBgImage} />
            <img 
              src={coverBgImage} 
              alt="Shared Background" 
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </picture>
        </motion.div>
      </div>

      {/* SHARED LOGO LAYER (P1 -> P2 -> P3) */}
      <motion.div
        style={{
          scale: logoScale,
          opacity: logoOpacity,
          right: logoRight,
          bottom: logoBottom,
          x: logoX,
          zIndex: logoZIndex,
          transformOrigin: isPortrait ? "bottom center" : "right bottom"
        }}
        className={`fixed pointer-events-none flex flex-col items-end portrait:items-center portrait:w-fit ${isPortrait ? 'mix-blend-difference' : ''}`}
      >
        {logoUrl ? (
          <motion.img 
            style={{ filter: logoFilter }}
            src={logoUrl} 
            alt="Logo" 
            className="w-[90vw] md:w-[80vw] portrait:w-[66vw] portrait:max-w-[66vw] h-auto object-contain"
            referrerPolicy="no-referrer"
          />
        ) : (
          <motion.div 
            style={{ color: logoColor }}
            className="flex flex-col items-end leading-[0.8] portrait:items-center"
          >
            <span className="font-display text-4xl md:text-[6vw] tracking-tighter opacity-50 uppercase portrait:text-3xl">New</span>
            <div className="flex items-baseline gap-4 portrait:flex-col portrait:items-center portrait:gap-1">
              <span className="font-display text-4xl md:text-[6vw] tracking-tighter opacity-50 uppercase portrait:text-3xl">Media</span>
              <span className="font-display font-bold text-6xl md:text-[12vw] tracking-tighter uppercase portrait:text-5xl">ART</span>
            </div>
          </motion.div>
        )}

        {/* Dynamic Subtitle for both Portrait and Landscape Mode visible on P1 */}
        <motion.span 
          style={{ 
            opacity: useTransform(smoothScrollY, [0, dim.vh * 0.5], [1, 0])
          }}
          className={`font-sans font-bold text-white text-[20px] portrait:text-[10px] tracking-widest uppercase portrait:w-[66vw] portrait:max-w-[66vw] portrait:text-center portrait:leading-tight mt-2 ${isPortrait ? 'mix-blend-difference' : ''}`}
        >
          {subtitle || "新媒體藝術與我的交匯處"}
        </motion.span>
      </motion.div>

      {/* SHARED EXPERTISE LIST (P1 -> P3) - Forever Fixed to Top Right */}
      <motion.div 
        style={{ 
          opacity: expertiseOpacity,
          y: expertiseY,
          fontSize: expertiseFontSize,
          pointerEvents: expertisePointerEvents
        }}
        className="fixed top-6 right-6 md:top-10 md:right-12 text-right z-50 portrait:top-24 portrait:md:top-24"
      >
        <ul className="font-sans font-medium text-zinc-900 space-y-1 tracking-wider portrait:text-[11px]">
          {categories.map((cat, i) => (
            <li key={i} className="text-[10px] md:text-sm lg:text-base tracking-[0.1em] uppercase">{cat}</li>
          ))}
        </ul>
      </motion.div>

      {/* PAGE 2 NARRATIVE LAYERS (FIXED TO MATCH BACKGROUND IMAGE) */}
      <div className="fixed inset-0 pointer-events-none z-30">
        {/* Responsive English Description */}
        <motion.div 
          style={{ 
            y: bgSlideY,
            opacity: bgOpacity,
            top: !isPortrait ? topPivot : `calc(50% + ${dim.h2 / 2}px + 10px)`,
            left: !isPortrait ? `calc(50% + ${dim.w2 / 2}px + 10px)` : '6rem',
            width: !isPortrait ? `calc(100vw - (50% + ${dim.w2 / 2}px + 10px) - 3rem)` : '80vw',
          }}
          className="absolute z-40 pointer-events-none lg:portrait:hidden"
        >
          <motion.div style={{ opacity: engOpacity, y: engY, pointerEvents: engPointerEvents }} className="relative">
            {/* L-WRAP SPACER: This invisible block pushes the text to avoid the fixed labels in the top-right only on Desktop */}
            {!isPortrait && dim.w >= 1024 && (
              <div style={{ 
                float: 'right', 
                width: '150px', 
                height: '50px', 
                marginBottom: '10px'
              }} />
            )}

            <p className="font-sans text-[11px] md:text-sm lg:text-base leading-relaxed text-zinc-800 tracking-tight text-left">
              Moving from fashion to tech-art, I merge aesthetic precision with digital practice, seeking the "essence of things" through non-linear discovery and avant-garde tactility.
            </p>
          </motion.div>
        </motion.div>

        {/* Independent Orange Narrative Layer */}
        <motion.div 
          style={{ 
            y: bgSlideY,
            opacity: p2SpecificOpacity 
          }}
          className="absolute inset-0 pointer-events-none"
        >
          <motion.div 
            style={{ 
              bottom: isPortrait ? '5vh' : '2.5rem', 
              left: !isPortrait ? '2rem' : '1.5rem',
              pointerEvents: p2SpecificPointerEvents
            }}
            className="absolute flex flex-col gap-1.5 md:gap-4 w-full max-w-[66.6vw] lg:max-w-[40vw] z-40 portrait:left-6"
          >
            <div className="leading-loose md:leading-[2.5]">
              <span className="bg-[#E97040] box-decoration-clone md:px-4 md:py-2 px-2 py-1 text-white text-[13px] md:text-base font-sans shadow-md">
                {PROJECTS_INTRO_TEXTS[0]}
              </span>
            </div>
            <div className="leading-loose md:leading-[2.5]">
              <span className="bg-[#E97040] box-decoration-clone md:px-4 md:py-2 px-2 py-1 text-white text-[13px] md:text-base font-sans leading-snug lg:leading-relaxed shadow-md">
                {PROJECTS_INTRO_TEXTS[1]}
              </span>
            </div>
            <div className="leading-loose md:leading-[2.5]">
              <span className="bg-[#E97040] box-decoration-clone md:px-4 md:py-2 px-2 py-1 text-white text-[13px] md:text-base font-sans leading-snug lg:leading-relaxed shadow-md">
                {PROJECTS_INTRO_TEXTS[2]}
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Page 2 Scroll Down Arrow (Fixed to always be on top) */}
        <motion.div 
          style={{ 
            opacity: p2GlobalOpacity,
            pointerEvents: p2GlobalPointerEvents
          }}
          className="absolute inset-x-0 bottom-8 flex justify-center z-[100]"
        >
          <motion.div 
            className="text-zinc-900 cursor-pointer drop-shadow-md"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            onClick={() => {
              if (containerRef.current) {
                const screenHeight = window.innerHeight;
                const currentScroll = containerRef.current.scrollTop;
                if (currentScroll < screenHeight * 1.5) {
                  containerRef.current.scrollTo({ top: screenHeight * 2, behavior: 'smooth' });
                } else {
                  containerRef.current.scrollTo({ top: screenHeight * 3, behavior: 'smooth' });
                }
              }
            }}
          >
            <ChevronDown size={28} strokeWidth={2} />
          </motion.div>
        </motion.div>
      </div>

      {/* PAGE 1: COVER CONTENT */}
      <section className="h-[100dvh] w-full snap-always snap-start relative z-20">
        <motion.div style={{ y: p1SpecificY, opacity: p1SpecificOpacity }} className="h-full w-full">
          <NewMediaArtCover 
            title={title}
            subtitle={subtitle}
            bgImage="" // Image is handled by shared layer
            logoUrl={logoUrl}
            tags={tags}
            onHomeClick={onHome}
            hideBg={true}
            hideLogo={true} 
            containerRef={containerRef}
          />
        </motion.div>
      </section>

      {/* PAGE 2 NARRATIVE: DESIGN JOURNEY (English Text Snap Point) */}
      <section className="h-[100dvh] w-full snap-start relative overflow-hidden z-20" />

      {/* PAGE 2.5 NARRATIVE: DESIGN JOURNEY (Orange Text Snap Point) */}
      <section id="p25-marker-landscape" className="h-[100dvh] w-full snap-start relative overflow-hidden z-20" />

      {/* PAGE 3: PROJECT SHOWCASE (HORIZONTAL) */}
      <section className="h-[100dvh] w-full snap-always snap-start relative overflow-hidden flex flex-col z-20 group/gallery">
        {/* Large Background Text: MY WORK - Layered correctly */}
        <motion.div 
          style={{ 
            opacity: p3TitleOpacity,
            y: p3TitleY,
            zIndex: isPortrait ? 60 : 15 // Top in portrait, behind items in landscape
          }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden portrait:items-center portrait:pt-0"
        >
          <h2 
            className={`font-courier font-black text-[18vw] leading-none tracking-normal select-none uppercase portrait:text-[18vw] portrait:text-center portrait:w-full portrait:flex portrait:flex-col ${isPortrait ? 'text-white mix-blend-difference' : ''}`}
            style={{ 
              color: 'transparent',
              WebkitTextStroke: isPortrait ? '2px #ffffff' : '2px #E97040',
            }}
          >
            {isPortrait ? (
              <>
                <span>MY</span>
                <span>WORK</span>
              </>
            ) : (
              "MY WORK"
            )}
          </h2>
        </motion.div>

        {/* Gallery Navigation Arrows */}
        <motion.div
           style={{ opacity: p3ContentOpacity }}
           className="absolute inset-y-0 left-2 md:left-8 flex items-center z-50 pointer-events-none transition-opacity duration-500 opacity-60 hover:opacity-100 portrait:inset-y-auto portrait:inset-x-0 portrait:top-[12vh] portrait:justify-center"
        >
           <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (horizontalScrollRef.current) {
                const container = horizontalScrollRef.current;
                const isPortrait = window.innerHeight > window.innerWidth;
                const itemSize = isPortrait ? container.clientHeight : container.clientWidth;
                const currentScroll = isPortrait ? container.scrollTop : container.scrollLeft;
                const currentIndex = Math.round(currentScroll / itemSize);
                scrollToProject(currentIndex - 1);
                setLastInteractionTime(Date.now());
              }
            }}
            className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-transparent border border-zinc-900/40 flex items-center justify-center text-zinc-900 pointer-events-auto hover:bg-zinc-900 hover:text-white transition-all duration-300 shadow-sm relative portrait:bg-white/30 portrait:border-white/50 portrait:text-white"
          >
             <div className="absolute inset-[-20px]" /> {/* generously sized invisible hitbox */}
             <div className="portrait:hidden"><ChevronLeft size={32} strokeWidth={2} className="pointer-events-none" /></div>
             <div className="hidden portrait:block"><ChevronUp size={32} strokeWidth={2} className="pointer-events-none" /></div>
          </motion.button>
        </motion.div>

        <motion.div
           style={{ opacity: p3ContentOpacity }}
           className="absolute inset-y-0 right-2 md:right-8 flex items-center z-50 pointer-events-none transition-opacity duration-500 opacity-60 hover:opacity-100 portrait:inset-y-auto portrait:inset-x-0 portrait:bottom-[10vh] portrait:justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (horizontalScrollRef.current) {
                const container = horizontalScrollRef.current;
                const isPortrait = window.innerHeight > window.innerWidth;
                const itemSize = isPortrait ? container.clientHeight : container.clientWidth;
                const currentScroll = isPortrait ? container.scrollTop : container.scrollLeft;
                const currentIndex = Math.round(currentScroll / itemSize);
                scrollToProject(currentIndex + 1);
                setLastInteractionTime(Date.now());
              }
            }}
            className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-transparent border border-zinc-900/40 flex items-center justify-center text-zinc-900 pointer-events-auto hover:bg-zinc-900 hover:text-white transition-all duration-300 shadow-sm relative portrait:bg-white/30 portrait:border-white/50 portrait:text-white"
          >
             <div className="absolute inset-[-20px]" /> {/* generously sized invisible hitbox */}
             <div className="portrait:hidden"><ChevronRight size={32} strokeWidth={2} className="pointer-events-none" /></div>
             <div className="hidden portrait:block"><ChevronDown size={32} strokeWidth={2} className="pointer-events-none" /></div>
          </motion.button>
        </motion.div>

        {/* Horizontal Scroll Container Container (Animated) - Lower z-index so title is on top */}
        <motion.div 
          style={{ 
            opacity: p3ContentOpacity,
            y: p3ContentY
          }}
          className="flex-1 flex flex-col relative z-10"
        >
          <div 
            ref={horizontalScrollRef}
            onScroll={handleHorizontalScroll}
            onMouseMove={() => setLastInteractionTime(Date.now())}
            onTouchStart={() => setLastInteractionTime(Date.now())}
            className="w-full flex-1 relative z-10 flex items-center overflow-x-auto portrait:overflow-x-hidden portrait:overflow-y-auto no-scrollbar snap-x portrait:snap-y snap-mandatory"
          >
          <div className="flex portrait:flex-col items-center py-20 portrait:py-0 w-max portrait:w-full portrait:h-max">
            {displayItems.map((item, index) => {
              // CRITICAL: layoutId MUST be unique. Only the middle set should have it.
              const isMiddleSet = index >= items.length && index < items.length * 2;
              const realIndex = index % items.length;
              
              return (
                <div key={`${item.id}-${index}`} className="w-screen portrait:w-full portrait:h-[100dvh] h-full shrink-0 flex justify-center portrait:items-center">
                  <motion.div
                    layoutId={`desktop-project-container-${item.id}-${index}`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => { handleSelectItem(item, index); }}
                    className="project-item relative shrink-0 w-[min(80vw,calc(60vh*16/9))] md:w-[min(65vw,calc(65vh*16/9))] portrait:w-[85vw] aspect-[16/9] group cursor-pointer snap-center rounded-sm"
                  >
                    {/* Stack Shadow Effect */}
                    <div className="absolute inset-0 bg-black/20 translate-x-4 translate-y-4 -z-10 rounded-sm blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
                    {/* Image Container */}
                    <motion.div 
                      layoutId={`desktop-project-image-${item.id}-${index}`}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="w-full h-full overflow-hidden shadow-2xl rounded-sm"
                    >
                      <img 
                        src={item.url} 
                        alt={item.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover block"
                      />
                    </motion.div>
    
                    {/* Bottom Left: Project Info (Title & Category) */}
                    <motion.div 
                      layoutId={`desktop-project-info-${item.id}-${index}`}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="absolute -bottom-16 left-0 z-20"
                    >
                      <div className="flex items-baseline gap-3 font-sans text-lg md:text-2xl text-zinc-900 font-medium tracking-tight">
                        <span>{item.title}</span>
                        <span className="opacity-30 text-sm md:text-lg">/ {item.category}</span>
                      </div>
                    </motion.div>
    
                    {/* Project Meta (Number & Dots) - Inside item to scale together */}
                    <div className="absolute -bottom-[25px] left-0 right-0 flex justify-between items-center pointer-events-auto hidden md:flex">
                      {/* Left: Project Number */}
                      <div className="flex items-center h-4">
                        <span className="text-[#E97040] font-mono text-xs font-bold tracking-widest">
                          0{realIndex + 1} / 0{items.length}
                        </span>
                      </div>
                      
                      {/* Right: Pagination Dots */}
                      <div className="flex items-center gap-3 h-4">
                        {items.map((_, i) => (
                          <button 
                            key={i}
                            onClick={(e) => {
                              e.stopPropagation(); // Prevent modal from opening
                              scrollToProject(i + items.length);
                            }}
                            className={`w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 ${
                              i === realIndex 
                                ? 'border-[#E97040] bg-[#E97040] scale-110' 
                                : 'border-zinc-300 bg-transparent hover:border-zinc-400'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
    
                    {/* Hover Indicator */}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 rounded-sm overflow-hidden">
                      <div className="bg-white/90 backdrop-blur px-8 py-3 rounded-full font-mono text-[10px] tracking-[0.3em] text-zinc-900 shadow-2xl uppercase">
                        View Project
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
        </motion.div>
      </section>

      {/* Project Modal */}
      <ProjectModal 
        item={selectedItem} 
        selectedIndex={selectedIndex}
        onClose={() => { handleSelectItem(null); }} 
      />
    </div>
  );
};
