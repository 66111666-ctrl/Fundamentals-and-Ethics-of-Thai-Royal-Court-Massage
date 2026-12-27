import type { Lang } from '../types';
import { RoyalDivider } from './RoyalDivider';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle: string;
  lang: Lang;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark';
}

export function SectionHeader({
  number,
  title,
  subtitle,
  lang,
  align = 'center',
  theme = 'light',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';
  const isCenter = align === 'center';

  return (
    <div className={`mb-10 md:mb-14 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}>
      <p
        className={`text-sm font-medium tracking-wider mb-2 tabular-nums ${
          isDark ? 'text-[#C9A85C]' : 'text-[#8C6B23]'
        }`}
      >
        {lang === 'th' ? `หัวข้อที่ ${number}` : `Section ${number}`}
      </p>
      <h2
        className={`font-display text-3xl sm:text-4xl font-semibold leading-tight text-balance ${
          isDark ? 'text-white' : 'text-[#172A45]'
        }`}
      >
        {title}
      </h2>
      {isCenter ? (
        <RoyalDivider tone="gold" className="my-5" />
      ) : (
        <div className="my-4 h-px w-24 bg-[#B8913D]" aria-hidden="true" />
      )}
      <p
        className={`text-base sm:text-lg leading-relaxed ${
          isDark ? 'text-slate-200' : 'text-[#4A5C72]'
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}
