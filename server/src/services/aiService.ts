export interface DesignRequest {
  roomType: string;
  length: number;
  width: number;
  height: number;
  unit: 'ft' | 'm';
  styles: string[];
  priorities: string[];
  budget: number;
  currency: string;
  description?: string;
  furniture?: Array<{ name: string; width: number; depth: number; keep: boolean }>;
}

const images = [
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85',
  'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=1200&q=85',
];

export function generateDesigns(request: DesignRequest) {
  const style = request.styles[0] || 'Modern';
  const keptFurniture = (request.furniture || []).filter(item => item.keep).length;
  const names = ['Balanced Modern', `${style} Edit`, 'Budget Optimized'];
  const multipliers = [0.82, 0.96, 0.68];

  return names.map((name, index) => ({
    id: `design-${Date.now()}-${index}`,
    name,
    style: index === 0 ? 'Balanced Modern' : style,
    imageUrl: images[index],
    estimatedCost: Math.round(Math.max(25000, request.budget) * multipliers[index]),
    spaceUtilization: Math.min(96, 78 + keptFurniture * 3 + index * 4),
    materials: index === 2 ? ['Engineered wood', 'Cotton', 'Low-VOC paint'] : ['Oak', 'Boucle', 'Brushed metal'],
    summary: `${name} keeps ${keptFurniture} existing item${keptFurniture === 1 ? '' : 's'} and protects clear circulation through your ${request.roomType.toLowerCase()}.`,
    score: {
      overall: 88 - index * 2,
      budget: index === 2 ? 96 : 86,
      functionality: 91,
      accessibility: request.priorities.includes('Accessibility') ? 94 : 86,
      sustainability: index === 2 ? 92 : 84,
    },
    shoppingList: [
      { name: 'Area rug', category: 'Flooring', price: Math.round(request.budget * 0.08) },
      { name: 'Layered lighting set', category: 'Lighting', price: Math.round(request.budget * 0.06) },
      { name: 'Storage console', category: 'Storage', price: Math.round(request.budget * 0.12) },
    ],
  }));
}

export function analyzeRoom(roomType: string, hasImage: boolean) {
  return {
    roomType: roomType || 'Living Room',
    estimatedStyle: 'Modern',
    lighting: 'Natural and layered',
    existingFurniture: [],
    designOpportunities: ['Protect the main circulation path', 'Use vertical storage near the entry', 'Layer ambient and task lighting'],
    confidence: hasImage ? 0.87 : 0.62,
    success: true,
  };
}
