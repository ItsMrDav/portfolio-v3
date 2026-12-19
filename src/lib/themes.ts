export interface Theme {
  name: string;
  key: string;
  colors: {
    primaryStart: string;
    primaryEnd: string;
    primary: string;
  };
}

export const themes: Theme[] = [
  {
    name: 'Cosmic Purple',
    key: 'cosmic',
    colors: {
      primaryStart: '#6366f1',
      primaryEnd: '#8b5cf6',
      primary: '#7c3aed'
    }
  },
  {
    name: 'Ocean Blue',
    key: 'ocean',
    colors: {
      primaryStart: '#0ea5e9',
      primaryEnd: '#06b6d4',
      primary: '#0891b2'
    }
  },
  {
    name: 'Emerald Night',
    key: 'emerald',
    colors: {
      primaryStart: '#10b981',
      primaryEnd: '#34d399',
      primary: '#059669'
    }
  },
  {
    name: 'Sunset Fusion',
    key: 'sunset',
    colors: {
      primaryStart: '#f59e0b',
      primaryEnd: '#ef4444',
      primary: '#d97706'
    }
  },
  {
    name: 'Cyber Pink',
    key: 'cyber',
    colors: {
      primaryStart: '#ec4899',
      primaryEnd: '#d946ef',
      primary: '#be185d'
    }
  }
];

export const getTheme = (key: string): Theme | undefined => {
  return themes.find(t => t.key === key);
};

export const setTheme = (key: string): void => {
  if (typeof window !== 'undefined') {
    document.documentElement.setAttribute('data-theme', key === 'cosmic' ? '' : key);
    localStorage.setItem('theme', key);
  }
};

export const getStoredTheme = (): string => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('theme') || 'cosmic';
  }
  return 'cosmic';
};
