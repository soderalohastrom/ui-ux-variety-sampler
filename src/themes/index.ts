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
  // Batch 1 - High Impact Visual Themes
  {
    id: 'oled-dark',
    name: 'OLED Dark',
    colors: ['#000000', '#121212', '#39FF14', '#0080FF'],
    supportsDark: true,
    supportsLight: false,
  },
  {
    id: 'spatial-ui',
    name: 'Spatial UI',
    colors: ['#f5f5f7', '#0071e3', '#34c759', '#ffffff'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'liquid-glass',
    name: 'Liquid Glass',
    colors: ['#FF1493', '#8B00FF', '#00FFFF', '#0f0f23'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: '3d-hyperrealism',
    name: '3D Hyperrealism',
    colors: ['#001F3F', '#228B22', '#800020', '#FFD700'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'hud-scifi',
    name: 'HUD / Sci-Fi',
    colors: ['#00FFFF', '#0080FF', '#FF0000', '#050510'],
    supportsDark: true,
    supportsLight: false,
  },
  {
    id: 'pixel-art',
    name: 'Pixel Art',
    colors: ['#9bbc0f', '#0f380f', '#e40303', '#4264d8'],
    supportsDark: true,
    supportsLight: true,
  },
  // Batch 2 - Modern Trends
  {
    id: 'bento-grid',
    name: 'Bento Grid',
    colors: ['#f5f5f7', '#ffffff', '#1d1d1f', '#667eea'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'ai-native',
    name: 'AI Native',
    colors: ['#6366f1', '#10b981', '#fafafa', '#818cf8'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'gen-z-chaos',
    name: 'Gen Z Chaos',
    colors: ['#FF00FF', '#00FF00', '#FFFF00', '#0000FF'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'y2k',
    name: 'Y2K Aesthetic',
    colors: ['#FF69B4', '#00FFFF', '#C0C0C0', '#9400D3'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'memphis',
    name: 'Memphis Design',
    colors: ['#FF71CE', '#FFCE5C', '#86CCCA', '#6A7BB4'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'biophilic',
    name: 'Biophilic',
    colors: ['#228B22', '#8B4513', '#87CEEB', '#F5F5DC'],
    supportsDark: true,
    supportsLight: true,
  },
  // Batch 3 - Functional/UX
  {
    id: 'accessible',
    name: 'Accessible',
    colors: ['#000000', '#ffffff', '#0052cc', '#006600'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'micro-interactions',
    name: 'Micro Interactions',
    colors: ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'motion-driven',
    name: 'Motion Driven',
    colors: ['#8b5cf6', '#ec4899', '#f59e0b', '#22c55e'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'zero-interface',
    name: 'Zero Interface',
    colors: ['#fafafa', '#f0f0f0', '#525252', '#171717'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'dimensional',
    name: 'Dimensional',
    colors: ['#6366f1', '#ffffff', '#f4f4f5', '#18181b'],
    supportsDark: true,
    supportsLight: true,
  },
  // Batch 4 - Typography & Layout
  {
    id: 'exaggerated-minimal',
    name: 'Exaggerated Minimal',
    colors: ['#000000', '#ffffff', '#ff3366', '#666666'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'kinetic-type',
    name: 'Kinetic Typography',
    colors: ['#2563eb', '#7c3aed', '#db2777', '#fafafa'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'parallax',
    name: 'Parallax',
    colors: ['#6f42c1', '#0d6efd', '#f8f9fa', '#212529'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'vibrant-blocks',
    name: 'Vibrant Blocks',
    colors: ['#39FF14', '#BF00FF', '#FF1493', '#00FFFF'],
    supportsDark: true,
    supportsLight: true,
  },
  {
    id: 'skeuomorphism',
    name: 'Skeuomorphism',
    colors: ['#d4d4d4', '#4a7dc4', '#8b4513', '#c0c0c0'],
    supportsDark: true,
    supportsLight: true,
  },
];

export const getThemeById = (id: string): Theme | undefined => {
  return themes.find(t => t.id === id);
};

export const defaultTheme = 'neumorphism';
