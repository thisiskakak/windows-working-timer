import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  // ─── Global ignores ───────────────────────────────────────────────────────
  globalIgnores(['dist', 'src-tauri/target']),

  // ─── Base config (JS + TS + JSX + TSX) ────────────────────────────────────
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],

    plugins: {
      js,
      'simple-import-sort': simpleImportSort,
      '@typescript-eslint': tseslint.plugin
    },

    extends: [js.configs.recommended],

    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser
    },

    rules: {
      // CUSTOM RULES (dari rules.md)
      'no-console': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      'prefer-const': 'error',
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true }
      ],
      'comma-dangle': ['error', 'never'],
      'indent': ['error', 2],
      'quotes': ['error', 'single'],
      'jsx-quotes': ['error', 'prefer-single'],
      'semi': ['error', 'never'],
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'no-unused-vars': 'warn',
      'no-undef': 'off',
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error'
    }
  },

  // ─── TypeScript-specific rules ────────────────────────────────────────────
  {
    files: ['**/*.{ts,mts,cts,tsx}'],

    extends: [...tseslint.configs.recommended],

    rules: {
      '@typescript-eslint/no-explicit-any': 'error'
    }
  },

  // ─── React Hooks + React Refresh (JS + TS) ────────────────────────────────
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],

    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],

    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true }
      ]
    }
  }

])
