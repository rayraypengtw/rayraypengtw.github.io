
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { GalleryItem } from '../types';
import { Play } from 'lucide-react';
import { NewMediaArtCover } from './NewMediaArtCover';
import { ProjectModal } from './ProjectModal';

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
  onPageChange
}) => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);

  const { scrollY, scrollYProgress } = useScroll({
    container: containerRef,
  });

  const getDimensions = () => {
    if (typeof window === 'undefined') return { w1: 1920, h1: 1080, w2: 768, h2: 432, vh: 1080 };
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
    
    // Page 2: 45vw on desktop (adjusted from 40vw), 85vw on mobile (adjusted from 80vw), maintain 16:9
    const isMobile = w < 768;
    const w2 = isMobile ? w * 0.85 : w * 0.45;
    const h2 = w2 * (9 / 16);
    
    return { w1, h1, w2, h2, vh: h };
  };

  const [dim, setDim] = useState(getDimensions);

  // Snappier scroll progress for better responsiveness
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.0001
  });

  // Derive smooth scroll Y value for transitions
  const smoothScrollY = useTransform(smoothProgress, [0, 1], [0, dim.vh * 2]);
  
  React.useEffect(() => {
    const handleResize = () => setDim(getDimensions());
    window.addEventListener('resize', handleResize);

    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // Don't intercept if we're in a modal or already moving
      if (selectedItem || isTransitioning.current) {
        if (!selectedItem) e.preventDefault();
        return;
      }
      
      const delta = e.deltaY;
      const deltaX = e.deltaX;
      
      // If horizontal scrolling is significant, only skip vertical if it's truly a horizontal intent
      if (Math.abs(deltaX) > Math.abs(delta) * 1.5) {
        return;
      }

      // Balanced threshold (30 instead of 40)
      if (Math.abs(delta) < 30) return;

      e.preventDefault();
      
      const vh = window.innerHeight;
      const currentScroll = container.scrollTop;
      const currentPageIndex = Math.round(currentScroll / vh);

      let targetPage = -1;
      if (delta > 0 && currentPageIndex < 2) {
        targetPage = currentPageIndex + 1;
      } else if (delta < 0 && currentPageIndex > 0) {
        targetPage = currentPageIndex - 1;
      }

      if (targetPage !== -1) {
        isTransitioning.current = true;
        container.scrollTo({
          top: targetPage * vh,
          behavior: 'smooth'
        });
        
        setTimeout(() => {
          isTransitioning.current = false;
        }, 850); 
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('wheel', handleWheel);
    };
  }, [dim.vh, selectedItem]);

  // Page 1 to Page 2 transition range (0 to 1vh)
  const transitionProgress = useTransform(smoothScrollY, [0, dim.vh], [0, 1]);
  
  // Page 2 to Page 3 transition range (1vh to 2vh)
  const p2ToP3Progress = useTransform(smoothScrollY, [dim.vh, dim.vh * 2], [0, 1]);

  // Page 3 Specific Reveals (More gradual and delayed)
  const p3TitleOpacity = useTransform(p2ToP3Progress, [0.5, 0.8], [0, 1]);
  const p3TitleY = useTransform(p2ToP3Progress, [0.5, 0.95], [100, 0]);
  const p3ContentOpacity = useTransform(p2ToP3Progress, [0.6, 0.9], [0, 1]);
  const p3ContentY = useTransform(p2ToP3Progress, [0.6, 1.0], [150, 0]);

  // Shared Element: Background Image / Central Image
  const bgBorderRadius = useTransform(transitionProgress, [0, 1], ["0px", "12px"]);
  
  // Maintain 16:9 ratio throughout the transition to avoid cropping
  const bgWidth = useTransform(transitionProgress, [0, 1], [dim.w1, dim.w2], { clamp: true });
  const bgHeight = useTransform(transitionProgress, [0, 1], [dim.h1, dim.h2], { clamp: true }); 

  // Shared Pivot: The exact Y-coordinate of the top edge of both image and text box
  const topPivot = useTransform(bgHeight, (h) => `calc(50% - ${h / 2}px)`);

  // Page 1 specific elements (Slide up and disappear)
  const p1SpecificY = useTransform(transitionProgress, [0, 1], [0, -100], { clamp: true });
  const p1SpecificOpacity = useTransform(transitionProgress, [0, 0.5], [1, 0], { clamp: true });

  // Page 2 specific elements (Slide up from bottom)
  const p2SpecificY = useTransform(transitionProgress, [0, 1], [100, 0], { clamp: true });
  const p2SpecificOpacity = useTransform(smoothScrollY, [dim.vh * 0.2, dim.vh, dim.vh * 1.8, dim.vh * 2], [0, 1, 1, 0], { clamp: true });

  // Background Color Transition (P1 -> P2 -> P3)
  const bgColor = useTransform(smoothScrollY, [dim.vh, dim.vh * 2], ["#E4E3E0", "#ffffff"]);

  // Logo Transition (Shared feel across all pages)
  const logoScale = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2], [1, 0.34, 0.17], { clamp: true });
  const logoOpacity = useTransform(smoothScrollY, [0, dim.vh * 2, dim.vh * 2.2], [1, 1, 0], { clamp: true }); 
  const logoFilter = useTransform(transitionProgress, [0, 1], ["brightness(0) invert(1)", "brightness(0) invert(0)"], { clamp: true });
  const logoColor = useTransform(transitionProgress, [0, 1], ["#ffffff", "#18181b"], { clamp: true });
  const logoBottom = useTransform(transitionProgress, [0, 1], ["74px", "24px"], { clamp: true });
  const logoRight = useTransform(transitionProgress, [0, 1], ["3rem", "1.5rem"], { clamp: true });

  // Image Slide-up Transition (P2 -> P3)
  const bgSlideY = useTransform(smoothScrollY, [0, dim.vh, dim.vh * 2], [0, 0, -dim.vh], { clamp: true });
  const bgOpacity = useTransform(smoothScrollY, [dim.vh * 1.5, dim.vh * 2], [1, 0], { clamp: true });

  // Expertise List Transition (Top Right)
  const expertiseOpacity = useTransform(smoothScrollY, [dim.vh * 0.8, dim.vh, dim.vh * 2, dim.vh * 2.2], [0, 1, 1, 0], { clamp: true });
  const expertiseY = useTransform(smoothScrollY, [dim.vh, dim.vh * 2], [0, 0]);
  const expertiseFontSize = useTransform(p2ToP3Progress, [0, 1], ["14px", "18px"]);

  const categories = ['互動裝置設計', '音樂及音效製作', '人工智慧生成藝術', '平面設計', '公共藝術提案'];

  const filteredItems = activeCategory === 'ALL' 
    ? items 
    : items.filter(item => item.category.toUpperCase() === activeCategory);

  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [lastInteractionTime, setLastInteractionTime] = useState(Date.now());
  const horizontalScrollRef = useRef<HTMLDivElement>(null);
  const isJumping = useRef(false);

  // Triple the items for infinite scroll effect
  const displayItems = [...items, ...items, ...items];

  // Initial scroll to the middle set
  React.useEffect(() => {
    const container = horizontalScrollRef.current;
    if (!container) return;

    const scrollToInitial = () => {
      const itemWidth = container.clientWidth;
      if (itemWidth > 0) {
        const middleOffset = items.length * itemWidth;
        
        // Temporarily disable snap to prevent the browser from fighting the manual scroll
        container.style.scrollSnapType = 'none';
        container.scrollLeft = middleOffset;
        
        // Re-enable snap after the scroll has been applied
        requestAnimationFrame(() => {
          if (container) {
            container.style.scrollSnapType = 'x mandatory';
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
      if (selectedItem) return;
      
      const now = Date.now();
      if (now - lastInteractionTime >= 5000) {
        if (horizontalScrollRef.current) {
          const container = horizontalScrollRef.current;
          const totalItemWidth = container.clientWidth;
          
          const currentScroll = container.scrollLeft;
          // Use a more robust index calculation
          const currentIndex = Math.round(currentScroll / totalItemWidth);
          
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
    const scrollLeft = container.scrollLeft;
    const totalItemWidth = container.clientWidth;
    
    if (totalItemWidth === 0) return;

    // Calculate index relative to the middle set for the indicator
    const rawIndex = Math.round(scrollLeft / totalItemWidth);
    const realIndex = rawIndex % items.length;
    
    if (realIndex !== activeProjectIndex) {
      setActiveProjectIndex(realIndex);
    }
    
    // Infinite Scroll Jump Logic
    const setWidth = items.length * totalItemWidth;
    
    // Jump when we reach the end of the 3rd set or start of the 1st set
    if (scrollLeft >= setWidth * 2) {
      isJumping.current = true;
      container.scrollLeft = setWidth; // Jump exactly to u1 of middle set
    } else if (scrollLeft <= 0) {
      isJumping.current = true;
      container.scrollLeft = setWidth; // Jump exactly to u1 of middle set
    }
    
    setLastInteractionTime(Date.now());
  };

  const scrollToProject = (index: number) => {
    if (horizontalScrollRef.current) {
      const container = horizontalScrollRef.current;
      const totalItemWidth = container.clientWidth;
      
      container.scrollTo({
        left: index * totalItemWidth,
        behavior: 'smooth'
      });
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
      className="h-screen w-full overflow-y-auto snap-y snap-mandatory no-scrollbar relative"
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
          <img 
            src={coverBgImage} 
            alt="Shared Background" 
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>

      {/* SHARED LOGO LAYER (P1 -> P2 -> P3) */}
      <motion.div
        style={{
          scale: logoScale,
          opacity: logoOpacity,
          right: logoRight,
          bottom: logoBottom,
          transformOrigin: "right bottom"
        }}
        className="fixed z-50 pointer-events-none"
      >
        {logoUrl ? (
          <motion.img 
            style={{ filter: logoFilter }}
            src={logoUrl} 
            alt="Logo" 
            className="w-[90vw] md:w-[80vw] h-auto object-contain"
            referrerPolicy="no-referrer"
          />
        ) : (
          <motion.div 
            style={{ color: logoColor }}
            className="flex flex-col items-end leading-[0.8]"
          >
            <span className="font-display text-4xl md:text-[6vw] tracking-tighter opacity-50 uppercase">New</span>
            <div className="flex items-baseline gap-4">
              <span className="font-display text-4xl md:text-[6vw] tracking-tighter opacity-50 uppercase">Media</span>
              <span className="font-display font-bold text-6xl md:text-[12vw] tracking-tighter uppercase">ART</span>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* SHARED EXPERTISE LIST (P1 -> P3) - Forever Fixed to Top Right */}
      <motion.div 
        style={{ 
          opacity: expertiseOpacity,
          y: expertiseY,
          fontSize: expertiseFontSize
        }}
        className="fixed top-6 right-8 md:top-10 md:right-12 text-right hidden md:block z-50 pointer-events-auto"
      >
        <ul className="font-sans font-medium text-zinc-900 space-y-1 tracking-wider">
          {categories.map((cat, i) => (
            <li key={i} className="text-xs md:text-sm lg:text-base tracking-[0.1em] uppercase">{cat}</li>
          ))}
        </ul>
      </motion.div>

      {/* PAGE 2 NARRATIVE LAYERS (FIXED TO MATCH BACKGROUND IMAGE) */}
      <div className="fixed inset-0 pointer-events-none z-30">
        {/* Desktop English Description - Directly positioned, cleaner structure */}
        <motion.div 
          style={{ 
            y: bgSlideY,
            opacity: p2SpecificOpacity,
            top: topPivot,
            left: `calc(50% + ${dim.w2 / 2}px + 10px)`, // Image center + half-width + 10px gap
            width: `calc(50vw - ${dim.w2 / 2}px - 10px - 3rem)`, 
          }}
          className="absolute hidden lg:block pointer-events-none"
        >
          <div className="relative pointer-events-auto">
            {/* L-WRAP SPACER: This invisible block pushes the text to avoid the fixed labels in the top-right */}
            <div style={{ 
              float: 'right', 
              width: '150px', 
              height: '50px', 
              marginBottom: '10px'
            }} />

            <p className="font-courier text-xs md:text-sm lg:text-base leading-relaxed text-zinc-800 tracking-tight text-left">
              Moving from fashion to tech-art, I merge aesthetic precision with digital practice, seeking the "essence of things" through non-linear discovery and avant-garde tactility.
            </p>
          </div>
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
            style={{ y: p2SpecificY }}
            className="hidden lg:flex absolute left-8 bottom-10 md:left-12 md:bottom-12 flex-col gap-2 md:gap-4 w-full max-w-[50vw] pointer-events-none z-40"
          >
            <div className="bg-[#E97040] p-3 md:p-4 text-white text-sm md:text-base font-sans w-fit max-w-full whitespace-normal shadow-lg pointer-events-auto">
              這邊是我在從服裝設計跨域到科技藝術後所參與的案子。
            </div>
            <div className="bg-[#E97040] p-3 md:p-4 text-white text-sm md:text-base font-sans leading-relaxed shadow-lg w-fit max-w-full whitespace-normal pointer-events-auto">
              讀服裝設計的經驗對我來說是很重要的養分，培養了我的美感跟設計品德。今時今日，音樂、閱讀則是我的日常充電站。最近在讀「正是時候讀叔本華」，很欣賞他說藝術是凝視事物的本質，英語正因為藝術沒有標準答案才會這麼有趣吧！
            </div>
            <div className="bg-[#E97040] p-3 md:p-4 text-white text-sm md:text-base font-sans leading-relaxed shadow-lg w-fit max-w-full whitespace-normal pointer-events-auto">
              我的創作跨足互動裝置藝術、音樂及音效製作、人工智慧生成藝術、平面設計，同時也進行公共藝術提案書撰寫和設計發想。跨領域的經驗帶給我不受限的設計風格。我喜歡運用自己的美感，透過不同媒材創作出各種酷酷的東西：）
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* PAGE 1: COVER CONTENT */}
      <section className="h-screen w-full snap-start relative z-20">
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
          />
        </motion.div>
      </section>

      {/* PAGE 2: DESIGN JOURNEY CONTENT */}
      <section className="h-screen w-full snap-start relative overflow-hidden z-20">
        {/* Combined Mobile/Tablet Fallback (Visible only on small screens) */}
        <div className="lg:hidden flex flex-col items-start justify-center p-6 md:p-12 gap-6 h-full pointer-events-auto bg-zinc-50/50">
          {/* Mobile Categories Header */}
          <div className="w-full text-right">
            <ul className="font-sans font-medium text-zinc-900 space-y-0.5 tracking-wider list-none p-0 m-0">
              {categories.map((cat, i) => (
                <li key={i} className="text-[10px] tracking-[0.1em] uppercase opacity-70">{cat}</li>
              ))}
            </ul>
          </div>

          <div className="relative w-full aspect-[4/3] flex items-center justify-center overflow-hidden shadow-xl rounded-sm">
            <img 
              src={coverBgImage} 
              alt="Design Journey" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10 z-10" />
            <div className="absolute inset-0 z-40 p-4 flex flex-col justify-end">
              <div className="flex flex-col gap-2 w-full max-w-[95%]">
                <div className="bg-[#E97040] p-2 text-white text-[10px] leading-snug shadow-md">
                  這邊是我在從服裝設計跨域到科技藝術後所參與的案子。
                </div>
                <div className="bg-[#E97040] p-2 text-white text-[10px] leading-snug shadow-md">
                  讀服裝設計的經驗對我來說是很重要的養分，培養了我的美感跟設計品德。
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-courier text-[11px] text-zinc-800 leading-relaxed text-left">
              Moving from fashion to tech-art, I merge aesthetic precision with digital practice, seeking the "essence of things" through non-linear discovery and avant-garde tactility.
            </p>
          </div>
        </div>
      </section>

      {/* PAGE 3: PROJECT SHOWCASE (HORIZONTAL) */}
      <section className="h-screen w-full snap-start relative overflow-hidden flex flex-col z-20">
        {/* Large Background Text: MY WORK - Now on TOP with z-20 and pointer-events-none */}
        <motion.div 
          style={{ 
            opacity: p3TitleOpacity,
            y: p3TitleY
          }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 overflow-hidden"
        >
          <h2 
            className="font-courier font-black text-[18vw] leading-none tracking-normal select-none uppercase"
            style={{ 
              color: 'transparent',
              WebkitTextStroke: `2px ${themeColor}`,
            }}
          >
            MY WORK
          </h2>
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
            className="w-full flex-1 relative z-10 flex items-center overflow-x-auto no-scrollbar snap-x snap-mandatory"
          >
          <div className="flex items-center py-20">
            {displayItems.map((item, index) => {
              // CRITICAL: layoutId MUST be unique. Only the middle set should have it.
              const isMiddleSet = index >= items.length && index < items.length * 2;
              const realIndex = index % items.length;
              
              return (
                <div key={`${item.id}-${index}`} className="w-screen shrink-0 flex justify-center">
                  <motion.div
                    layoutId={isMiddleSet ? `project-container-${item.id}` : undefined}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedItem(item)}
                    className="project-item relative shrink-0 w-[80vw] md:w-[65vw] aspect-[16/9] group cursor-pointer snap-center rounded-sm"
                  >
                    {/* Stack Shadow Effect */}
                    <div className="absolute inset-0 bg-black/20 translate-x-4 translate-y-4 -z-10 rounded-sm blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
                    {/* Image Container */}
                    <motion.div 
                      layoutId={isMiddleSet ? `project-image-${item.id}` : undefined}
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
                      layoutId={isMiddleSet ? `project-info-${item.id}` : undefined}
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
        onClose={() => setSelectedItem(null)} 
      />
    </div>
  );
};
