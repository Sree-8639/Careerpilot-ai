import React from 'react';
import { ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: Parameters<typeof clsx>) => twMerge(clsx(inputs));

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export const Select: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  label,
  error,
  hint,
  placeholder,
  disabled,
  className,
  id,
}) => {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-white/70 mb-1.5"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          className={cn(
            'w-full appearance-none bg-white/5 border rounded-xl px-4 py-3 text-sm',
            'focus:outline-none transition-all duration-200 cursor-pointer',
            'pr-10',
            error
              ? 'border-red-500/50 text-white/90 focus:border-red-500'
              : 'border-white/10 text-white/90 focus:border-indigo-500/50 hover:border-white/20',
            disabled && 'opacity-50 cursor-not-allowed',
            className
          )}
        >
          {placeholder && (
            <option value="" disabled className="bg-gray-900">
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
              className="bg-gray-900 text-white"
            >
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">
          <ChevronDown size={16} />
        </div>
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">⚠ {error}</p>}
      {hint && !error && <p className="mt-1.5 text-xs text-white/40">{hint}</p>}
    </div>
  );
};
