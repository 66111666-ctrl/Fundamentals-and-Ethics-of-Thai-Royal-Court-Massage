import { ExternalLink, PlaySquare } from 'lucide-react';
import {
  DEMO_VIDEO_SOURCE_URL,
  SECTION_HEADERS,
  VIDEO_UI,
} from '../data/content';
import type { Lang } from '../types';
import { buildSafeYouTubeEmbedUrl } from '../utils/navigation';
import { SectionHeader } from './SectionHeader';

interface VideoSectionProps {
  lang: Lang;
}

export function VideoSection({ lang }: VideoSectionProps) {
  const header = SECTION_HEADERS.video;
  const embedUrl = buildSafeYouTubeEmbedUrl(DEMO_VIDEO_SOURCE_URL);

  return (
    <section
      id="video"
      className="bg-[#EEF3F7] py-16 sm:py-20 lg:py-24 scroll-mt-16 border-t border-[#172A45]/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={header.number}
          title={header.title[lang]}
          subtitle={header.subtitle[lang]}
          lang={lang}
        />

        <figure className="bg-white border border-[#B8913D]/60 p-3 sm:p-5 shadow-sm">
          <div className="relative w-full aspect-[4/3] bg-[#0F1D32] overflow-hidden border border-[#172A45]/15">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={VIDEO_UI.frameTitle[lang]}
                className="w-full h-full border-0"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-slate-200 p-6 text-center">
                <PlaySquare className="w-10 h-10 text-[#C9A85C]" aria-hidden="true" />
                <p className="text-sm">{VIDEO_UI.frameTitle[lang]}</p>
              </div>
            )}
          </div>

          <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-1">
            <div>
              <p className="font-display text-lg font-semibold text-[#172A45]">
                {VIDEO_UI.frameTitle[lang]}
              </p>
              <p className="text-sm text-[#4A5C72]">{VIDEO_UI.note[lang]}</p>
            </div>
            <a
              href={DEMO_VIDEO_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold border border-[#172A45]/25 rounded-sm text-[#172A45] hover:bg-[#172A45] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>{VIDEO_UI.openExternal[lang]}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
