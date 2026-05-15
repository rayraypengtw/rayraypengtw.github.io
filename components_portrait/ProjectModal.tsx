
import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { GalleryItem } from '../types';
import { AudioPlayer } from './AudioPlayer';

interface ProjectModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  selectedIndex?: number | null;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ item, onClose, selectedIndex }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const detailScrollProgress = useMotionValue(0.05);

  const handleClose = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    onClose();
  };

  const handleDetailScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const maxScroll = target.scrollHeight - target.clientHeight;
    detailScrollProgress.set(maxScroll > 0 ? 0.05 + (target.scrollTop / maxScroll) * 0.95 : 0.05);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div 
          key="modal"
          ref={scrollRef}
          onScroll={handleDetailScroll}
          className="fixed inset-0 z-[100] h-[100dvh] w-screen flex flex-col overflow-y-auto no-scrollbar scrollable-content"
          initial={{ pointerEvents: 'none' }}
          animate={{ pointerEvents: 'auto' }}
          exit={{ pointerEvents: 'none' }}
        >
          {/* Background layer */}
          <motion.div 
             className="fixed inset-0 bg-white -z-10"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0, transition: { duration: 0.05, delay: 0 } }}
             transition={{ duration: 0.4 }}
          />

          {/* Close Button */}
          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.05, delay: 0 } }}
            transition={{ duration: 0.3, delay: 0.2 }}
            onClick={handleClose}
            className="fixed top-[max(env(safe-area-inset-top,0px)+1.5rem,1.5rem)] left-6 md:left-12 z-[250] cursor-pointer pointer-events-auto flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-md text-black md:bg-transparent md:shadow-none md:p-4 md:-ml-4 md:-mt-4 md:text-neutral-800 md:w-auto md:h-auto md:hover:-translate-x-1 transition-transform duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="md:w-[28px] md:h-[28px]">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </motion.button>

          {/* Vertical Progress Bar UI */}
          <motion.div 
            className="fixed top-0 right-0 h-[100dvh] w-[4px] z-[999] origin-top bg-[#E97040]"
            style={{ scaleY: detailScrollProgress }}
          />

          <div className="w-full">
            {/* Hero Section */}
            <motion.div 
              layoutId={`project-image-${item.id}-${selectedIndex}`}
              layout
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{ willChange: "transform, border-radius" }}
              className="relative w-full h-[70vh] overflow-hidden bg-black"
            >
              <img 
                src={item.url} 
                alt={item.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${item.id}/1920/1080`;
                }}
              />
              
              {/* Gradient Scrim for readable text */}
              <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0, transition: { duration: 0.05, delay: 0 } }}
                 transition={{ duration: 0.3, delay: 0.2 }}
                 className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-10" 
              />

              {/* Floating Info */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.05, delay: 0 } }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="absolute bottom-6 left-6 right-6 md:bottom-12 md:left-24 z-20 flex flex-col items-start text-left"
              >
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 font-sans text-white font-bold drop-shadow-lg">
                  <span className="text-2xl md:text-4xl leading-tight">{item.title}</span>
                  <div className="flex flex-row items-center gap-2 md:gap-4 opacity-80 text-sm md:text-2xl font-normal md:font-bold">
                    <span>/ {item.category}</span>
                    <span>/ {item.year || '2025'}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Cover Credit - Positioned exactly below photo on white background */}
            {item.coverCredit && (
              <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0, transition: { duration: 0.05, delay: 0 } }}
                 transition={{ duration: 0.3, delay: 0.2 }}
                 className="w-full px-8 md:px-24 flex justify-end bg-white"
              >
                <div className="pt-2 pb-2 z-20">
                  <span className="font-mono text-[10px] text-zinc-400 tracking-[0.2em] uppercase">
                    Photo by {item.coverCredit}
                  </span>
                </div>
              </motion.div>
            )}

            {/* Content Section */}
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0, transition: { duration: 0.05, delay: 0 } }}
               transition={{ duration: 0.3, delay: 0.2 }}
               className="max-w-7xl mx-auto px-6 md:px-24 py-4 md:py-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
                {/* Left Column: Description & Media */}
                <div className="lg:col-span-8 space-y-24">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="min-h-[200px] space-y-10"
                  >
                    {item.leadText && (
                      <motion.h3 
                        layout
                        className="font-sans text-2xl md:text-5xl text-zinc-900 font-bold leading-[1.1] tracking-tight antialiased max-w-3xl"
                        style={{ transform: 'translateZ(0)' }}
                      >
                        {item.leadText}
                      </motion.h3>
                    )}

                    {/* MOBILE ONLY: Metadata & Tools */}
                    <div className="block lg:hidden border-b border-zinc-100 pb-8 mb-8">
                      <div className="space-y-12">
                        {/* Audio Section */}
                        {item.audioUrls && item.audioUrls.length > 0 && (
                          <div className="space-y-6">
                            <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">Soundscapes</h4>
                            {item.audioUrls.map((url, idx) => (
                              <AudioPlayer key={idx} url={url} label={`Track 0${idx + 1}`} />
                            ))}
                          </div>
                        )}

                        {/* Meta Info */}
                        <div className="space-y-12">
                          <div className="grid grid-cols-1 gap-8">
                            <div>
                              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-2">Expertise</span>
                              <span className="font-sans text-lg text-zinc-900 font-medium">{item.category}</span>
                            </div>
                            <div>
                              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-2">Year</span>
                              <span className="font-sans text-lg text-zinc-900 font-medium">{item.year || "2025"}</span>
                            </div>
                          </div>

                          {item.developedWith && (
                            <div>
                              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-4">Tools & Tech</span>
                              <div className="flex flex-wrap gap-2">
                                {item.developedWith.split(',').map((tool, i) => (
                                  <span key={i} className="px-3 py-1 border border-zinc-200 font-mono text-[10px] text-zinc-600">
                                    {tool.trim()}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {item.description && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="font-sans text-lg md:text-xl text-zinc-600 leading-relaxed whitespace-pre-line max-w-2xl"
                      >
                        {item.description}
                      </motion.div>
                    )}

                    {item.descriptionEn && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed whitespace-pre-line max-w-2xl italic"
                      >
                        {item.descriptionEn}
                      </motion.div>
                    )}
                  </motion.div>


                  {/* Publication Images Block */}
                  {item.publicationImages && item.publicationImages.length > 0 && (
                    <div className="space-y-12">
                      <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">發表照片</h4>
                      <div className="space-y-8">
                        {item.publicationImages.map((img, idx) => (
                          <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="w-full overflow-hidden shadow-xl aspect-[4/3]"
                          >
                            <img 
                              src={img} 
                              alt={`Publication ${idx}`} 
                              referrerPolicy="no-referrer" 
                              className="w-full h-full object-cover" 
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://picsum.photos/seed/pub-${idx}/1200/900`;
                              }}
                            />
                          </motion.div>
                        ))}
                        {item.publicationCaption && (
                          <p className="font-mono text-[10px] text-zinc-400 text-right italic">
                            {item.publicationCaption}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Software Screenshots Block */}
                  {item.softwareScreenshots && item.softwareScreenshots.length > 0 && (
                    <div className="space-y-12">
                      <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">軟體截圖</h4>
                      <div className="space-y-8">
                        {item.softwareScreenshots.map((img, idx) => (
                          <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="w-full overflow-hidden shadow-xl aspect-[4/3]"
                          >
                            <img 
                              src={img} 
                              alt={`Software ${idx}`} 
                              referrerPolicy="no-referrer" 
                              className="w-full h-full object-cover" 
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://picsum.photos/seed/soft-${idx}/1200/900`;
                              }}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* YouTube Videos */}
                  {item.youtubeIds && item.youtubeIds.length > 0 && (
                    <div className="space-y-12">
                      <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">Video Documentation</h4>
                      {item.youtubeIds.map((id) => (
                        <div key={id} className="aspect-video w-full shadow-lg">
                          <iframe
                            src={`https://www.youtube.com/embed/${id}`}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Workflow Steps */}
                  {item.workflowSteps && item.workflowSteps.length > 0 && (
                    <div className="space-y-48 mt-32">
                      {item.workflowSteps.map((step, index) => (
                        <div key={step.id} className="relative">
                          {/* Step Header */}
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
                            <div className="lg:col-span-1">
                              <span 
                                className="font-display text-8xl opacity-10 leading-none select-none" 
                                style={{ color: step.color || '#000' }}
                              >
                                {step.number.padStart(2, '0')}
                              </span>
                            </div>
                            <div className="lg:col-span-11 pt-4">
                              <div className="flex flex-col md:flex-row md:items-end gap-4 mb-6">
                                <h4 className="font-sans font-bold text-3xl md:text-4xl text-zinc-900 tracking-tight">
                                  {step.title}
                                </h4>
                                <span className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400 pb-1">
                                  {step.subtitle}
                                </span>
                              </div>
                              <p className="font-sans text-lg text-zinc-600 max-w-3xl leading-relaxed whitespace-pre-line">
                                {step.description}
                              </p>
                            </div>
                          </div>

                          {/* Step Images - Dynamic Grid */}
                          <div className={`grid gap-4 ${
                            step.images.length === 1 ? 'grid-cols-1' : 
                            step.images.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
                            step.images.length === 3 ? 'grid-cols-1 md:grid-cols-2' :
                            'grid-cols-1 md:grid-cols-2 lg:grid-cols-2'
                          }`}>
                            {step.images.map((img, i) => (
                              <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={`group relative overflow-hidden bg-zinc-50 aspect-[4/3] ${
                                  i === 0 && step.images.length > 2 ? 'md:col-span-2' : ''
                                }`}
                              >
                                <img 
                                  src={img} 
                                  alt={`${step.title} ${i}`} 
                                  referrerPolicy="no-referrer" 
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                  onError={(e) => {
                                    // Fallback for broken images
                                    (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${step.id}-${i}/1200/800?blur=2`;
                                  }}
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                              </motion.div>
                            ))}
                          </div>
                          
                          {/* Connector Line (except for last item) */}
                          {index !== item.workflowSteps.length - 1 && (
                            <div className="absolute -bottom-24 left-1/2 w-px h-12 bg-zinc-100 hidden lg:block" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Process Images */}
                  {item.processImageUrl && (
                    <div className="mt-24 w-full shadow-lg">
                      <img src={item.processImageUrl} alt="Process" referrerPolicy="no-referrer" className="w-full h-auto" />
                    </div>
                  )}
                  {item.processImages && item.processImages.length > 0 && (
                    <div className="space-y-12 mt-24">
                      {item.processImages.map((img, idx) => (
                        <div key={idx} className="w-full shadow-lg">
                          <img src={img} alt={`Process ${idx}`} referrerPolicy="no-referrer" className="w-full h-auto" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Column: Metadata & Tools */}
                <div className="hidden lg:block lg:col-span-4">
                  <div className="sticky top-32 space-y-16">
                    {/* Audio Section */}
                    {item.audioUrls && item.audioUrls.length > 0 && (
                      <div className="space-y-6">
                        <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">Soundscapes</h4>
                        {item.audioUrls.map((url, idx) => (
                          <AudioPlayer key={idx} url={url} label={`Track 0${idx + 1}`} />
                        ))}
                      </div>
                    )}

                    {/* Meta Info */}
                    <div className="space-y-12 border-t border-zinc-100 pt-12">
                      <div className="grid grid-cols-1 gap-8">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-2">Expertise</span>
                          <span className="font-sans text-lg text-zinc-900 font-medium">{item.category}</span>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-2">Year</span>
                          <span className="font-sans text-lg text-zinc-900 font-medium">{item.year || "2025"}</span>
                        </div>
                      </div>

                      {item.developedWith && (
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-4">Tools & Tech</span>
                          <div className="flex flex-wrap gap-2">
                            {item.developedWith.split(',').map((tool, i) => (
                              <span key={i} className="px-3 py-1 border border-zinc-200 font-mono text-[10px] text-zinc-600">
                                {tool.trim()}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Images (Moved to bottom of content section, outside the main grid) */}
              {item.additionalImages && item.additionalImages.length > 0 && (
                <div className="mt-32 space-y-12">
                  <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">Additional Details</h4>
                  <div className={`grid gap-6 ${
                    item.additionalImages.length === 1 
                      ? 'grid-cols-1' 
                      : (item.aspectRatio 
                          ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' 
                          : (item.additionalImages.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
                             item.additionalImages.length === 3 ? 'grid-cols-1 md:grid-cols-2' :
                             'grid-cols-1 md:grid-cols-2'))
                  }`}>
                    {item.additionalImages.map((img, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`overflow-hidden shadow-xl ${
                          item.aspectRatio 
                            ? '' 
                            : (idx === 0 && item.additionalImages.length > 2 ? 'md:col-span-2 aspect-[2048/804]' : 'aspect-[4/3]')
                        }`}
                        style={item.aspectRatio ? { aspectRatio: item.aspectRatio } : {}}
                      >
                        <img 
                          src={img} 
                          alt={`Detail ${idx}`} 
                          referrerPolicy="no-referrer" 
                          className="w-full h-full object-cover" 
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://picsum.photos/seed/detail-${idx}/1200/900`;
                          }}
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Project Team Section */}
              {item.projectTeam && (
                <div className="mt-32 pt-16 border-t border-zinc-100">
                  <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400 mb-8">製作團隊 Project Team</h4>
                  <div className="font-sans text-base text-zinc-500 leading-relaxed whitespace-pre-line max-w-2xl">
                    {item.projectTeam}
                  </div>
                </div>
              )}
            </motion.div>
            
            {/* Footer space */}
            <div className="w-full py-24"></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
