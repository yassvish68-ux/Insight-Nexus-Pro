import assert from 'node:assert';
import { interiorStyles, furnitureCatalog, decorCatalog, furnitureCategories, decorCategories } from '../../../frontend/src/data/catalog.ts';

export async function runCatalogAndAiTests() {
  console.log('🧪 Running catalog and AI validation tests...');

  // Test 1: Catalog integrity
  assert.ok(furnitureCatalog.length >= 8, 'Furniture catalog should have at least 8 items');
  assert.ok(decorCatalog.length >= 8, 'Decor catalog should have at least 8 items');
  assert.ok(interiorStyles.length >= 6, 'Interior styles should have at least 6 styles');

  for (const item of furnitureCatalog) {
    assert.ok(item.id, 'Item must have an id');
    assert.ok(item.name, 'Item must have a name');
    assert.ok(item.basePrice > 0, 'Item must have a positive basePrice');
    assert.ok(item.retailers.length >= 2, `${item.name} should have at least 2 retailer options`);
    assert.ok(item.imageUrl, 'Item must have an imageUrl');
    assert.strictEqual(item.type, 'furniture', 'Type must be furniture');
  }

  for (const item of decorCatalog) {
    assert.ok(item.id, 'Item must have an id');
    assert.ok(item.name, 'Item must have a name');
    assert.ok(item.basePrice > 0, 'Item must have a positive basePrice');
    assert.ok(item.retailers.length >= 2, `${item.name} should have at least 2 retailer options`);
    assert.strictEqual(item.type, 'decor', 'Type must be decor');
  }
  console.log('  ✅ Catalog data integrity test passed');

  // Test 2: Style palettes
  for (const style of interiorStyles) {
    assert.ok(style.id, 'Style must have id');
    assert.ok(style.name, 'Style must have name');
    assert.ok(style.palette.length >= 3, 'Style must have color palette');
    assert.ok(style.imageUrl, 'Style must have preview image');
  }
  console.log('  ✅ Interior styles palette test passed');
}
