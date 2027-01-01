import openWc from '@open-wc/eslint-config';
import prettier from 'eslint-config-prettier/flat';

export default [
  { ignores: ['**/coverage/', '**/dist/'] },
  ...openWc,
  {
    // Test and build tools are installed once, at the workspace root
    files: ['**/test/**/*.js', '*.config.js', 'docs/**/*.js'],
    rules: {
      'import-x/no-extraneous-dependencies': ['error', { packageDir: import.meta.dirname }],
    },
  },
  prettier,
];
