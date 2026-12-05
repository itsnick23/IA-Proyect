export type ThemeColor = 'corporate' | 'minimal' | 'green' | 'warm';
export type ThemeMode = 'light' | 'dark';

export const themes = {
  corporate: {
    name: 'Predeterminado (Monocromático)',
    light: {
      // Modo Claro: Blancos, grises y textos oscuros
      bgMain: '#F4F5F7',       
      sidebar: '#FFFFFF',      
      border: '#DFE1E6',       
      textMain: '#172B4D',     
      textMuted: '#5E6C84',    
      primary: '#172B4D',      // Botones principales en azul muy oscuro/negro
      primaryText: '#FFFFFF',  
      cardWhite: '#FFFFFF',    
      cardGray: '#F4F5F7',     
      darkCard: '#172B4D',     
      darkCardText: '#FFFFFF', 
      warning: '#FFE2B7',      
      warningText: '#78350F', 
    },
    dark: {
      // Modo Oscuro: Los colores exactos del código que enviaste
      bgMain: '#0E0F10',       // light-surface
      sidebar: '#17181A',      // light-surface-container-lowest
      border: '#2E3035',       // light-outline-variant
      textMain: '#F3F4F5',     // light-on-surface
      textMuted: '#A3A7AE',    // light-on-surface-variant
      primary: '#F3F4F5',      // light-primary (Blanco)
      primaryText: '#111111',  // light-on-primary (Negro para contraste)
      cardWhite: '#17181A',    // Fondo de tarjetas
      cardGray: '#202124',     // Fondos secundarios
      darkCard: '#222428',     // light-inverse-surface
      darkCardText: '#F3F4F5', 
      warning: '#422006', 
      warningText: '#FDE68A',
    }
  },
  minimal: {
    name: 'Rojo (Minimalista)',
    light: {
      bgMain: '#FFFFFF', sidebar: '#FFFFFF', border: '#E5E5E5', textMain: '#111111', textMuted: '#595959',
      primary: '#BD081C', primaryText: '#FFFFFF', cardWhite: '#FFFFFF', cardGray: '#F7F7F7',
      darkCard: '#111111', darkCardText: '#FFFFFF', warning: '#FEF3C7', warningText: '#78350F',
    },
    dark: {
      bgMain: '#0E0F10', sidebar: '#17181A', border: '#2E3035', textMain: '#F3F4F5', textMuted: '#A3A7AE',
      primary: '#BD081C', primaryText: '#FFFFFF', cardWhite: '#17181A', cardGray: '#202124',
      darkCard: '#222428', darkCardText: '#F3F4F5', warning: '#422006', warningText: '#FDE68A',
    }
  },
  green: {
    name: 'Verde (Moderno)',
    light: {
      bgMain: '#F4F5F7', sidebar: '#FFFFFF', border: '#DFE1E6', textMain: '#172B4D', textMuted: '#5E6C84',
      primary: '#519839', primaryText: '#FFFFFF', cardWhite: '#FFFFFF', cardGray: '#EBECF0',
      darkCard: '#172B4D', darkCardText: '#FFFFFF', warning: '#FEF3C7', warningText: '#78350F',
    },
    dark: {
      bgMain: '#0D1117', sidebar: '#161B22', border: '#2E3744', textMain: '#F0F4F8', textMuted: '#9AA6B8',
      primary: '#66B54A', primaryText: '#0B1A08', cardWhite: '#161B22', cardGray: '#1F2630',
      darkCard: '#1D293D', darkCardText: '#F0F4F8', warning: '#422006', warningText: '#FDE68A',
    }
  },
  warm: {
    name: 'Amarillo (Cálido)',
    light: {
      bgMain: '#FEFCE8', sidebar: '#FFFFFF', border: '#E5DEC0', textMain: '#1C1917', textMuted: '#57534E',
      primary: '#FFB534', primaryText: '#111111', cardWhite: '#FFFFFF', cardGray: '#FCF8DC',
      darkCard: '#242018', darkCardText: '#FEFCE8', warning: '#FEF3C7', warningText: '#78350F',
    },
    dark: {
      bgMain: '#12110E', sidebar: '#1B1914', border: '#363128', textMain: '#FBF8EC', textMuted: '#B8B09C',
      primary: '#FFB534', primaryText: '#111111', cardWhite: '#1B1914', cardGray: '#24211A',
      darkCard: '#242018', darkCardText: '#FBF8EC', warning: '#422006', warningText: '#FDE68A',
    }
  }
};