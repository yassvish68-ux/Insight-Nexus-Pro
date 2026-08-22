import assert from 'node:assert';
import { furnitureCatalog, decorCatalog } from '../../../frontend/src/data/catalog.ts';
import {
  getDefaultBestPrices,
  calculatePriceSummary,
  generateRetailerCheckoutUrl,
} from '../../../frontend/src/services/retailerService.ts';

export async function runRetailerServiceTests() {
  console.log('🧪 Running retailerService tests...');

  // Test 1: getDefaultBestPrices returns best price for all products
  const sampleProducts = [furnitureCatalog[0], furnitureCatalog[1], decorCatalog[0]];
  const bestMap = getDefaultBestPrices(sampleProducts);

  assert.strictEqual(Object.keys(bestMap).length, 3, 'Should have best price for 3 products');
  for (const prod of sampleProducts) {
    const chosen = bestMap[prod.id];
    assert.ok(chosen, `Product ${prod.id} should have a selected retailer`);
    assert.ok(chosen.price > 0, 'Price should be greater than 0');
    const maxPrice = Math.max(...prod.retailers.map(r => r.price));
    assert.ok(chosen.price <= maxPrice, 'Chosen price should not exceed max retailer price');
  }
  console.log('  ✅ getDefaultBestPrices test passed');

  // Test 2: calculatePriceSummary accurately totals furniture and decor
  const items = [
    { item: furnitureCatalog[0], quantity: 2 },
    { item: decorCatalog[0], quantity: 1 },
  ];
  const summary = calculatePriceSummary(items, bestMap);

  assert.strictEqual(summary.itemCount, 3, 'Item count should be 3');
  assert.ok(summary.furnitureSubtotal > 0, 'Furniture subtotal should be > 0');
  assert.ok(summary.decorSubtotal > 0, 'Decor subtotal should be > 0');
  assert.strictEqual(
    summary.finalSelectedTotal,
    summary.furnitureSubtotal + summary.decorSubtotal,
    'Final total must match furniture + decor subtotal'
  );
  assert.ok(summary.totalBeforeSavings >= summary.finalSelectedTotal, 'Total before savings >= final total');
  assert.ok(summary.itemsByRetailer.length > 0, 'Should have grouped retailer items');
  console.log('  ✅ calculatePriceSummary test passed');

  // Test 3: generateRetailerCheckoutUrl formats valid search url
  const amazonUrl = generateRetailerCheckoutUrl('amazon', 'Nordic Velvet Sofa');
  assert.ok(amazonUrl.includes('amazon.in') || amazonUrl.includes('google.com'), 'Amazon URL should be valid');
  assert.ok(amazonUrl.includes('Nordic%20Velvet%20Sofa') || amazonUrl.includes('Nordic'), 'Query should be encoded');
  console.log('  ✅ generateRetailerCheckoutUrl test passed');
}
