interface RoyalDividerProps {
  tone?: 'gold' | 'navy';
  className?: string;
}

export function RoyalDivider({ tone = 'gold', className = '' }: RoyalDividerProps) {
  const lineColor = tone === 'gold' ? 'bg-[#B8913D]/35' : 'bg-[#172A45]/20';
  const strokeColor = tone === 'gold' ? '#B8913D' : '#172A45';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 max-w-20 ${lineColor}`} />
      <svg width="28" height="12" viewBox="0 0 28 12" fill="none" className="shrink-0">
        <path d="M1 6L6 1L11 6L6 11L1 6Z" stroke={strokeColor} strokeWidth="1" strokeOpacity="0.65" />
        <path d="M10 6L14 2L18 6L14 10L10 6Z" fill={strokeColor} fillOpacity="0.85" />
        <path d="M17 6L22 1L27 6L22 11L17 6Z" stroke={strokeColor} strokeWidth="1" strokeOpacity="0.65" />
      </svg>
      <span className={`h-px flex-1 max-w-20 ${lineColor}`} />
    </div>
  );
}
