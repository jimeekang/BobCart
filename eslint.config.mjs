import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default [
  {
    ignores: [
      'App build/**',
      'UI design/**',
      'business-plan/**',
      'data/**',
      'data list/**',
      'final data/**',
      'node_modules/**',
      '**/node_modules/**',
      '**/.expo/**',
      '**/dist/**',
      '**/coverage/**',
      '**/package-lock.json',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@bobcart/core/src/*', '@bobcart/shared/src/*'],
              message:
                'Import through public package exports: @bobcart/core or @bobcart/shared.',
            },
            {
              group: ['@bobcart/core/src/domains/*/*'],
              message:
                'Do not import bounded context internals across package boundaries.',
            },
          ],
        },
      ],
    },
  },
];
