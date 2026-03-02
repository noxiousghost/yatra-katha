'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}

const directionMap = {
  up: { y: -60, x: 0 },
  down: { y: 60, x: 0 },
  left: { y: 0, x: -60 },
  right: { y: 0, x: 60 },
};

export default function ScrollReveal({
  children,
  delay = 0,
  direction = 'down',
  className = '',
}: ScrollRevealProps) {
  const { x, y } = directionMap[direction];

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, filter: 'blur(16px)' }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0, 0.35, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
