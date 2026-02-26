import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  glow = false,
  padding = 'md',
  onClick,
}) => {
  return (
    <motion.div
      className={`
        bg-dark-secondary-100/50 backdrop-blur-xl
        border border-dark-secondary-300/30
        rounded-2xl
        ${paddingStyles[padding]}
        ${hover ? 'hover:shadow-card-hover hover:-translate-y-1' : ''}
        ${glow ? 'shadow-glow' : 'shadow-card'}
        transition-all duration-500
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      whileHover={hover ? { y: -5 } : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default Card;
