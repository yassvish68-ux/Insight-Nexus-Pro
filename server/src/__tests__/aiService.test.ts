import { generateDesigns, analyzeRoom, DesignRequest } from '../services/aiService';

describe('aiService', () => {
  it('should generate designs with scores and shopping lists', () => {
    const request: DesignRequest = {
      roomType: 'Living Room',
      length: 15,
      width: 12,
      height: 9,
      unit: 'ft',
      styles: ['Scandinavian', 'Minimalist'],
      priorities: ['More storage'],
      budget: 150000,
      currency: 'INR',
      furniture: [{ name: 'Sofa', width: 6, depth: 3, keep: true }],
    };

    const designs = generateDesigns(request);
    expect(designs).toHaveLength(3);
    expect(designs[0]).toHaveProperty('id');
    expect(designs[0]).toHaveProperty('name');
    expect(designs[0]).toHaveProperty('score');
    expect(designs[0].score.overall).toBeGreaterThan(0);
    expect(designs[0].shoppingList.length).toBeGreaterThan(0);
  });

  it('should analyze room properties', () => {
    const analysis = analyzeRoom('Bedroom', true);
    expect(analysis.roomType).toBe('Bedroom');
    expect(analysis.confidence).toBe(0.87);
    expect(analysis.designOpportunities.length).toBeGreaterThan(0);
  });
});
