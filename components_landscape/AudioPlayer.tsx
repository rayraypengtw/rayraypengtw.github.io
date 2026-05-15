
import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

interface AudioPlayerProps {
  url: string;
  label?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ url, label }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        // Pause other audio elements
        document.querySelectorAll('audio').forEach(el => {
          if (el !== audioRef.current) (el as HTMLAudioElement).pause();
        });
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener('pause', handlePause);
    return () => audio.removeEventListener('pause', handlePause);
  }, []);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  return (
    <div className="flex items-center gap-4 bg-zinc-900/50 backdrop-blur-md p-4 rounded-2xl border border-white/5 mb-4">
      <button 
        onClick={togglePlay}
        className="w-10 h-10 bg-white text-zinc-950 rounded-full flex items-center justify-center hover:scale-105 transition-transform shrink-0"
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
      </button>
      <div className="flex-1 flex flex-col gap-1.5">
        <div className="flex justify-between items-center">
          <span className="font-mono text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
            {label || 'Audio Preview'}
          </span>
          <Volume2 size={12} className="text-zinc-600" />
        </div>
        <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full bg-white transition-all duration-100" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <audio 
        ref={audioRef} 
        src={url} 
        onTimeUpdate={handleTimeUpdate} 
        onEnded={() => setIsPlaying(false)} 
      />
    </div>
  );
};
