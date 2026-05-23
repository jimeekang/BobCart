import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: [
      'packages/core/src/**/*.test.ts',
      'packages/shared/src/**/*.test.ts',
    ],
    globals: true,
  },
});
