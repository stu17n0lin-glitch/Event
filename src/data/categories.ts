import { CategoryInfo, EventCategory } from '../types';

export const CATEGORIES: Record<EventCategory, CategoryInfo> = {
  food: {
    id: 'food',
    label: 'Food',
    icon: 'restaurant',
    accentColor: '#c2a37d', // Champagne Gold
    dotColor: '#c2a37d',
    badgeBg: 'rgba(194, 163, 125, 0.18)',
    badgeText: '#e5cfb4',
    cardBg: '#141414',
    cardActiveBg: '#2a221a',
  },
  work: {
    id: 'work',
    label: 'Work',
    icon: 'work',
    accentColor: '#7ea5d9', // Steel Blue
    dotColor: '#7ea5d9',
    badgeBg: 'rgba(126, 165, 217, 0.18)',
    badgeText: '#abc7f5',
    cardBg: '#141414',
    cardActiveBg: '#182433',
  },
  personal: {
    id: 'personal',
    label: 'Personal',
    icon: 'favorite',
    accentColor: '#e09f87', // Warm Rose Gold
    dotColor: '#e09f87',
    badgeBg: 'rgba(224, 159, 135, 0.18)',
    badgeText: '#f2bead',
    cardBg: '#141414',
    cardActiveBg: '#2d1e19',
  },
  health: {
    id: 'health',
    label: 'Health',
    icon: 'fitness_center',
    accentColor: '#73b692', // Sage Green
    dotColor: '#73b692',
    badgeBg: 'rgba(115, 182, 146, 0.18)',
    badgeText: '#9edeb9',
    cardBg: '#141414',
    cardActiveBg: '#17271e',
  },
  other: {
    id: 'other',
    label: 'Other',
    icon: 'event',
    accentColor: '#a890d3', // Amethyst / Silver Violet
    dotColor: '#a890d3',
    badgeBg: 'rgba(168, 144, 211, 0.18)',
    badgeText: '#cbbae8',
    cardBg: '#141414',
    cardActiveBg: '#241b2e',
  },
};
