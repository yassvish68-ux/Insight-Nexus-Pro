import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { ProductItem, RetailerPrice } from '../data/catalog';
import { furnitureCatalog, decorCatalog } from '../data/catalog';
import type { GeneratedRoomResult, RoomDimensions } from '../services/aiService';
import { getDefaultBestPrices, type SelectedRetailerMap } from '../services/retailerService';

export interface SelectedItemEntry {
  product: ProductItem;
  quantity: number;
}

interface DesignContextType {
  // Studio inputs
  roomImage: string | null;
  setRoomImage: (img: string | null) => void;
  roomType: string;
  setRoomType: (t: string) => void;
  dimensions: RoomDimensions;
  setDimensions: (d: RoomDimensions) => void;
  selectedStyle: string;
  setSelectedStyle: (s: string) => void;
  selectedFurniture: SelectedItemEntry[];
  selectedDecor: SelectedItemEntry[];
  budgetTier: string;
  setBudgetTier: (b: string) => void;
  customBudget: number;
  setCustomBudget: (n: number) => void;

  // Modifiers
  addFurniture: (item: ProductItem, qty?: number) => void;
  removeFurniture: (id: string) => void;
  updateFurnitureQty: (id: string, delta: number) => void;
  addDecor: (item: ProductItem, qty?: number) => void;
  removeDecor: (id: string) => void;
  updateDecorQty: (id: string, delta: number) => void;
  isItemAdded: (id: string) => boolean;

  // Active result & retailers
  currentDesign: GeneratedRoomResult | null;
  setCurrentDesign: (d: GeneratedRoomResult | null) => void;
  selectedRetailers: SelectedRetailerMap;
  setRetailerForProduct: (productId: string, retailer: RetailerPrice) => void;

  // Totals calculations
  furnitureTotal: number;
  decorTotal: number;
  combinedTotal: number;
  totalBudgetLimit: number;

  // Saved designs collection
  savedDesigns: GeneratedRoomResult[];
  saveDesign: (d: GeneratedRoomResult) => void;
  deleteSavedDesign: (id: string) => void;
  clearStudio: () => void;
}

const defaultSavedDesigns: GeneratedRoomResult[] = [
  {
    id: 'des-prev-01',
    originalImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
    generatedImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85',
    style: 'Modern',
    roomType: 'Living Room',
    dimensions: { length: 16, width: 13, height: 9.5, unit: 'ft' },
    selectedFurniture: [furnitureCatalog[0], furnitureCatalog[4]],
    selectedDecor: [decorCatalog[0], decorCatalog[2]],
    estimatedCost: {
      furnitureTotal: 43499,
      decorTotal: 19999,
      total: 63498,
      potentialSavings: 5080,
    },
    designAnalysis: {
      lightingAdvice: 'Warm 2700K recessed lighting with arc floor statement illumination.',
      circulationScore: 95,
      colorHarmony: ['#1C2541', '#E0DACF', '#C8860A', '#F8F9FA'],
      spaceEfficiencyPct: 91,
      styleSummary: 'Modern living room with balanced layout, ample walkways, and plush velvet centerpiece.',
    },
    createdAt: '2025-01-20',
  },
  {
    id: 'des-prev-02',
    originalImage: 'https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=800&q=80',
    generatedImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85',
    style: 'Scandinavian',
    roomType: 'Master Bedroom',
    dimensions: { length: 14, width: 12, height: 9, unit: 'ft' },
    selectedFurniture: [furnitureCatalog[2], furnitureCatalog[7]],
    selectedDecor: [decorCatalog[1], decorCatalog[7]],
    estimatedCost: {
      furnitureTotal: 48399,
      decorTotal: 8000,
      total: 56399,
      potentialSavings: 4500,
    },
    designAnalysis: {
      lightingAdvice: 'Diffuse daylight maximize with sheer linen drapes and ceramic mushroom accent lamp.',
      circulationScore: 92,
      colorHarmony: ['#FAF9F6', '#D6C7B2', '#8C9A8E', '#4A4A4A'],
      spaceEfficiencyPct: 87,
      styleSummary: 'Warm hygge bedroom highlighting natural wood grain, breathable linens, and peaceful aesthetics.',
    },
    createdAt: '2025-02-05',
  },
];

const DesignContext = createContext<DesignContextType>({} as DesignContextType);

export function DesignProvider({ children }: { children: ReactNode }) {
  // Pre-fill with a sample room photo for instant usability
  const [roomImage, setRoomImage] = useState<string | null>(
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80'
  );
  const [roomType, setRoomType] = useState('Living Room');
  const [dimensions, setDimensions] = useState<RoomDimensions>({
    length: 15,
    width: 12,
    height: 9.5,
    unit: 'ft',
  });
  const [selectedStyle, setSelectedStyle] = useState('Modern');

  // Pre-populate with default stylish selections
  const [selectedFurniture, setSelectedFurniture] = useState<SelectedItemEntry[]>([
    { product: furnitureCatalog[0], quantity: 1 },
    { product: furnitureCatalog[4], quantity: 1 },
  ]);
  const [selectedDecor, setSelectedDecor] = useState<SelectedItemEntry[]>([
    { product: decorCatalog[0], quantity: 1 },
    { product: decorCatalog[2], quantity: 1 },
  ]);

  const [budgetTier, setBudgetTier] = useState('₹50,000 – ₹1,00,000');
  const [customBudget, setCustomBudget] = useState(85000);

  const [currentDesign, setCurrentDesign] = useState<GeneratedRoomResult | null>(null);
  const [selectedRetailers, setSelectedRetailers] = useState<SelectedRetailerMap>({});

  const [savedDesigns, setSavedDesigns] = useState<GeneratedRoomResult[]>(() => {
    const saved = localStorage.getItem('inp_saved_designs');
    if (saved) {
      try { return JSON.parse(saved); } catch { return defaultSavedDesigns; }
    }
    return defaultSavedDesigns;
  });

  useEffect(() => {
    localStorage.setItem('inp_saved_designs', JSON.stringify(savedDesigns));
  }, [savedDesigns]);

  // Update default best retailer map whenever furniture or decor selections change
  useEffect(() => {
    const all = [...selectedFurniture.map(f => f.product), ...selectedDecor.map(d => d.product)];
    const bests = getDefaultBestPrices(all);
    setSelectedRetailers(prev => ({ ...bests, ...prev }));
  }, [selectedFurniture, selectedDecor]);

  // Modifiers
  const addFurniture = (item: ProductItem, qty = 1) => {
    setSelectedFurniture(prev => {
      const idx = prev.findIndex(p => p.product.id === item.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { product: item, quantity: qty }];
    });
  };

  const removeFurniture = (id: string) => {
    setSelectedFurniture(prev => prev.filter(p => p.product.id !== id));
  };

  const updateFurnitureQty = (id: string, delta: number) => {
    setSelectedFurniture(prev => prev.map(p => {
      if (p.product.id === id) {
        const nextQty = Math.max(1, p.quantity + delta);
        return { ...p, quantity: nextQty };
      }
      return p;
    }));
  };

  const addDecor = (item: ProductItem, qty = 1) => {
    setSelectedDecor(prev => {
      const idx = prev.findIndex(p => p.product.id === item.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { product: item, quantity: qty }];
    });
  };

  const removeDecor = (id: string) => {
    setSelectedDecor(prev => prev.filter(p => p.product.id !== id));
  };

  const updateDecorQty = (id: string, delta: number) => {
    setSelectedDecor(prev => prev.map(p => {
      if (p.product.id === id) {
        const nextQty = Math.max(1, p.quantity + delta);
        return { ...p, quantity: nextQty };
      }
      return p;
    }));
  };

  const isItemAdded = (id: string) => {
    return selectedFurniture.some(f => f.product.id === id) || selectedDecor.some(d => d.product.id === id);
  };

  const setRetailerForProduct = (productId: string, retailer: RetailerPrice) => {
    setSelectedRetailers(prev => ({
      ...prev,
      [productId]: retailer,
    }));
  };

  const saveDesign = (d: GeneratedRoomResult) => {
    setSavedDesigns(prev => {
      const exists = prev.some(item => item.id === d.id);
      if (exists) return prev;
      return [d, ...prev];
    });
  };

  const deleteSavedDesign = (id: string) => {
    setSavedDesigns(prev => prev.filter(d => d.id !== id));
  };

  const clearStudio = () => {
    setSelectedFurniture([]);
    setSelectedDecor([]);
  };

  // Calculations
  const furnitureTotal = selectedFurniture.reduce((acc, f) => {
    const price = selectedRetailers[f.product.id]?.price || f.product.basePrice;
    return acc + price * f.quantity;
  }, 0);

  const decorTotal = selectedDecor.reduce((acc, d) => {
    const price = selectedRetailers[d.product.id]?.price || d.product.basePrice;
    return acc + price * d.quantity;
  }, 0);

  const combinedTotal = furnitureTotal + decorTotal;

  const totalBudgetLimit = budgetTier === '₹10,000 – ₹25,000' ? 25000
    : budgetTier === '₹25,000 – ₹50,000' ? 50000
    : budgetTier === '₹50,000 – ₹1,00,000' ? 100000
    : budgetTier === '₹1,00,000+' ? 200000
    : customBudget;

  return (
    <DesignContext.Provider value={{
      roomImage, setRoomImage,
      roomType, setRoomType,
      dimensions, setDimensions,
      selectedStyle, setSelectedStyle,
      selectedFurniture, selectedDecor,
      budgetTier, setBudgetTier,
      customBudget, setCustomBudget,
      addFurniture, removeFurniture, updateFurnitureQty,
      addDecor, removeDecor, updateDecorQty, isItemAdded,
      currentDesign, setCurrentDesign,
      selectedRetailers, setRetailerForProduct,
      furnitureTotal, decorTotal, combinedTotal, totalBudgetLimit,
      savedDesigns, saveDesign, deleteSavedDesign, clearStudio,
    }}>
      {children}
    </DesignContext.Provider>
  );
}

export const useDesign = () => useContext(DesignContext);
