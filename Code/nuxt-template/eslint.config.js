// eslint.config.js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import globals from "globals";
import eslintConfigPrettier from "eslint-config-prettier"; // ← ДОБАВИТЬ

export default tseslint.config(
  // 1. Базовые рекомендованные конфигурации
  js.configs.recommended,
  ...pluginVue.configs["flat/recommended"],

  // 2. Конфигурации с проверкой типов
  ...tseslint.configs.recommendedTypeChecked,

  // 3. Настройки для Vue файлов
  {
    files: ["**/*.vue"],
    languageOptions: {
      parser: "vue-eslint-parser",
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: "latest",
        sourceType: "module",
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // 4. Настройки для TS/JS файлов
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // 5. ОТКЛЮЧАЕМ ВСЕ ПРАВИЛА ФОРМАТИРОВАНИЯ (их будет обрабатывать Prettier)
  eslintConfigPrettier, // ← ДОБАВИТЬ ЭТУ СТРОКУ

  // 6. ТОЛЬКО логические правила ESLint (без форматирования)
  {
    files: ["**/*.js", "**/*.ts", "**/*.vue"],
    rules: {
      // Логические правила (оставляем ESLint)
      curly: ["error", "all"],
      "no-unused-vars": "off", // отключаем, используем typescript версию
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/strict-boolean-expressions": ["off"],

      // Правила форматирования УДАЛЯЕМ (их будет делать Prettier)
      // 'semi' - удалить
      // 'indent' - удалить
      // 'quotes' - удалить
      // 'space-before-blocks' - удалить
      // 'object-curly-spacing' - удалить
      // 'array-bracket-spacing' - удалить
      // 'comma-spacing' - удалить
      // 'comma-style' - удалить
      // 'eol-last' - удалить
      // 'no-trailing-spaces' - удалить
      // 'no-multiple-empty-lines' - удалить
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },

  // 7. Игнорируемые файлы/папки
  {
    ignores: [
      "**/node_modules/**",
      "**/.nuxt/**",
      "**/.output/**",
      "**/dist/**",
      "**/*.config.js",
      "**/*.config.ts",
    ],
  },
);
