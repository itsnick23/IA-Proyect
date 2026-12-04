export type ThemeName = 'warm' | 'corporate' | 'modern' | 'minimal';

export const themes = {
  warm: {
    name: 'Cálido y Energético',
    bgMain: '#FEFCE8',        // bg-light-surface
    sidebar: '#FFFFFF',       // bg-light-surface-container-lowest
    border: '#E5DEC0',        // border-light-outline-variant
    textMain: '#1C1917',      // text-light-on-surface
    textMuted: '#57534E',     // text-light-on-surface-variant
    primary: '#FFB534',       // bg-light-primary
    primaryText: '#111111',   // text-light-on-primary
    primaryHover: '#F59E0B',  // bg-light-primary-container
    cardWhite: '#FFFFFF',
    cardGray: '#FCF8DC',
    darkCard: '#242018',
    darkCardText: '#FEFCE8',
    success: '#DCFCE7',
    successText: '#14532D',
    warning: '#FEF3C7',
    warningText: '#78350F',
  },
  corporate: {
    name: 'Elegante y Corporativo',
    bgMain: '#F3F2F1',
    sidebar: '#FFFFFF',
    border: '#E1DFDD',
    textMain: '#252423',
    textMuted: '#605E5C',
    primary: '#008272',
    primaryText: '#FFFFFF',
    primaryHover: '#006B5E',
    cardWhite: '#FFFFFF',
    cardGray: '#FAF9F8',
    darkCard: '#252423',
    darkCardText: '#FFFFFF',
    success: '#DCFCE7',
    successText: '#14532D',
    warning: '#FEF3C7',
    warningText: '#78350F',
  },
  modern: {
    name: 'Moderno y Productivo',
    bgMain: '#F4F5F7',
    sidebar: '#FFFFFF',
    border: '#DFE1E6',
    textMain: '#172B4D',
    textMuted: '#5E6C84',
    primary: '#0079BF',
    primaryText: '#FFFFFF',
    primaryHover: '#00629B',
    cardWhite: '#FFFFFF',
    cardGray: '#EBECF0',
    darkCard: '#172B4D',
    darkCardText: '#FFFFFF',
    success: '#DCFCE7',
    successText: '#14532D',
    warning: '#FEF3C7',
    warningText: '#78350F',
  },
  minimal: {
    name: 'Audaz y Minimalista',
    bgMain: '#FFFFFF',
    sidebar: '#FFFFFF',
    border: '#E5E5E5',
    textMain: '#111111',
    textMuted: '#595959',
    primary: '#BD081C',
    primaryText: '#FFFFFF',
    primaryHover: '#990616',
    cardWhite: '#FFFFFF',
    cardGray: '#F7F7F7',
    darkCard: '#111111',
    darkCardText: '#FFFFFF',
    success: '#DCFCE7',
    successText: '#14532D',
    warning: '#FEF3C7',
    warningText: '#78350F',
  }
};