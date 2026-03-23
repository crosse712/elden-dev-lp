import React from 'react';
import { motion } from 'motion/react';

export const Sticker = ({ children, className = '', rotate = '-2deg' }: { children: React.ReactNode, className?: string, rotate?: string }) => (
  <motion.div 
    initial={{ scale: 0, rotate: 0 }}
    whileInView={{ scale: 1, rotate }}
    viewport={{ once: true }}
    className={`sticker ${className}`}
  >
    {children}
  </motion.div>
);

export const Tape = ({ className = '', rotate = '-15deg' }: { className?: string, rotate?: string }) => (
  <div 
    className={`tape ${className}`} 
    style={{ transform: `rotate(${rotate})` }}
  />
);

export const ScrapbookCard = ({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number, key?: React.Key }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    viewport={{ once: true }}
    className={`scrapbook-card ${className}`}
  >
    {children}
  </motion.div>
);

export const Doodle = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`font-handwriting text-electric-blue pointer-events-none ${className}`}>
    {children}
  </div>
);
