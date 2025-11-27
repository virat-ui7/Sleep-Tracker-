'use client';

import { HTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  animated?: boolean;
}

export const Card = ({ children, animated = false, className = '', ...props }: CardProps) => {
  const Component = animated ? motion.div : 'div';

  return (
    <Component
      className={`bg-white border border-border rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-200 ${className}`}
      whileHover={animated ? { y: -2 } : {}}
      {...props}
    >
      {children}
    </Component>
  );
};

