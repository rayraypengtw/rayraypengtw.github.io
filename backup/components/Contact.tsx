import React from 'react';
import { CONTACT_INFO, THEME_COLORS, ARTIST_NAME } from '../constants';

export const Contact: React.FC = () => {
  return (
    <div className="h-full w-full relative flex flex-col justify-between bg-white p-6 md:p-12 overflow-hidden">
      
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 z-0"></div>

      <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center">
        <p 
          className="font-mono text-black font-bold mb-8 animate-pulse px-4 py-1.5 rounded-full text-xs tracking-widest"
          style={{ backgroundColor: THEME_COLORS.primary }}
        >
          LET'S BUILD SOMETHING UNIQUE
        </p>
        
        <a href={`mailto:${CONTACT_INFO.email}`} className="group relative">
           <h2 className="text-[8vw] md:text-[6vw] font-black text-black leading-none group-hover:text-transparent group-hover:text-outline transition-all duration-500 tracking-tighter">
             {CONTACT_INFO.email}
           </h2>
           <div 
             className="h-1 md:h-2 w-0 group-hover:w-full transition-all duration-700 mx-auto mt-6 rounded-full"
             style={{ backgroundColor: THEME_COLORS.secondary }}
           ></div>
        </a>

        <div className="mt-20 flex flex-wrap justify-center gap-6">
           <a 
            href="#" 
            className="px-10 py-5 border-2 border-black text-black font-mono font-bold text-sm transition-all rounded-full hover:bg-black hover:text-white shadow-xl hover:shadow-none hover:scale-95"
          >
             INSTAGRAM
           </a>
           <a 
            href="#" 
            className="px-10 py-5 border-2 border-black text-black font-mono font-bold text-sm transition-all rounded-full hover:bg-black hover:text-white shadow-xl hover:shadow-none hover:scale-95"
          >
             LINKEDIN
           </a>
        </div>
      </div>

      <div className="relative z-10 w-full flex justify-between items-end border-t border-black/10 pt-8 pb-4">
         <div className="font-mono text-[10px] md:text-xs text-gray-400 font-bold tracking-widest leading-loose">
            <p className="text-black">TAIPEI, TAIWAN</p>
            <p>{CONTACT_INFO.phone}</p>
         </div>
         <h1 className="font-black text-2xl md:text-4xl text-black tracking-tighter uppercase">
           {ARTIST_NAME}<span className="inline-block w-2.5 h-2.5 rounded-sm ml-1" style={{ backgroundColor: THEME_COLORS.primary }}></span>
         </h1>
      </div>
    </div>
  );
};
