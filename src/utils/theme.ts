import { AccentTheme } from '../types';

export interface ThemeColors {
  name: string;
  accent: string;
  accentHover: string;
  accentBg: string;
  accentBorder: string;
  accentGlow: string;
  textAccent: string;
  badgeBg: string;
  badgeText: string;
  dotColor: string;
}

export const THEME_CONFIGS: Record<AccentTheme, ThemeColors> = {
  cyan: {
    name: 'Electric Blue',
    accent: '#3B82F6',
    accentHover: '#2563EB',
    accentBg: 'rgba(59, 130, 246, 0.15)',
    accentBorder: 'rgba(59, 130, 246, 0.45)',
    accentGlow: 'rgba(59, 130, 246, 0.35)',
    textAccent: 'text-blue-400',
    badgeBg: 'bg-blue-500/15',
    badgeText: 'text-blue-300',
    dotColor: '#3B82F6',
  },
  amber: {
    name: 'Electric Amber',
    accent: '#F59E0B',
    accentHover: '#D97706',
    accentBg: 'rgba(245, 158, 11, 0.15)',
    accentBorder: 'rgba(245, 158, 11, 0.45)',
    accentGlow: 'rgba(245, 158, 11, 0.35)',
    textAccent: 'text-amber-400',
    badgeBg: 'bg-amber-500/15',
    badgeText: 'text-amber-300',
    dotColor: '#F59E0B',
  },
  emerald: {
    name: 'Laser Emerald',
    accent: '#10B981',
    accentHover: '#059669',
    accentBg: 'rgba(16, 185, 129, 0.15)',
    accentBorder: 'rgba(16, 185, 129, 0.45)',
    accentGlow: 'rgba(16, 185, 129, 0.35)',
    textAccent: 'text-emerald-400',
    badgeBg: 'bg-emerald-500/15',
    badgeText: 'text-emerald-300',
    dotColor: '#10B981',
  },
  violet: {
    name: 'Hyper Violet',
    accent: '#A855F7',
    accentHover: '#9333EA',
    accentBg: 'rgba(168, 85, 247, 0.15)',
    accentBorder: 'rgba(168, 85, 247, 0.45)',
    accentGlow: 'rgba(168, 85, 247, 0.35)',
    textAccent: 'text-purple-400',
    badgeBg: 'bg-purple-500/15',
    badgeText: 'text-purple-300',
    dotColor: '#A855F7',
  }
};
