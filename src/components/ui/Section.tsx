// src/components/ui/Section.tsx
import React from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ id, className = '', children }) => (
  <section id={id} className={`section ${className}`}>
    <div className="section-inner">{children}</div>
  </section>
);
