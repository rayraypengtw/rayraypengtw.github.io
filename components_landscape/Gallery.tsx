
import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GalleryItem } from '../types';
import { SubPageCover } from './SubPageCover';
import { NewMediaArtCover } from './NewMediaArtCover';
import { ProjectModal } from './ProjectModal';

interface GalleryProps {
  title: string;
  subtitle?: string;
  items: GalleryItem[];
  themeColor?: string;
  coverBgImage?: string;
  logoUrl?: string; 
  coverBottomRightText?: string;
  onHome?: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({ 
  title, 
  subtitle = "", 
  items, 
  themeColor = "#E97040",
  coverBgImage = "https://picsum.photos/seed/gallery/1920/1080?grayscale",
  logoUrl,
  coverBottomRightText = "更多作品",
  onHome
}) => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: contentScrollProgress } = useScroll({
    container: containerRef,
    target: contentRef,
    offset: ["start end", "start start"]
  });

  const contentOpacity = useTransform(contentScrollProgress, [0, 1], [0, 1]);
  const pointerEvents = useTransform(contentScrollProgress, (v) => v > 0.5 ? 'auto' : 'none');

  return (
    <div ref={containerRef} className="h-full w-full bg-zinc-950 overflow-y-auto scrollable-content no-scrollbar">
      {/* Cover Section */}
      <div className="relative h-[100dvh] w-full z-0">
        {logoUrl ? (
          <NewMediaArtCover 
            title={title}
            subtitle={subtitle}
            bgImage={coverBgImage}
            logoUrl={logoUrl}
            onHomeClick={onHome}
            containerRef={containerRef}
          />
        ) : (
          <SubPageCover 
            title={title}
            subtitle={subtitle}
            bgImage={coverBgImage}
            bottomLeftText="↓ 下滑捲動"
            bottomRightText={coverBottomRightText}
            onHomeClick={onHome}
            containerRef={containerRef}
          />
        )}
      </div>

      <motion.div 
        id="content-section-landscape"
        ref={contentRef}
        style={{ 
          opacity: contentOpacity,
          backgroundColor: themeColor,
          pointerEvents: pointerEvents
        }}
        className="relative z-10 min-h-[100dvh] w-full flex flex-col overflow-hidden"
      >
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.1),transparent_70%)]"></div>
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        </div>

        {/* Header */}
        <div className="relative z-10 px-8 md:px-20 pt-32 md:pt-48 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="font-courier text-5xl md:text-8xl lg:text-[10vw] text-white leading-none uppercase tracking-tighter mb-6">
              [{title.toUpperCase()}]
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-mono text-[10px] text-white/30 tracking-widest flex items-center gap-4"
          >
            <span className="w-12 h-px bg-white/20"></span>
            {items.length} INDEXED PROJECTS
          </motion.div>
        </div>

        {/* Grid Layout - Refined & Airy */}
        <div className="relative z-10 p-8 md:p-20 mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-24">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden mb-8">
                  <div className="aspect-[4/5] overflow-hidden rounded-sm">
                    <img 
                      src={item.url} 
                      alt={item.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                    />
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                    <span className="font-mono text-[10px] text-white bg-zinc-950 px-6 py-2 rounded-full tracking-widest">VIEW</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-white/30">
                      {item.year || '2024'} / {item.category}
                    </span>
                    <span className="font-display text-xl text-white/10 group-hover:text-white/40 transition-colors">
                      {index + 1 < 10 ? `0${index + 1}` : index + 1}
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-2xl text-white group-hover:translate-x-2 transition-transform duration-500 uppercase tracking-tight">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Spacer to ensure we can scroll enough to trigger the fade */}
      <div className="h-[400px] bg-zinc-950" />

      {/* Project Modal */}
      <ProjectModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
    </div>
  );
};


