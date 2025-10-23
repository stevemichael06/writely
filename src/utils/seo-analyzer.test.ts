import { describe, it, expect } from 'vitest';
import { analyzeSEO } from './seo-analyzer';

describe('analyzeSEO', () => {
  describe('Heading Structure', () => {
    it('should correctly validate a proper heading structure', () => {
      const content = '# Title\n\n## Subtitle\n\n## Another Subtitle';
      const { headingStructure } = analyzeSEO(content, 'keyword');
      expect(headingStructure.isValid).toBe(true);
    });

    it('should flag content with multiple H1 headings as invalid', () => {
      const content = '# Title\n\n# Another Title';
      const { headingStructure } = analyzeSEO(content, 'keyword');
      expect(headingStructure.isValid).toBe(false);
    });
  });
});
