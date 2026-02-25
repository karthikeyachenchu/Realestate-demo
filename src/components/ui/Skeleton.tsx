import React from 'react';
import { motion } from 'framer-motion';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'card';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'shimmer' | 'none';
}

const variantStyles = {
  text: 'rounded h-4',
  circular: 'rounded-full',
  rectangular: 'rounded-xl',
  card: 'rounded-2xl',
};

const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'rectangular',
  width,
  height,
  animation = 'shimmer',
}) => {
  const animationStyles = {
    pulse: 'animate-pulse',
    shimmer: 'shimmer-bg',
    none: '',
  };

  return (
    <motion.div
      className={`
        bg-dark-secondary-200/50
        ${variantStyles[variant]}
        ${animationStyles[animation]}
        ${className}
      `}
      style={{
        width: width,
        height: height,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    />
  );
};

// Property Card Skeleton
export const PropertyCardSkeleton: React.FC = () => {
  return (
    <div className="property-card overflow-hidden">
      <Skeleton variant="rectangular" height={256} className="w-full" />
      <div className="p-6 space-y-4">
        <div className="flex justify-between">
          <Skeleton variant="text" width="60%" height={24} />
          <Skeleton variant="text" width="20%" height={24} />
        </div>
        <Skeleton variant="text" width="40%" height={16} />
        <div className="flex justify-between">
          <Skeleton variant="text" width="20%" height={16} />
          <Skeleton variant="text" width="20%" height={16} />
          <Skeleton variant="text" width="20%" height={16} />
          <Skeleton variant="text" width="15%" height={16} />
        </div>
        <Skeleton variant="rectangular" height={48} className="w-full" />
      </div>
    </div>
  );
};

// Property Detail Skeleton
export const PropertyDetailSkeleton: React.FC = () => {
  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Skeleton variant="text" width="30%" height={16} className="mb-6" />
        <Skeleton variant="rectangular" height={600} className="w-full mb-4" />
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} variant="rectangular" width={96} height={96} />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton variant="rectangular" height={200} className="w-full" />
            <Skeleton variant="rectangular" height={150} className="w-full" />
            <Skeleton variant="rectangular" height={200} className="w-full" />
          </div>
          <div className="space-y-6">
            <Skeleton variant="rectangular" height={250} className="w-full" />
            <Skeleton variant="rectangular" height={200} className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
