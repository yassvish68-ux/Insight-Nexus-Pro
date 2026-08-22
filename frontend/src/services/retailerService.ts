import type { ProductItem, RetailerPrice } from '../data/catalog.ts';
import { retailersList } from '../data/catalog.ts';

export interface SelectedRetailerMap {
  [productId: string]: RetailerPrice;
}

export interface PriceComparisonSummary {
  furnitureSubtotal: number;
  decorSubtotal: number;
  totalBeforeSavings: number;
  finalSelectedTotal: number;
  totalSavings: number;
  itemCount: number;
  itemsByRetailer: {
    retailerId: string;
    retailerName: string;
    items: Array<{ product: ProductItem; priceInfo: RetailerPrice; quantity: number }>;
    subtotal: number;
  }[];
}

export function getDefaultBestPrices(products: ProductItem[]): SelectedRetailerMap {
  const map: SelectedRetailerMap = {};
  for (const product of products) {
    // Pick the retailer with isBestPrice or the lowest price
    const best = product.retailers.find(r => r.isBestPrice) || product.retailers.reduce((min, cur) => cur.price < min.price ? cur : min, product.retailers[0]);
    if (best) {
      map[product.id] = best;
    }
  }
  return map;
}

export function calculatePriceSummary(
  products: { item: ProductItem; quantity: number }[],
  selectedRetailers: SelectedRetailerMap
): PriceComparisonSummary {
  let furnitureSubtotal = 0;
  let decorSubtotal = 0;
  let totalBeforeSavings = 0;
  let finalSelectedTotal = 0;

  const retailerGroups: Record<string, {
    retailerId: string;
    retailerName: string;
    items: Array<{ product: ProductItem; priceInfo: RetailerPrice; quantity: number }>;
    subtotal: number;
  }> = {};

  for (const r of retailersList) {
    retailerGroups[r.id] = {
      retailerId: r.id,
      retailerName: r.name,
      items: [],
      subtotal: 0,
    };
  }

  for (const { item, quantity } of products) {
    const chosenPriceInfo = selectedRetailers[item.id] || item.retailers[0];
    const originalPrice = chosenPriceInfo.originalPrice || Math.round(chosenPriceInfo.price * 1.18);
    const itemTotal = chosenPriceInfo.price * quantity;
    const itemOriginalTotal = originalPrice * quantity;

    if (item.type === 'furniture') {
      furnitureSubtotal += itemTotal;
    } else {
      decorSubtotal += itemTotal;
    }

    finalSelectedTotal += itemTotal;
    totalBeforeSavings += itemOriginalTotal;

    const group = retailerGroups[chosenPriceInfo.retailerId];
    if (group) {
      group.items.push({ product: item, priceInfo: chosenPriceInfo, quantity });
      group.subtotal += itemTotal;
    }
  }

  const activeRetailerGroups = Object.values(retailerGroups).filter(g => g.items.length > 0);

  return {
    furnitureSubtotal,
    decorSubtotal,
    totalBeforeSavings,
    finalSelectedTotal,
    totalSavings: Math.max(0, totalBeforeSavings - finalSelectedTotal),
    itemCount: products.reduce((acc, p) => acc + p.quantity, 0),
    itemsByRetailer: activeRetailerGroups,
  };
}

export function generateRetailerCheckoutUrl(retailerId: string, query: string): string {
  const base = retailersList.find(r => r.id === retailerId)?.baseUrl || 'https://www.google.com/search?q=';
  return `${base}${encodeURIComponent(query)}`;
}
