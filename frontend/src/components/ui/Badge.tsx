import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: Parameters<typeof clsx>) => twMerge(clsx(inputs));

type BadgeVariant =
  | 'default'
  | 'indigo'
  | 'violet'
  | 'green'
  | 'red'
  | 'yellow'
  | 'blue'
  | 'orange'
  | 'pink'
  | 'gray';

type BadgeSize = 'xs' | 'sm' | 'md';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-white/10 text-white/70 border border-white/10',
  indigo: 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30',
  violet: 'bg-violet-500/20 text-violet-300 border border-violet-500/30',
  green: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
  red: 'bg-red-500/20 text-red-300 border border-red-500/30',
  yellow: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
  blue: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
  orange: 'bg-orange-500/20 text-orange-300 border border-orange-500/30',
  pink: 'bg-pink-500/20 text-pink-300 border border-pink-500/30',
  gray: 'bg-gray-500/20 text-gray-300 border border-gray-500/30',
};

const sizeStyles: Record<BadgeSize, string> = {
  xs: 'px-1.5 py-0.5 text-[10px] gap-1',
  sm: 'px-2.5 py-0.5 text-xs gap-1.5',
  md: 'px-3 py-1 text-sm gap-2',
};

const dotColorStyles: Record<BadgeVariant, string> = {
  default: 'bg-white/50',
  indigo: 'bg-indigo-400',
  violet: 'bg-violet-400',
  green: 'bg-emerald-400',
  red: 'bg-red-400',
  yellow: 'bg-amber-400',
  blue: 'bg-blue-400',
  orange: 'bg-orange-400',
  pink: 'bg-pink-400',
  gray: 'bg-gray-400',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  dot = false,
  icon,
  className,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full flex-shrink-0',
            dotColorStyles[variant]
          )}
        />
      )}
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
