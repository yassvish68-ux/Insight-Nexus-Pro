import type { ProductItem } from '../data/catalog';
import { interiorStyles } from '../data/catalog';

export interface RoomDimensions {
  length: number;
  width: number;
  height: number;
  unit: 'ft' | 'm';
}

export interface GeneratedRoomResult {
  id: string;
  originalImage: string;
  generatedImage: string;
  style: string;
  roomType: string;
  dimensions?: RoomDimensions;
  selectedFurniture: ProductItem[];
  selectedDecor: ProductItem[];
  estimatedCost: {
    furnitureTotal: number;
    decorTotal: number;
    total: number;
    potentialSavings: number;
  };
  designAnalysis: {
    lightingAdvice: string;
    circulationScore: number;
    colorHarmony: string[];
    spaceEfficiencyPct: number;
    styleSummary: string;
  };
  createdAt: string;
}

const styleGeneratedImages: Record<string, string[]> = {
  modern: [
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=85',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85',
  ],
  minimalist: [
    'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1400&q=85',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1400&q=85',
  ],
  scandinavian: [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&q=85',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=85',
  ],
  luxury: [
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=85',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85',
  ],
  bohemian: [
    'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=1400&q=85',
    'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1400&q=85',
  ],
  industrial: [
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1400&q=85',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1400&q=85',
  ],
  traditional: [
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&q=85',
    'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=1400&q=85',
  ],
  contemporary: [
    'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=1400&q=85',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85',
  ],
};

export async function analyzeRoom(_image: string | File): Promise<{
  roomType: string;
  detectedFeatures: string[];
  suggestedStyles: string[];
  confidence: number;
  dimensionsEstimated?: RoomDimensions;
}> {
  // In production, this can invoke Google Gemini Vision or custom ControlNet room analysis models
  await new Promise(r => setTimeout(r, 1200));

  return {
    roomType: 'Living Room',
    detectedFeatures: [
      'North-facing natural light window',
      'Neutral plaster walls',
      'Hardwood laminate flooring',
      'Primary circulation axis intact',
    ],
    suggestedStyles: ['Modern', 'Scandinavian', 'Minimalist'],
    confidence: 0.92,
    dimensionsEstimated: {
      length: 15,
      width: 12,
      height: 9.5,
      unit: 'ft',
    },
  };
}

export async function generateRoomDesign(params: {
  image: string;
  selectedStyle: string;
  selectedFurniture: ProductItem[];
  selectedDecor: ProductItem[];
  dimensions?: RoomDimensions;
  roomType?: string;
  onProgress?: (step: number, label: string) => void;
}): Promise<GeneratedRoomResult> {
  const steps = [
    { step: 1, label: 'Analyzing room architecture & light sources...' },
    { step: 2, label: 'Computing structural clearances & scale...' },
    { step: 3, label: `Applying ${params.selectedStyle} style aesthetic...` },
    { step: 4, label: 'Placing selected furniture & decor assets...' },
    { step: 5, label: 'Optimizing circulation pathways & shadows...' },
    { step: 6, label: 'Synthesizing photorealistic final visualization...' },
  ];

  for (let i = 0; i < steps.length; i++) {
    if (params.onProgress) {
      params.onProgress(steps[i].step, steps[i].label);
    }
    await new Promise(r => setTimeout(r, 650));
  }

  const styleKey = params.selectedStyle.toLowerCase();
  const styleObj = interiorStyles.find(s => s.name.toLowerCase() === styleKey) || interiorStyles[0];
  const images = styleGeneratedImages[styleKey] || styleGeneratedImages['modern'];
  const generatedImage = images[Math.floor(Math.random() * images.length)];

  const furnitureTotal = params.selectedFurniture.reduce((acc, f) => acc + f.basePrice, 0);
  const decorTotal = params.selectedDecor.reduce((acc, d) => acc + d.basePrice, 0);
  const total = furnitureTotal + decorTotal;
  const potentialSavings = Math.round(total * 0.08);

  const design: GeneratedRoomResult = {
    id: `design-${Date.now()}`,
    originalImage: params.image,
    generatedImage,
    style: params.selectedStyle,
    roomType: params.roomType || 'Living Room',
    dimensions: params.dimensions,
    selectedFurniture: params.selectedFurniture,
    selectedDecor: params.selectedDecor,
    estimatedCost: {
      furnitureTotal,
      decorTotal,
      total,
      potentialSavings,
    },
    designAnalysis: {
      lightingAdvice: 'Layered warm ambient 2700K floor arc lamps with focused accent spots on wall art.',
      circulationScore: 94,
      colorHarmony: styleObj.palette,
      spaceEfficiencyPct: 88,
      styleSummary: `${params.selectedStyle} design balances proportion, functional storage, and organic textures while honoring your budget constraints.`,
    },
    createdAt: new Date().toISOString(),
  };

  return design;
}

export async function regenerateRoomDesign(
  previousDesign: GeneratedRoomResult,
  modifications: {
    selectedStyle?: string;
    selectedFurniture?: ProductItem[];
    selectedDecor?: ProductItem[];
    onProgress?: (step: number, label: string) => void;
  }
): Promise<GeneratedRoomResult> {
  return generateRoomDesign({
    image: previousDesign.originalImage,
    selectedStyle: modifications.selectedStyle || previousDesign.style,
    selectedFurniture: modifications.selectedFurniture || previousDesign.selectedFurniture,
    selectedDecor: modifications.selectedDecor || previousDesign.selectedDecor,
    dimensions: previousDesign.dimensions,
    roomType: previousDesign.roomType,
    onProgress: modifications.onProgress,
  });
}
