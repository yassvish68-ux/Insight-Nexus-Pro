import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { FurnitureItem } from '../data/furniture';

export interface SavedDesign {
  id: string;
  name: string;
  style: string;
  roomType: string;
  imageUrl: string;
  createdAt: string;
}

export interface BudgetItem {
  id: string;
  name: string;
  category: string;
  amount: number;
  actual?: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  styleProfile: string;
  joinedAt: string;
}

interface AppContextType {
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;
  styleProfile: string;
  setStyleProfile: (s: string) => void;
  savedDesigns: SavedDesign[];
  addDesign: (d: SavedDesign) => void;
  removeDesign: (id: string) => void;
  wishlist: FurnitureItem[];
  addToWishlist: (item: FurnitureItem) => void;
  removeFromWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  budgetItems: BudgetItem[];
  addBudgetItem: (item: BudgetItem) => void;
  removeBudgetItem: (id: string) => void;
  totalBudget: number;
  setTotalBudget: (n: number) => void;
  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (v: boolean) => void;
}

const defaultUser: UserProfile = {
  name: 'Alex Rivera',
  email: 'alex@example.com',
  avatar: 'AR',
  styleProfile: 'Modern Minimalist',
  joinedAt: '2024-01-15',
};

const AppContext = createContext<AppContextType>({} as AppContextType);

export function AppProvider({ children }: { children: ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserProfile>(defaultUser);
  const [styleProfile, setStyleProfile] = useState('Modern Minimalist');

  const updateUser = (updates: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...updates }));
  };
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([
    {
      id: '1',
      name: 'Living Room Refresh',
      style: 'Scandinavian',
      roomType: 'Living Room',
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
      createdAt: '2024-12-10',
    },
    {
      id: '2',
      name: 'Master Bedroom Retreat',
      style: 'Modern Minimalist',
      roomType: 'Bedroom',
      imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
      createdAt: '2024-12-15',
    },
    {
      id: '3',
      name: 'Home Office Redesign',
      style: 'Industrial',
      roomType: 'Office',
      imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&q=80',
      createdAt: '2025-01-02',
    },
  ]);
  const [wishlist, setWishlist] = useState<FurnitureItem[]>([]);
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([
    { id: 'b1', name: 'Velvet Sofa', category: 'Furniture', amount: 1200, actual: 1150 },
    { id: 'b2', name: 'Floor Lamp Set', category: 'Lighting', amount: 350, actual: 320 },
    { id: 'b3', name: 'Throw Pillows & Blankets', category: 'Decor', amount: 200, actual: 180 },
    { id: 'b4', name: 'Area Rug', category: 'Flooring', amount: 450, actual: 490 },
    { id: 'b5', name: 'Wall Paint (3 rooms)', category: 'Paint', amount: 300, actual: 280 },
  ]);
  const [totalBudget, setTotalBudget] = useState(5000);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  const addDesign = (d: SavedDesign) => setSavedDesigns(prev => [d, ...prev]);
  const removeDesign = (id: string) => setSavedDesigns(prev => prev.filter(d => d.id !== id));
  const addToWishlist = (item: FurnitureItem) => setWishlist(prev => [...prev, item]);
  const removeFromWishlist = (id: string) => setWishlist(prev => prev.filter(i => i.id !== id));
  const isWishlisted = (id: string) => wishlist.some(i => i.id === id);
  const addBudgetItem = (item: BudgetItem) => setBudgetItems(prev => [...prev, item]);
  const removeBudgetItem = (id: string) => setBudgetItems(prev => prev.filter(i => i.id !== id));

  return (
    <AppContext.Provider value={{
      user: { ...userProfile, styleProfile },
      updateUser,
      styleProfile, setStyleProfile,
      savedDesigns, addDesign, removeDesign,
      wishlist, addToWishlist, removeFromWishlist, isWishlisted,
      budgetItems, addBudgetItem, removeBudgetItem,
      totalBudget, setTotalBudget,
      hasCompletedOnboarding, setHasCompletedOnboarding,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
