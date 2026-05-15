import React from 'react';
import { SectionId } from '../types';

interface SectionProps {
  id: SectionId;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, children, className = '' }) => {
  return (
    <section
      id={id}
      className={`h-[100dvh] w-full relative overflow-hidden shrink-0 ${className}`}
    >
      {children}
    </section>
  );
};