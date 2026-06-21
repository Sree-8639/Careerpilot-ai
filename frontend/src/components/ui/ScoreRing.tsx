import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: Parameters<typeof clsx>) => twMerge(clsx(inputs));

interface ScoreRingProps {
  score: number; // 0-100
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  className?: string;
  animate?: boolean;
  showScore?: boolean;
  gradientId?: string;
  colorScheme?: 'indigo' | 'green' | 'red' | 'yellow' | 'dynamic';
}

const getColor = (score: number, scheme: string) => {
  if (scheme === 'dynamic') {
    if (score >= 80) return { start: '#10b981', end: '#34d399' };
    if (score >= 60) return { start: '#6366f1', end: '#8b5cf6' };
    if (score >= 40) return { start: '#f59e0b', end: '#fbbf24' };
    return { start: '#ef4444', end: '#f87171' };
  }
  const map: Record<string, { start: string; end: string }> = {
    indigo: { start: '#6366f1', end: '#8b5cf6' },
    green: { start: '#10b981', end: '#34d399' },
    red: { start: '#ef4444', end: '#f87171' },
    yellow: { start: '#f59e0b', end: '#fbbf24' },
  };
  return map[scheme] || map.indigo;
};

export const ScoreRing: React.FC<ScoreRingProps> = ({
  score,
  size = 140,
  strokeWidth = 10,
  label,
  sublabel,
  className,
  animate = true,
  showScore = true,
  gradientId = 'scoreRingGrad',
  colorScheme = 'dynamic',
}) => {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true });

  const clampedScore = Math.min(Math.max(score, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = ((100 - clampedScore) / 100) * circumference;
  const colors = getColor(clampedScore, colorScheme);

  // Unique IDs to avoid SVG conflicts
  const uniqueGradId = `${gradientId}-${Math.random().toString(36).slice(2, 7)}`;
  const shadowId = `shadow-${uniqueGradId}`;

  return (
    <div className={cn('relative inline-flex flex-col items-center', className)}>
      <div className="relative">
        <svg
          ref={ref}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          <defs>
            <linearGradient id={uniqueGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colors.start} />
              <stop offset="100%" stopColor={colors.end} />
            </linearGradient>
            <filter id={shadowId}>
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />

          {/* Progress Arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#${uniqueGradId})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={animate ? { strokeDashoffset: circumference } : { strokeDashoffset: progress }}
            animate={
              isInView
                ? { strokeDashoffset: progress }
                : { strokeDashoffset: circumference }
            }
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
            filter={`url(#${shadowId})`}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {showScore && (
            <motion.div
              initial={animate ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="text-center"
            >
              <span
                className="font-bold tabular-nums"
                style={{
                  fontSize: size * 0.22,
                  color: colors.end,
                  textShadow: `0 0 20px ${colors.start}40`,
                }}
              >
                {Math.round(clampedScore)}
              </span>
              <span
                className="text-white/40"
                style={{ fontSize: size * 0.1 }}
              >
                /100
              </span>
            </motion.div>
          )}
        </div>
      </div>

      {label && (
        <p className="mt-2 text-sm font-semibold text-white/80 text-center">{label}</p>
      )}
      {sublabel && (
        <p className="text-xs text-white/40 text-center">{sublabel}</p>
      )}
    </div>
  );
};
