export interface DesignStyle {
  id: string;
  name: string;
  description: string;
  keywords: string[];
  colors: string[];
  imageUrl: string;
  traits: string[];
}

export const designStyles: DesignStyle[] = [
  {
    id: 'modern-minimalist',
    name: 'Modern Minimalist',
    description: 'Clean lines, neutral palettes, and purposeful simplicity. Every element serves a function.',
    keywords: ['clean', 'simple', 'functional', 'spacious'],
    colors: ['#F5F5F0', '#1A1A1A', '#E8E0D0', '#C4B9A8'],
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80',
    traits: ['Clutter-free', 'Neutral tones', 'Quality over quantity', 'Hidden storage'],
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    description: 'Hygge-inspired warmth with light woods, cozy textiles, and an emphasis on well-being.',
    keywords: ['cozy', 'warm', 'natural', 'hygge'],
    colors: ['#FAFAF8', '#D4C5B0', '#8FA88A', '#4A4A4A'],
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
    traits: ['Light woods', 'Soft textiles', 'Plants & nature', 'Candlelight'],
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'Raw materials, exposed structure, and urban edge. Inspired by loft conversions and factory spaces.',
    keywords: ['raw', 'urban', 'edgy', 'masculine'],
    colors: ['#2C2C2C', '#6B6B6B', '#C4853A', '#E8E0D0'],
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&q=80',
    traits: ['Exposed brick', 'Metal accents', 'Reclaimed wood', 'Edison bulbs'],
  },
  {
    id: 'boho',
    name: 'Bohemian',
    description: 'Eclectic, free-spirited, and layered. A celebration of global crafts, patterns, and textures.',
    keywords: ['eclectic', 'colorful', 'layered', 'global'],
    colors: ['#D4905A', '#8B6F47', '#C9848F', '#6B8A5A'],
    imageUrl: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=600&q=80',
    traits: ['Macramé & textiles', 'Plants everywhere', 'Mixed patterns', 'Global artifacts'],
  },
  {
    id: 'japandi',
    name: 'Japandi',
    description: 'The harmony of Japanese wabi-sabi and Scandinavian functionality. Calm, quiet, and intentional.',
    keywords: ['zen', 'calm', 'natural', 'intentional'],
    colors: ['#F2EDE4', '#8B7355', '#4A5240', '#2C2C2C'],
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
    traits: ['Natural materials', 'Negative space', 'Muted palette', 'Artisan crafts'],
  },
  {
    id: 'mid-century',
    name: 'Mid-Century Modern',
    description: 'Retro-futurist design from the 1950s–70s. Organic shapes, warm woods, and bold accent colors.',
    keywords: ['retro', 'bold', 'organic', 'iconic'],
    colors: ['#D4853A', '#4A7C59', '#C4B830', '#3A5A7C'],
    imageUrl: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80',
    traits: ['Organic curves', 'Warm walnut', 'Tapered legs', 'Bold accents'],
  },
];

export const roomTypes = [
  'Living Room', 'Bedroom', 'Kitchen', 'Dining Room',
  'Home Office', 'Bathroom', 'Hallway', 'Outdoor',
];
