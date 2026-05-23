// eslint.config.js
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import eslintConfigPrettier from 'eslint-config-prettier';
import vueParser from 'vue-eslint-parser';

export default tseslint.config(
  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  ...tseslint.configs.recommendedTypeChecked,

  // Настройки для Vue файлов (ИСПРАВЛЕНО)
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: 'latest',
        sourceType: 'module',
        extraFileExtensions: ['.vue'], // ← КЛЮЧЕВОЕ ДОБАВЛЕНИЕ
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // Настройки для TS/JS файлов
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  eslintConfigPrettier,

  // Логические правила
  {
    files: ['**/*.js', '**/*.ts', '**/*.vue'],
    rules: {
      curly: ['error', 'all'],
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/strict-boolean-expressions': 'warn',
      'vue/multi-word-component-names': 'off',
      'vue/v-bind-style': 'off',
      'vue/no-undef-components': [
        'error',
        {
          ignorePatterns: [
            // Опционально: разрешить глобальные компоненты Nuxt (если нужны)
            // 'NuxtLink', 'NuxtPage', 'ClientOnly'
          ],
        },
      ],
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },

  // Игнорируемые файлы
  {
    ignores: [
      '**/node_modules/**',
      '**/.nuxt/**',
      '**/.output/**',
      '**/dist/**',
      '**/*.config.js',
      '**/*.config.ts',
    ],
  },
);
