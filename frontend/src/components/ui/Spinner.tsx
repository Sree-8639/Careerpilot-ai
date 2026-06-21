import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: Parameters<typeof clsx>) => twMerge(clsx(inputs));

type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface SpinnerProps {
  size?: SpinnerSize;
  className?: string;
  color?: string;
}

const sizeMap: Record<SpinnerSize, number> = {
  xs: 14,
  sm: 18,
  md: 24,
  lg: 36,
  xl: 48,
};

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  className,
  color = 'currentColor',
}) => {
  const px = sizeMap[size];

  return (
    <svg
      className={cn('animate-spin', className)}
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke={color}
        strokeOpacity="0.2"
        strokeWidth="3"
      />
      <path
        d="M12 2C6.477 2 2 6.477 2 12"
        stroke="url(#spinnerGrad)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="spinnerGrad" x1="2" y1="2" x2="12" y2="22">
          <stop stopColor="#6366f1" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  );
};

// Full-page loading spinner
export const PageSpinner: React.FC = () => (
  <div className="fixed inset-0 bg-gray-950 flex items-center justify-center z-50">
    <div className="text-center">
      <Spinner size="xl" className="text-indigo-500 mx-auto" />
      <p className="mt-4 text-white/50 text-sm">Loading CareerPilot...</p>
    </div>
  </div>
);

// Inline loading state
export const InlineSpinner: React.FC<{ text?: string }> = ({ text = 'Loading...' }) => (
  <div className="flex items-center gap-2 text-white/50">
    <Spinner size="sm" />
    <span className="text-sm">{text}</span>
  </div>
);
