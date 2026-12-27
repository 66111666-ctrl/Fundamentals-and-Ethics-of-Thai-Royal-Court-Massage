export type Lang = 'th' | 'en';

export interface BilingualText {
  th: string;
  en: string;
}

export interface EtiquetteCardData {
  id: number;
  number: string;
  shortTitle: BilingualText;
  summary: BilingualText;
  detail: BilingualText;
}

export type SafetyIconKey =
  | 'thermometer'
  | 'flame'
  | 'hand'
  | 'shield-alert'
  | 'activity'
  | 'bone'
  | 'heart-pulse'
  | 'alert-circle'
  | 'baby'
  | 'wrench'
  | 'move'
  | 'user-round'
  | 'utensils'
  | 'alert-triangle';

export interface SafetyItem {
  id: string;
  icon: SafetyIconKey;
  title: BilingualText;
  note?: BilingualText;
}

export type PoseCategory = 'therapist' | 'receiver';

export interface PreparationImage {
  src: string;
  subLabel?: BilingualText;
  alt: BilingualText;
}

export interface PreparationPose {
  id: string;
  category: PoseCategory;
  figureNumber: number;
  name: BilingualText;
  caption: BilingualText;
  images: PreparationImage[];
}

export interface RhythmPhase {
  id: 'ease' | 'emphasize' | 'hold';
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  relativeDepth: number;
}

export interface PressureLevel {
  id: 'light' | 'medium' | 'heavy';
  percent: number;
  label: BilingualText;
  detail: BilingualText;
}

export interface BreathCountItem {
  id: 'short' | 'long';
  name: BilingualText;
  seconds: string;
  unit: BilingualText;
  usage: BilingualText;
  description: BilingualText;
  maxBarPercent: number;
}

export type SequenceGroup = 'supine' | 'sidelying';

export interface LineSequenceStep {
  step: number;
  group: SequenceGroup;
  figureNumber: number;
  image: string;
  title: BilingualText;
  summary: BilingualText;
  details: {
    th: string[];
    en: string[];
  };
  caption: BilingualText;
  timingNote?: BilingualText;
}

export interface NavItem {
  id: string;
  label: BilingualText;
}
