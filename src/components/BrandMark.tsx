import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: number;
  variant?: 'plain' | 'badge';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  size = 48,
  variant = 'plain',
}) => {
  const containerClasses =
    variant === 'badge'
      ? 'inline-flex items-center justify-center rounded-xl bg-white/95 px-2.5 py-1.5 shadow-lg ring-1 ring-slate-200/80 shrink-0'
      : 'inline-flex items-center justify-center shrink-0';

  return (
    <span className={`${containerClasses} ${className}`}>
      <img
        src="/assets/aistudio/Logo_9b5293e1.png"
        alt="INHLANZEKO Professional Services logo icon"
        style={{ height: `${size}px` }}
        className="w-auto object-contain select-none"
      />
    </span>
  );
};

