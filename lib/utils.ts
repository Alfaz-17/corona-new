import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugifyText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
}

const BRAND_SLUG_OVERRIDES: Record<string, string> = {
  'schinder electric': 'schneider-electric',
  'schinder-electric': 'schneider-electric',
  'mitsubishi eletric': 'mitsubishi-electric',
  'mitsubishi-eletric': 'mitsubishi-electric',
};

const BRAND_DISPLAY_OVERRIDES: Record<string, string> = {
  'abb': 'ABB',
  'jrc': 'JRC',
  'schinder electric': 'Schneider Electric',
  'schneider electric': 'Schneider Electric',
  'mitsubishi eletric': 'Mitsubishi Electric',
  'mitsubishi electric': 'Mitsubishi Electric',
  'rolls royce': 'Rolls-Royce',
  'rolls-royce': 'Rolls-Royce',
};

export function brandToSlug(name: string): string {
  const cleaned = name.trim().toLowerCase();
  if (BRAND_SLUG_OVERRIDES[cleaned]) {
    return BRAND_SLUG_OVERRIDES[cleaned];
  }
  return cleaned
    .replace(/[^\w\s-]+/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatBrandDisplayName(rawName: string): string {
  const normalized = decodeURIComponent(rawName)
    .trim()
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .toLowerCase();
  if (BRAND_DISPLAY_OVERRIDES[normalized]) {
    return BRAND_DISPLAY_OVERRIDES[normalized];
  }
  return normalized.replace(/\b\w/g, (l) => l.toUpperCase());
}
