import type { Lang, SequenceGroup } from '../types';

/**
 * Extracts a YouTube video ID from standard watch, short youtu.be, or embed URLs.
 */
export function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        const v = parsed.searchParams.get('v');
        return v && /^[A-Za-z0-9_-]{11}$/.test(v) ? v : null;
      }
      const segments = parsed.pathname.split('/').filter(Boolean);
      if ((segments[0] === 'embed' || segments[0] === 'shorts') && segments[1]) {
        return /^[A-Za-z0-9_-]{11}$/.test(segments[1]) ? segments[1] : null;
      }
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Builds a privacy-enhanced non-autoplaying YouTube embed URL.
 */
export function buildSafeYouTubeEmbedUrl(sourceUrl: string): string | null {
  const id = extractYouTubeId(sourceUrl);
  if (!id) return null;
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=0&rel=0&modestbranding=1`;
}

/**
 * Clamps and steps within a 1-based sequence range.
 */
export function clampStep(step: number, total: number): number {
  if (total <= 0) return 1;
  return Math.min(Math.max(1, Math.round(step)), total);
}

export function getNextStep(currentStep: number, delta: number, total: number): number {
  return clampStep(currentStep + delta, total);
}

/**
 * Formats figure prefix strictly matching Thai/English textbook style.
 */
export function formatFigureLabel(figureNumber: number, lang: Lang): string {
  return lang === 'th' ? `ภาพที่ ${figureNumber}` : `Figure ${figureNumber}`;
}

/**
 * Toggles language between Thai ('th') and English ('en').
 */
export function toggleLanguage(current: Lang): Lang {
  return current === 'th' ? 'en' : 'th';
}

/**
 * Returns the posture group key for an 8-step basic line sequence index (1-based).
 */
export function getSequenceGroupForStep(step: number): SequenceGroup {
  return step <= 3 ? 'supine' : 'sidelying';
}
