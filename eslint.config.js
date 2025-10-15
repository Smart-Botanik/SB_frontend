import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import importPlugin from 'eslint-plugin-import'
import tseslint from 'typescript-eslint'

export default tseslint.config([
  { ignores: ['dist'] },
  {
    files: ['**/*.{ts,tsx}'],
    ...js.configs.recommended,
    plugins: {
      import: importPlugin,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "import/order": [
        "error",
        {
          "groups": [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
            "type"
          ],
          "pathGroups": [
            {
              "pattern": "react",
              "group": "external",
              "position": "before"
            },
            {
              "pattern": "react-*",
              "group": "external",
              "position": "before"
            },
            {
              "pattern": "@/components/**",
              "group": "internal"
            },
            {
              "pattern": "@/molecules",
              "group": "internal"
            },
            {
              "pattern": "@/organisms",
              "group": "internal"
            },
            {
              "pattern": "@/templates",
              "group": "internal"
            },
            {
              "pattern": "@/pages",
              "group": "internal"
            },
            {
              "pattern": "@/containers",
              "group": "internal"
            },
            {
              "pattern": "@/atoms",
              "group": "internal"
            },
            {
              "pattern": "@/Modals",
              "group": "internal"
            },
            {
              "pattern": "@/utils/**",
              "group": "internal"
            },
            {
              "pattern": "@/constants/**",
              "group": "internal"
            },
            {
              "pattern": "@/urls",
              "group": "internal"
            },
            {
              "pattern": "@/hooks/**",
              "group": "internal",
              "position": "before"
            },
            {
              "pattern": "**/*.module.scss",
              "group": "index",
              "position": "after"
            },
            {
              "pattern": "**/*.scss",
              "group": "index",
              "position": "after"
            },
            {
              "pattern": "**/*.css",
              "group": "index",
              "position": "after"
            },
            {
              "pattern": "@/interfaces/**",
              "group": "index",
              "position": "after"
            },
            {
              "pattern": "type {*}",
              "group": "index",
              "position": "after"
            }
          ],
          "pathGroupsExcludedImportTypes": ["react"],
          "newlines-between": "always",
          "alphabetize": {
            "order": "asc",
            "caseInsensitive": true
          }
        }
      ],
      "sort-imports": "off",
    }
  },
  ...tseslint.configs.recommended,
])