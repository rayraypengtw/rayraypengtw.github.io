import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../constants';
import { ProjectModal } from './ProjectModal';
import { Project } from '../types';

interface GalleryProps {
  onHome?: () => void;
}

export const Gallery: React.FC<GalleryProps> = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="h-full w-full bg-[#fdfdfd] overflow-y-auto no-scrollbar relative">
      {/* Background Grid - Consistent with project style */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{ 
          backgroundImage: `linear-gradient(#e8e8e8 1px, transparent 1px), linear-gradient(90deg, #e8e8e8 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 pt-48 pb-64 px-6 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
        {/* Cover Text Block */}
        <div className="mb-32 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-4"
          >
            <span className="w-12 h-[1px] bg-black"></span>
            <span className="font-mono text-xs tracking-[0.5em] uppercase opacity-40">Portfolio</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-courier text-5xl md:text-8xl tracking-tight text-black flex flex-col leading-[0.9]"
          >
            <span>SELECTED</span>
            <span className="ml-12 md:ml-24">WORKS</span>
          </motion.h2>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Image Container */}
              <div className="aspect-[4/5] overflow-hidden bg-zinc-100 relative mb-6">
                <motion.img 
                  src={project.coverImage} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                
                {/* Year Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 font-mono text-[10px] tracking-widest">
                  {project.year || '2024'}
                </div>
              </div>

              {/* Text Content */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-courier text-2xl tracking-tighter group-hover:text-[#e85d00] transition-colors duration-300 uppercase">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[9px] opacity-30 tracking-[0.3em] uppercase">
                    {project.category}
                  </span>
                </div>
                {project.miniDesc && (
                    <p className="font-sans text-[11px] leading-relaxed opacity-40 line-clamp-2 mt-1">
                      {project.miniDesc}
                    </p>
                )}
                
                {/* Custom Label (e.g., photo by...) */}
                {project.customLabel && (
                  <div className="mt-4 pt-4 border-t border-black/5">
                    <span className="font-noto text-[10px] md:text-[11px] text-black italic opacity-60">
                      {project.customLabel}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Noise/Grain */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* Modal Integration */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};
