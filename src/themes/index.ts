export interface Theme {
  id: string;
  name: string;
  colors: string[]; // 3-4 hex colors for swatch preview
  supportsDark: boolean;
  supportsLight: boolean;
}

export const themes: Theme[] = [
  {
    id: 'neumorphism',
    name: 'Neumorphism',
    colors: ['#e0e5ec', '#a3b1c6', '#ffffff', '#6366f1'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    colors: ['#0f1117', '#1a1d29', '#7c8aff', '#a5b4ff'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'swiss-modernism',
    name: 'Swiss Modernism',
    colors: ['#ffffff', '#000000', '#f5f5f5', '#ff0000'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'neubrutalism',
    name: 'Neubrutalism',
    colors: ['#ffeb3b', '#ff5252', '#000000', '#2196f3'],
    supportsDark: false,
    supportsLight: true,
  },
  {
    id: 'brutalism',
    name: 'Brutalism',
    colors: ['#ffffff', '#000000', '#ff0000', '#0000ff'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'flat-design',
    name: 'Flat Design',
    colors: ['#3498db', '#e74c3c', '#2ecc71', '#f39c12'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    colors: ['#0d0d0d', '#00ff00', '#ff00ff', '#00ffff'],
    supportsDark: true,
    supportsLight: false,
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave',
    colors: ['#ff71ce', '#01cdfe', '#05ffa1', '#b967ff'],
    supportsDark: true,
    supportsLight: false,
  },
  {
    id: 'claymorphism',
    name: 'Claymorphism',
    colors: ['#f5e6d3', '#fdbcb4', '#add8e6', '#98ff98'],
    supportsDark: false,
    supportsLight: true,
  },
  {
    id: 'aurora',
    name: 'Aurora UI',
    colors: ['#0f0f23', '#ff1493', '#00ffff', '#8b00ff'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'retro-futurism',
    name: 'Retro Futurism',
    colors: ['#1a1a2e', '#ff006e', '#00ffff', '#ffd700'],
    supportsDark: true,
    supportsLight: false,
  },
  {
    id: 'e-ink',
    name: 'E-Ink Paper',
    colors: ['#fdfbf7', '#1a1a1a', '#4a4a4a', '#ffff00'],
    supportsDark: false,
    supportsLight: true,
  },
];

export const getThemeById = (id: string): Theme | undefined => {
  return themes.find(t => t.id === id);
};

export const defaultTheme = 'neumorphism';
