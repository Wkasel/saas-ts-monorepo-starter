import { defineWorkspace } from 'vitest/config';

export default defineWorkspace([
  './vitest.config.ts',
  './apps/marketing-site/vitest.config.ts',
  './apps/admin/vitest.config.ts',
  './apps/platform/vitest.config.ts',
  './packages/api-client/vitest.config.ts',
]);
