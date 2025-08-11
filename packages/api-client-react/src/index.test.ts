import { describe, expect, it } from 'vitest';
import * as exports from './index.js';

describe('@app/api-client-react', () => {
  it('should export required modules', () => {
    // Test that the package exports are available
    expect(exports).toBeDefined();
    expect(exports.ApiProvider).toBeDefined();
    expect(exports.useApiClient).toBeDefined();
  });
});
