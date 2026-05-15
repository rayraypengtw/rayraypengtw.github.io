import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  delay?: number;
  pauseIndex?: number;
  pauseDuration?: number;
  backtrackCount?: number;
  className?: string;
  onComplete?: () => void;
}

export const Typewriter: React.FC<TypewriterProps> = ({ 
  text, 
  delay = 100, 
  pauseIndex, 
  pauseDuration = 500, 
  backtrackCount = 2,
  className,
  onComplete
}) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isBacktracking, setIsBacktracking] = useState(false);
  const [hasBacktracked, setHasBacktracked] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (isComplete && onComplete) {
      onComplete();
    }
  }, [isComplete, onComplete]);

  // Default pause index to roughly the middle if not provided
  const targetPauseIndex = pauseIndex ?? Math.floor(text.length / 2);

  useEffect(() => {
    if (isComplete) return;

    const timeout = setTimeout(() => {
      if (isPaused) {
        setIsPaused(false);
        setIsBacktracking(true);
        return;
      }

      if (isBacktracking) {
        if (currentIndex > targetPauseIndex - backtrackCount) {
          setCurrentText(prev => prev.slice(0, -1));
          setCurrentIndex(prev => prev - 1);
        } else {
          setIsBacktracking(false);
          setHasBacktracked(true);
        }
        return;
      }

      if (currentIndex < text.length) {
        // Normal typing
        if (currentIndex === targetPauseIndex && !hasBacktracked && !isPaused) {
          setIsPaused(true);
          return;
        }

        setCurrentText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      } else {
        setIsComplete(true);
      }
    }, isPaused ? pauseDuration : delay);

    return () => clearTimeout(timeout);
  }, [currentIndex, isPaused, isBacktracking, text, delay, pauseDuration, targetPauseIndex, backtrackCount, hasBacktracked, isComplete]);

  return (
    <span className={className}>
      {currentText}
      {!isComplete && <span className="animate-pulse">|</span>}
    </span>
  );
};
