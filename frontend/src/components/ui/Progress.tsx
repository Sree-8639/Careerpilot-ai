import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: Parameters<typeof clsx>) => twMerge(clsx(inputs));

type ProgressVariant = 'default' | 'gradient' | 'indigo' | 'green' | 'red' | 'yellow';

interface ProgressProps {
  value: number; // 0-100
  max?: number;
  variant?: ProgressVariant;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  label?: string;
  showValue?: boolean;
  animate?: boolean;
  className?: string;
}

const variantStyles: Record<ProgressVariant, string> = {
  default: 'bg-gradient-to-r from-indigo-500 to-violet-500',
  gradient: 'bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600',
  indigo: 'bg-indigo-500',
  green: 'bg-gradient-to-r from-emerald-500 to-green-400',
  red: 'bg-gradient-to-r from-red-500 to-rose-400',
  yellow: 'bg-gradient-to-r from-amber-500 to-yellow-400',
};

const sizeStyles = {
  xs: 'h-1',
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
};

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = 'gradient',
  size = 'md',
  label,
  showValue = false,
  animate = true,
  className,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-2">
          {label && <span className="text-sm text-white/60">{label}</span>}
          {showValue && (
            <span className="text-sm font-semibold text-white/80">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div
        ref={ref}
        className={cn(
          'w-full bg-white/8 rounded-full overflow-hidden',
          sizeStyles[size]
        )}
      >
        <motion.div
          initial={animate ? { width: 0 } : { width: `${percentage}%` }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
          className={cn(
            'h-full rounded-full relative overflow-hidden',
            variantStyles[variant]
          )}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer" />
        </motion.div>
      </div>
    </div>
  );
};

// Animated number counter
export const AnimatedNumber: React.FC<{
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}> = ({ value, suffix = '', prefix = '', className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 1500 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Math.round(latest)}${suffix}`;
      }
    });
  }, [springValue, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
};
