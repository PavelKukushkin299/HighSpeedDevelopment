// eslint.config.js
import js from '@eslint/js';
import tseslint from 'typescript-eslint'; // Импортируем основной пакет
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';

export default tseslint.config( // Используем хелпер tseslint.config
    // 1. Базовые рекомендованные конфигурации (без проверки типов)
    js.configs.recommended,
    ...pluginVue.configs['flat/recommended'],

    // 2. КОНФИГУРАЦИИ С ПРОВЕРКОЙ ТИПОВ (самое важное!)
    //    Они подключают правила, которые требуют информации о типах.
    ...tseslint.configs.recommendedTypeChecked,
    // ...tseslint.configs.strictTypeChecked, // Опционально: ещё более строгие правила

    // 3. Настройки для Vue файлов
    {
        files: ['**/*.vue'],
        languageOptions: {
            parser: 'vue-eslint-parser',
            parserOptions: {
                parser: tseslint.parser, // Используем парсер из tseslint
                ecmaVersion: 'latest',
                sourceType: 'module',
                // НАСТРОЙКИ ПАРСЕРА ДЛЯ ТИПОВ (ключевая часть!)
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
    },

    // 4. Настройки для TS/JS файлов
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

    // 5. Ваши личные правила (C# стиль)
    {
        files: ['**/*.js', '**/*.ts', '**/*.vue'],
        rules: {
            'semi': ['error', 'always'],
            'indent': ['error', 4],
            'quotes': ['error', 'single', { 'avoidEscape': true }],
            'curly': ['error', 'all'],
            'space-before-blocks': ['error', 'always'],
            'object-curly-spacing': ['error', 'always'],
            'array-bracket-spacing': ['error', 'always'],
            'comma-spacing': ['error', { 'before': false, 'after': true }],
            'comma-style': ['error', 'last'],
            'eol-last': ['error', 'always'],
            'no-trailing-spaces': 'error',
            'no-multiple-empty-lines': ['error', { 'max': 1 }],

            // Отключаем правило, вызвавшее ошибку, если оно всё ещё мешает
            // '@typescript-eslint/strict-boolean-expressions': 'off'
        },
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
    },

    // 6. Игнорируемые файлы/папки
    {
        ignores: [
            '**/node_modules/**',
            '**/.nuxt/**',
            '**/.output/**',
            '**/dist/**',
            '**/*.config.js',
            '**/*.config.ts',
        ],
    }
);