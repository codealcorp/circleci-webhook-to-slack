// @ts-check

import {fileURLToPath} from 'node:url'
import {includeIgnoreFile} from '@eslint/compat'
import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import prettier from 'eslint-config-prettier'
import importPlugin from 'eslint-plugin-import'
import globals from 'globals'

export default [
  includeIgnoreFile(fileURLToPath(new URL('.gitignore', import.meta.url))),
  {
    ignores: ['**/.*', '**/*.cjs', '**/*.mjs', 'dist/', '.eslintrc.js']
  },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  prettier,
  {
    files: ['**/*.{js,ts}'],
    languageOptions: {
      globals: globals.node,
      parserOptions: {
        project: './tsconfig.json'
      }
    },
    plugins: {
      import: importPlugin
    },
    rules: {
      semi: ['error', 'never', {beforeStatementContinuationChars: 'never'}],
      'semi-spacing': ['error', {after: true, before: false}],
      'semi-style': ['error', 'first'],
      'no-extra-semi': 'error',
      'no-unexpected-multiline': 'error',
      'no-unreachable': 'error',
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index'
          ],
          alphabetize: {order: 'asc', caseInsensitive: true}
        }
      ]
    }
  }
]
