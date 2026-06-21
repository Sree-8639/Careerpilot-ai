import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: Parameters<typeof clsx>) => twMerge(clsx(inputs));

type CardVariant = 'default' | 'glow' | 'solid' | 'bordered' | 'elevated';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
  animate?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

const variantStyles: Record<CardVariant, string> = {
  default:
    'bg-white/5 backdrop-blur-xl border border-white/10',
  glow:
    'bg-white/5 backdrop-blur-xl border border-indigo-500/20 shadow-[0_0_25px_rgba(99,102,241,0.15)]',
  solid:
    'bg-gray-900/80 backdrop-blur-xl border border-white/8',
  bordered:
    'bg-transparent border border-white/15',
  elevated:
    'bg-white/8 backdrop-blur-2xl border border-white/12 shadow-2xl',
};

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-10',
};

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className,
  onClick,
  hover = true,
  animate = true,
  padding = 'md',
}) => {
  const Component = animate ? motion.div : 'div';
  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        ...(onClick
          ? {
              whileHover: { scale: 1.01, transition: { duration: 0.2 } },
              whileTap: { scale: 0.99 },
            }
          : hover
          ? {
              whileHover: {
                borderColor: 'rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(255,255,255,0.07)',
                transition: { duration: 0.2 },
              },
            }
          : {}),
      }
    : {};

  return (
    <Component
      className={cn(
        'rounded-2xl transition-all duration-300',
        variantStyles[variant],
        paddingStyles[padding],
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      {...motionProps}
    >
      {children}
    </Component>
  );
};

// Card sub-components
export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <div className={cn('mb-4', className)}>{children}</div>
);

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <h3 className={cn('text-lg font-semibold text-white', className)}>{children}</h3>
);

export const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <p className={cn('text-sm text-white/50 mt-1', className)}>{children}</p>
);

export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => <div className={cn('', className)}>{children}</div>;

export const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <div className={cn('mt-4 pt-4 border-t border-white/8', className)}>{children}</div>
);
