
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useAnimationFrame, useScroll } from 'motion/react';
import { Paperclip, ChevronLeft } from 'lucide-react';
import { PHOTOGRAPHY_DATA, PhotographyProject } from '../photographyData';
import { CONTACT_INFO, PORTRAIT_SECTION_CONFIG, BACK_HOME_LOGO } from '../constants';
import { SubPageCover } from './SubPageCover';
import { PixelArrowIndicator } from '../components/PixelArrowIndicator';

interface PhotographyProps {
  onHome?: () => void;
  onDetailViewChange?: (isDetail: boolean) => void;
}

type ViewState = 'PILE' | 'GALLERY' | 'DETAIL';

export const Photography: React.FC<PhotographyProps> = ({ onHome, onDetailViewChange }) => {
  const [view, setView] = useState<ViewState>('PILE');
  const [selectedProject, setSelectedProject] = useState<PhotographyProject | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isSmileyHovered, setIsSmileyHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const rotation = useMotionValue(0);

  useAnimationFrame((_t, delta) => {
    const currentRotation = rotation.get();
    const speed = isSmileyHovered ? 0.45 : 0.045; 
    rotation.set((currentRotation + delta * speed) % 360);
  });

  const [isDetailScrolled, setIsDetailScrolled] = useState(false);
  const detailScrollRef = useRef<HTMLDivElement>(null);

  const detailScrollProgress = useMotionValue(0.05);

  const galleryScrollProgress = useMotionValue(0.05);

  const handleGalleryScrollProgress = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const maxScroll = target.scrollHeight - target.clientHeight;
    galleryScrollProgress.set(maxScroll > 0 ? 0.05 + (target.scrollTop / maxScroll) * 0.95 : 0.05);
  };

  const galleryData = [
    PHOTOGRAPHY_DATA.find(p => p.id === 'p1')!,
    PHOTOGRAPHY_DATA.find(p => p.id === 'p2')!,
    PHOTOGRAPHY_DATA.find(p => p.id === 'p3')!,
    PHOTOGRAPHY_DATA.find(p => p.id === 'p4')!,
    PHOTOGRAPHY_DATA.find(p => p.id === 'p8')!,
    PHOTOGRAPHY_DATA.find(p => p.id === 'p9')!,
    PHOTOGRAPHY_DATA.find(p => p.id === 'p10')!,
    PHOTOGRAPHY_DATA.find(p => p.id === 'p11')!,
    ...PHOTOGRAPHY_DATA.filter(p => !['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11'].includes(p.id)),
    PHOTOGRAPHY_DATA.find(p => p.id === 'p5')!,
    PHOTOGRAPHY_DATA.find(p => p.id === 'p6')!,
    PHOTOGRAPHY_DATA.find(p => p.id === 'p7')!
  ].filter(Boolean);

  const [imageRatios, setImageRatios] = useState<Record<string, number>>({});
  const [isPileLoaded, setIsPileLoaded] = useState(false);

  useEffect(() => {
    // Pre-load image dimensions to determine aspect ratios
    galleryData.forEach(project => {
      const img = new Image();
      img.onload = () => {
        setImageRatios(prev => ({
          ...prev,
          [project.id]: img.width / img.height
        }));
      };
      img.src = project.url;
    });

    const pileItems = [...PHOTOGRAPHY_DATA.slice(0, 11), 
      { id: 'extra-1', url: 'https://emily89717.github.io/images/photography/moodboard3.jpg' },
      { id: 'extra-2', url: 'https://emily89717.github.io/images/photography/moodboard1.jpg' },
      { id: 'extra-3', url: 'https://emily89717.github.io/images/photography/moodboard2.png' },
      { id: 'extra-4', url: 'https://emily89717.github.io/Extra4.png' },
      { id: 'extra-5', url: 'https://emily89717.github.io/Extra5.png' },
      { id: 'extra-6', url: 'https://emily89717.github.io/Extra6.png' }
    ];

    let loadedCount = 0;
    let isLoaded = false;
    
    const checkComplete = () => {
      if (isLoaded) return;
      loadedCount++;
      if (loadedCount >= pileItems.length) {
        isLoaded = true;
        setIsPileLoaded(true);
      }
    };

    pileItems.forEach(item => {
      if (!item.url) {
        checkComplete();
        return;
      }
      const img = new Image();
      img.onload = checkComplete;
      img.onerror = checkComplete;
      img.src = item.url;
    });

    // Fallback: If network is slow or errors aren't caught properly, show anyway after 3.5s
    const fallbackTimer = setTimeout(() => {
      if (!isLoaded) {
        isLoaded = true;
        setIsPileLoaded(true);
      }
    }, 3500);

    return () => clearTimeout(fallbackTimer);
  }, []);

  const changeView = (newView: ViewState) => {
    setView(newView);
    if (onDetailViewChange) {
      onDetailViewChange(newView === 'DETAIL');
    }
  };

  const handleProjectClick = (project: PhotographyProject) => {
    setSelectedProject(project);
    setIsDetailScrolled(false);
    changeView('DETAIL');
  };

  const renderPile = () => {
    // Function to generate a random torn paper clip path
    const getTornPath = (seed: number) => {
      // Simplified jagged edges for a more "torn" look
      return "polygon(0% 2%, 15% 0%, 35% 3%, 55% 0%, 75% 4%, 100% 0%, 98% 35%, 100% 65%, 97% 95%, 75% 100%, 45% 97%, 15% 100%, 0% 98%, 3% 65%, 0% 35%)";
    };

    return (
      <div className="h-full w-full portrait:overflow-y-hidden overflow-hidden bg-[#FDFDFD] relative no-scrollbar scrollable-content">
        
        {/* Pile Content */}
        <div 
          className="portrait:h-[100dvh] h-full w-full flex items-center justify-center cursor-pointer relative z-20 bg-[#FDFDFD]"
          onClick={() => changeView('GALLERY')}
        >
          {/* Background Grid - Restored */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-[0.08]"
            style={{ 
              backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />
          
          {/* Background Texture - Subtle Paper Grain */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />

          {/* Hand-drawn Doodles & Text */}
        <div className="absolute inset-0 pointer-events-none z-[150]">
          {!isPileLoaded && (
            <div className="absolute inset-0 flex items-center justify-center font-noto text-xs text-neutral-400 tracking-widest uppercase">
              Loading...
            </div>
          )}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={isPileLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: 1 }}
            className="absolute top-[4%] left-[5%] text-left max-w-[300px] md:max-w-md"
          >
            <p className="font-noto text-orange-500 text-sm md:text-lg lg:text-xl tracking-tight italic leading-relaxed">
              In 2019, I got my first camera,<br />
              and that's when it all began......
            </p>
          </motion.div>

          {/* Decorative SVG Doodles */}
          <svg className="absolute inset-0 w-full h-full opacity-20 stroke-blue-800 fill-none">
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={isPileLoaded ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 2, delay: 1.5 }}
              d="M100,200 Q150,150 200,250 T300,200" 
              strokeWidth="2" strokeDasharray="5,5"
            />
            <circle cx="85%" cy="20%" r="40" strokeWidth="1" strokeDasharray="2,4" />
            <path d="M80%,70% L85%,75% L80%,80%" strokeWidth="2" />
          </svg>
        </div>

        {/* Scattered Photos & Elements */}
        <div className="relative w-full h-full flex items-center justify-center max-w-7xl z-[200]">
          {[...PHOTOGRAPHY_DATA.slice(0, 11), 
            { id: 'extra-1', url: 'https://emily89717.github.io/images/photography/moodboard3.jpg', title: 'Extra 1' },
            { id: 'extra-2', url: 'https://emily89717.github.io/images/photography/moodboard1.jpg', title: 'Extra 2' },
            { id: 'extra-3', url: 'https://emily89717.github.io/images/photography/moodboard2.png', title: 'Extra 3' },
            { id: 'extra-4', url: 'https://emily89717.github.io/Extra4.png', title: 'Extra 4' },
            { id: 'extra-5', url: 'https://emily89717.github.io/Extra5.png', title: 'Extra 5' },
            { id: 'extra-6', url: 'https://emily89717.github.io/Extra6.png', title: 'Extra 6' }
          ].map((item, index) => {
            // Tightened positions closer to center
            const collageOffsets = [
              { x: '-15vw', y: '-12vh', rotate: -8, scale: 0.9 },
              { x: '12vw', y: '-15vh', rotate: 5, scale: 1.1 },
              { x: '-18vw', y: '8vh', rotate: -4, scale: 1.05 },
              { x: '16vw', y: '12vh', rotate: 12, scale: 0.95 },
              { x: '0vw', y: '-5vh', rotate: -2, scale: 1.1 },
              { x: '-5vw', y: '18vh', rotate: 6, scale: 1.1 },
              { x: '22vw', y: '-2vh', rotate: -10, scale: 0.85 },
              { x: '-24vw', y: '-18vh', rotate: 15, scale: 0.8 },
              { x: '6vw', y: '22vh', rotate: -5, scale: 1.0 },
              { x: '-10vw', y: '-25vh', rotate: 3, scale: 0.9 },
              { x: '28vw', y: '15vh', rotate: -7, scale: 0.95 },
              { x: '-32vw', y: '-5vh', rotate: -12, scale: 1.04 }, // Extra 1
              { x: '20vw', y: '28vh', rotate: 8, scale: 0.85 },  // Extra 2
              { x: '28vw', y: '24vh', rotate: -15, scale: 0.91 }, // Extra 3 (Enlarged 1.3x from 0.7)
              { x: '-20vw', y: '25vh', rotate: 40, scale: 1.5 }, // Extra 4 (Rotated 15deg CCW, moved to -20vw)
              { x: '-35vw', y: '28vh', rotate: -5, scale: 1.2 }, // Extra 5 (Enlarged 1.5x, moved down)
              { x: '-38vw', y: '35vh', rotate: 12, scale: 1.28 }, // Extra 6 (Enlarged 1.5x, moved down)
            ];
            
            const target = collageOffsets[index % collageOffsets.length];
            const isSticker = item.url.toLowerCase().endsWith('.png');
            
            return (
              <motion.div
                key={item.id}
                initial={{ 
                  opacity: 0,
                  scale: 0.5,
                  x: 0,
                  y: 100,
                  rotate: Math.random() * 20 - 10
                }}
                animate={isPileLoaded ? { 
                  opacity: 1,
                  scale: target.scale,
                  x: target.x,
                  y: target.y,
                  rotate: target.rotate,
                } : {
                  opacity: 0,
                  scale: 0.5,
                  x: 0,
                  y: 100,
                }}
                transition={{ 
                  duration: 1.8, 
                  ease: [0.16, 1, 0.3, 1],
                  delay: index * 0.1
                }}
                // Reduced size to 75%
                className="absolute w-32 md:w-44 lg:w-48 group"
                style={{ 
                  zIndex: (item.id === 'u1' || item.id === 'p1') ? 500 : (item.id === 'extra-4' ? 1 : (index === 4 ? 100 : index + 10)),
                }}
              >
                {/* Torn Paper Container */}
                <div 
                  className={`relative p-2 ${isSticker ? '' : 'bg-white shadow-lg'} transition-transform duration-500 group-hover:scale-110 group-hover:z-[200]`}
                  style={{ 
                    clipPath: isSticker ? 'none' : getTornPath(index),
                    filter: isSticker ? 'none' : 'drop-shadow(2px 4px 6px rgba(0,0,0,0.1))'
                  }}
                >
                  <div className="w-full h-full overflow-hidden">
                    <img 
                      src={item.url} 
                      alt={item.title} 
                      className="w-full h-auto contrast-105 brightness-100 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  {/* Subtle Paper Texture Overlay on Image */}
                  {!isSticker && (
                    <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
                  )}
                </div>

                {/* Decorative Elements: Washi Tape or Paperclips - Only for non-stickers */}
                {!isSticker && index % 3 === 0 && (
                  <div 
                    className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-5 bg-blue-800/10 backdrop-blur-[1px] rotate-[-5deg] z-20 border-x border-blue-800/5"
                    style={{ clipPath: 'polygon(0% 10%, 100% 0%, 95% 90%, 5% 100%)' }}
                  />
                )}
                {!isSticker && index % 4 === 1 && (
                  <div className="absolute -top-2 -right-2 w-6 h-10 border-2 border-red-800/30 rounded-full rotate-45 z-20" />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Interaction Hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[250]">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isPileLoaded ? { opacity: 0.4 } : { opacity: 0 }}
            transition={{ delay: 2 }}
            className="font-noto text-[10px] tracking-[0.5em] text-blue-900 uppercase text-center whitespace-nowrap w-full"
          >
            Click to open scrapbook
          </motion.p>
        </div>
        </div>
      </div>
    );
  };

  const handleGalleryScroll = (e: React.WheelEvent) => {
    const container = e.currentTarget;
    if (container.scrollTop === 0 && e.deltaY < -30) {
      changeView('PILE');
    }
  };

  const touchStartRef = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartRef.current === null) return;
    const container = e.currentTarget;
    const touchY = e.touches[0].clientY;
    const deltaY = touchStartRef.current - touchY;

    if (container.scrollTop === 0 && deltaY < -50) {
      changeView('PILE');
      touchStartRef.current = null;
    }
  };

  const renderGallery = () => {
    const patterns2Col = [
      // Pattern 1: Hero: 1-2, Empty: 4
      [
        { type: 'hero', span: 2 },
        { type: 'small', span: 1, photoIndex: 1 },
        { type: 'empty', span: 1 },
        { type: 'text', span: 1 },
        { type: 'small', span: 1, photoIndex: 2 }
      ],
      // Pattern 2: Hero: 4-5, Empty: 2
      [
        { type: 'small', span: 1, photoIndex: 1 },
        { type: 'empty', span: 1 },
        { type: 'smallText', span: 1, photoIndex: 2 },
        { type: 'hero', span: 2 },
        { type: 'small', span: 1, photoIndex: 3 }
      ],
      // Pattern 3: Hero: 2-3, Empty: 5
      [
        { type: 'small', span: 1, photoIndex: 1 },
        { type: 'hero', span: 2 },
        { type: 'small', span: 1, photoIndex: 2 },
        { type: 'empty', span: 1 },
        { type: 'text', span: 1 }
      ],
      // Pattern 4: Hero: 5-6, Empty: 1
      [
        { type: 'empty', span: 1 },
        { type: 'smallText', span: 1, photoIndex: 1 },
        { type: 'small', span: 1, photoIndex: 2 },
        { type: 'small', span: 1, photoIndex: 3 },
        { type: 'hero', span: 2 }
      ],
      // Pattern 5: Hero: 1-2, Empty: 6
      [
        { type: 'hero', span: 2 },
        { type: 'text', span: 1 },
        { type: 'small', span: 1, photoIndex: 1 },
        { type: 'small', span: 1, photoIndex: 2 },
        { type: 'empty', span: 1 }
      ],
      // Pattern 6: Hero: 4-5, Empty: 3
      [
        { type: 'small', span: 1, photoIndex: 1 },
        { type: 'small', span: 1, photoIndex: 2 },
        { type: 'empty', span: 1 },
        { type: 'hero', span: 2 },
        { type: 'smallText', span: 1, photoIndex: 3 }
      ]
    ];

    const patterns3Col = [
      // Pattern 1: Hero: 1-3, Text: 4, Small: 5, Empty: 6
      [
        { type: 'hero', span: 3 },
        { type: 'text', span: 1 },
        { type: 'small', span: 1, photoIndex: 1 },
        { type: 'empty', span: 1 }
      ],
      // Pattern 2: Empty: 1, Hero: 2-4, Small: 5, Text: 6
      [
        { type: 'empty', span: 1 },
        { type: 'hero', span: 3 },
        { type: 'small', span: 1, photoIndex: 1 },
        { type: 'text', span: 1 }
      ],
      // Pattern 3: Small: 1, Text: 2, Empty: 3, Hero: 4-6
      [
        { type: 'small', span: 1, photoIndex: 1 },
        { type: 'text', span: 1 },
        { type: 'empty', span: 1 },
        { type: 'hero', span: 3 }
      ]
    ];

    return (
      <div 
        className="h-full w-full bg-white overflow-y-auto no-scrollbar relative"
        onWheel={handleGalleryScroll}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onScroll={handleGalleryScrollProgress}
      >
        {/* Scrollable Projects Rows */}
        <div className="pt-24 md:pt-48 pb-64 px-6 md:px-12 lg:px-20 max-w-[1200px] mx-auto flex flex-col gap-12 md:gap-8 portrait:gap-16">
          {galleryData.map((project, rowIndex) => {
            const ratio = imageRatios[project.id] || (project.id === 'p1' ? 1.77 : 0.8); // p1 is 16:9, others default to portrait
            const is169 = ratio > 1.5; 
            
            const pattern = is169 
              ? patterns3Col[rowIndex % patterns3Col.length]
              : patterns2Col[rowIndex % patterns2Col.length];
            
            // Find indices of 'small' slots to decide where to show credits
            const smallSlotIndices = pattern
              .map((s, i) => s.type === 'small' ? i : -1)
              .filter(i => i !== -1);
            
            // Pick one index based on rowIndex to make it look "random" but stable
            const creditSlotIndex = smallSlotIndices.length > 0 
              ? smallSlotIndices[rowIndex % smallSlotIndices.length] 
              : -1;
            
            return (
              <React.Fragment key={project.id}>
                {/* Landscape view: complex grid */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="hidden landscape:grid grid-cols-6 gap-6 md:gap-8 w-full items-start"
                >
                  {pattern.map((slot, slotIndex) => {
                    const colSpanClass = slot.span === 3 ? 'col-span-3' : slot.span === 2 ? 'col-span-2' : 'col-span-1';
                    
                    if (slot.type === 'empty') {
                      return <div key={slotIndex} className={colSpanClass} />;
                    }

                    if (slot.type === 'hero') {
                      return (
                        <div key={slotIndex} className={`${colSpanClass} flex flex-col gap-2`}>
                          <div 
                            className="overflow-hidden cursor-pointer group"
                            style={{ aspectRatio: is169 ? '16/9' : '4/5' }}
                            onClick={() => handleProjectClick(project)}
                          >
                            <img 
                              src={project.url} 
                              alt={project.title} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex justify-between font-noto text-[11px] md:text-[13px] tracking-tighter text-black">
                            <span className="font-medium">{project.title}</span>
                            <span className="opacity-40">{project.year || '2024'} / {project.category}</span>
                          </div>
                        </div>
                      );
                    }

                    if (slot.type === 'small') {
                      const photoUrl = project.id === 'p11' 
                        ? project.photos[project.photos.length - 1] 
                        : (project.photos[slot.photoIndex!] || project.url);
                      return (
                        <div key={slotIndex} className={`${colSpanClass} flex flex-col gap-2`}>
                          <div 
                            className="aspect-[3/4] overflow-hidden cursor-pointer group"
                            onClick={() => handleProjectClick(project)}
                          >
                            <img 
                              src={photoUrl} 
                              alt="" 
                              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          {/* Credits for Model/MUA */}
                          {slotIndex === creditSlotIndex && (project.model || project.MUA) && (
                            <p className="mt-2 font-noto text-[11px] leading-relaxed text-black">
                              {project.model && <>Model: {project.model}<br /></>}
                              {project.MUA && <>MUA: {project.MUA}</>}
                            </p>
                          )}
                        </div>
                      );
                    }

                    if (slot.type === 'text') {
                      return (
                        <div key={slotIndex} className={`${colSpanClass} self-start`}>
                          {project.shortDesc && (
                            <p className="font-noto text-[11px] md:text-xs leading-relaxed text-black/60 italic whitespace-pre-wrap">
                              {project.shortDesc}
                            </p>
                          )}
                        </div>
                      );
                    }

                    if (slot.type === 'smallText') {
                      const photoUrl = project.id === 'p11' 
                        ? project.photos[project.photos.length - 1] 
                        : (project.photos[slot.photoIndex!] || project.url);
                      return (
                        <div key={slotIndex} className={`${colSpanClass} flex flex-col gap-4`}>
                          <div 
                            className="aspect-[1/1] overflow-hidden cursor-pointer group"
                            onClick={() => handleProjectClick(project)}
                          >
                            <img 
                              src={photoUrl} 
                              alt="" 
                              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          {project.shortDesc && (
                            <p className="font-noto text-[10px] md:text-[11px] leading-relaxed text-black/50 whitespace-pre-wrap mt-1">
                              {project.shortDesc}
                            </p>
                          )}
                        </div>
                      );
                    }

                    return null;
                  })}
                </motion.div>

                {/* Portrait view: Simple large image with title */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="portrait:flex landscape:hidden flex-col gap-4 w-full cursor-pointer group relative"
                  onClick={() => handleProjectClick(project)}
                >
                  <div className="w-full relative overflow-hidden rounded-sm bg-neutral-100" style={{ aspectRatio: is169 ? '16/9' : '4/5' }}>
                    <img src={project.url} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
                  </div>
                  <PixelArrowIndicator 
                    className="absolute top-1/2 -translate-y-1/2 right-4" 
                  />
                  <div className="flex justify-between items-center font-noto text-xs text-black">
                    <span className="font-medium text-sm leading-tight">{project.title}</span>
                    <span className="opacity-50 text-[10px]">{project.year || '2024'} / {project.category}</span>
                  </div>
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Smiley Home Logo */}
        <div className="mt-20 flex justify-center pb-32 relative z-[150]">
          <motion.div 
            className="w-16 h-16 md:w-20 md:h-20 cursor-pointer"
            style={{ rotate: rotation }}
            onMouseEnter={() => setIsSmileyHovered(true)}
            onMouseLeave={() => setIsSmileyHovered(false)}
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

        {/* Background Noise/Grain */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.04] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

        {/* Vertical Progress Bar UI */}
        <motion.div 
          className="fixed top-0 right-0 h-[100dvh] w-[4px] z-[999] origin-top bg-[#E97040]"
          style={{ scaleY: galleryScrollProgress }}
        />
      </div>
    );
  };

  const handleDetailScroll = (e: React.UIEvent<HTMLDivElement>) => {
    // Only update state when value changes to prevent unnecessary re-renders
    const target = e.currentTarget;
    const isScrolled = target.scrollTop > 50;
    if (isDetailScrolled !== isScrolled) {
      setIsDetailScrolled(isScrolled);
    }
    
    // Update progress
    const maxScroll = target.scrollHeight - target.clientHeight;
    detailScrollProgress.set(maxScroll > 0 ? 0.05 + (target.scrollTop / maxScroll) * 0.95 : 0.05);
  };

  const renderDetail = () => (
    <div 
      ref={detailScrollRef}
      onScroll={handleDetailScroll}
      className="h-full w-full bg-white overflow-y-auto no-scrollbar p-8 md:p-20 relative"
    >
      {/* Fixed Back Button */}
      <motion.button 
        onClick={() => changeView('GALLERY')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.05, delay: 0 } }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="fixed top-[max(env(safe-area-inset-top,0px)+1.5rem,1.5rem)] left-6 md:left-12 z-[250] cursor-pointer pointer-events-auto flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-md text-black md:bg-transparent md:shadow-none md:p-4 md:-ml-4 md:-mt-4 md:text-neutral-800 md:w-auto md:h-auto md:hover:-translate-x-1 transition-transform duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="md:w-[28px] md:h-[28px]">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
      </motion.button>

      <div className="max-w-7xl mx-auto mt-16">
        {/* Detail Header */}
        <div className="flex justify-between items-end mb-20 md:mb-32">
          <div>
            <button 
              onClick={() => changeView('GALLERY')}
              className="font-noto text-sm mb-8 hover:line-through"
            >
              ← BACK TO GALLERY
            </button>
            <h2 className="font-noto text-4xl md:text-7xl text-black leading-none font-medium">
              {selectedProject?.title}
            </h2>
            {(selectedProject?.model || selectedProject?.MUA) && (
              <p className="mt-6 font-noto text-[10px] md:text-[12px] text-black/60 tracking-widest leading-relaxed">
                {selectedProject?.model && <>Model: {selectedProject.model}<br /></>}
                {selectedProject?.MUA && <>MUA: {selectedProject.MUA}</>}
              </p>
            )}
            {selectedProject?.shortDesc && (
              <p className="mt-4 font-noto text-sm md:text-base text-black/80 max-w-lg leading-relaxed whitespace-pre-wrap">
                {selectedProject.shortDesc}
              </p>
            )}
          </div>
          <div className="text-right hidden md:block">
            <p className="font-noto text-sm text-black/40 tracking-widest italic">
              {selectedProject?.category} / {selectedProject?.year || '2024'}
            </p>
          </div>
        </div>

        {/* Neat Grid of Photos */}
        <div className="flex flex-col gap-12 md:gap-24">
          {selectedProject?.photos.map((photo, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full flex justify-center"
            >
              <div className="w-full flex justify-center">
                <img 
                  src={photo} 
                  alt={`${selectedProject.title}-${idx}`}
                  className="max-h-[85vh] w-auto object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-40 flex justify-center pb-32">
          <motion.div 
            className="w-16 h-16 md:w-20 md:h-20 cursor-pointer"
            style={{ rotate: rotation }}
            onMouseEnter={() => setIsSmileyHovered(true)}
            onMouseLeave={() => setIsSmileyHovered(false)}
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

      {/* Vertical Progress Bar UI */}
      <motion.div 
        className="fixed top-0 right-0 h-[100dvh] w-[4px] z-[999] origin-top bg-[#E97040]"
        style={{ scaleY: detailScrollProgress }}
      />
    </div>
  );

  return (
    <div className="h-full w-full relative overflow-hidden bg-white">
      <AnimatePresence mode="wait">
        {view === 'PILE' && (
          <motion.div
            key="PILE"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full absolute inset-0 z-10"
          >
            {renderPile()}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {(view === 'GALLERY' || view === 'DETAIL') && (
          <motion.div
            key="GALLERY"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full absolute inset-0 z-20"
          >
            {renderGallery()}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {view === 'DETAIL' && (
          <motion.div
            key="DETAIL"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full w-full absolute inset-0 z-30"
          >
            {renderDetail()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
