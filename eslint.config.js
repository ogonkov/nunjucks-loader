import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import * as tsParser from '@typescript-eslint/parser';
import importPlugin from 'eslint-plugin-import';
import globals from 'globals';

export default [
    {
        ignores: ['lib/**', 'public/**', 'index.js', 'test/.coverage/**', 'test/bundles/**', 'test/integration/consumers/*/dist/**', 'test/integration/consumers/*/tests/**', 'test/integration/consumers/*/test/**']
    },
    js.configs.recommended,
    importPlugin.flatConfigs.recommended,
    importPlugin.flatConfigs.typescript,
    {
        settings: {
            'import/resolver': {typescript: {}}
        }
    },
    {
        files: ['**/*.{js,mjs,cjs,ts}'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module'
        },
        rules: {
            'import/no-duplicates': ['error', {'prefer-inline': true}],
            quotes: [
                'error',
                'single',
                {
                    avoidEscape: true
                }
            ],

            'import/order': [
                'error',
                {
                    'newlines-between': 'always',
                    alphabetize: {
                        order: 'asc',
                        caseInsensitive: false
                    }
                }
            ]
        }
    },
    {
        files: ['**/*.{js,mjs,cjs,ts}'],
        ignores: ['src/public/**', '!src/public/**/*.spec.ts'],
        languageOptions: {globals: globals.node}
    },
    {
        files: ['src/public/**/*.ts'],
        ignores: ['src/public/**/*.spec.ts'],
        languageOptions: {globals: globals.browser},
        rules: {
            'import/no-nodejs-modules': 'error',
            '@typescript-eslint/no-restricted-imports': ['error', {
                paths: [{
                    name: 'nunjucks',
                    allowTypeImports: true,
                    message: 'Use nunjucks/browser/nunjucks-slim.js for browser runtime imports.'
                }]
            }]
        }
    },
    {
        files: ['**/*.ts'],
        languageOptions: {parser: tsParser},
        plugins: {'@typescript-eslint': tsPlugin},
        rules: {
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': 'error',
            '@typescript-eslint/no-import-type-side-effects': 'error',
            '@typescript-eslint/consistent-type-imports': ['error', {
                prefer: 'type-imports',
                fixStyle: 'inline-type-imports',
                disallowTypeAnnotations: false
            }],
            '@typescript-eslint/no-non-null-assertion': 'error',
            'no-undef': 'off',
            'no-dupe-class-members': 'off',
            'no-redeclare': 'off',
            '@typescript-eslint/no-redeclare': 'error'
        }
    },
    {
        files: ['**/*.ts'],
        ignores: ['**/*.{spec,test}.ts'],
        rules: {
            '@typescript-eslint/no-unused-vars': ['error', {
                varsIgnorePattern: '^_',
                args: 'all',
                argsIgnorePattern: '^_',
                caughtErrors: 'all',
                caughtErrorsIgnorePattern: '^_'
            }]
        }
    },
    {
        files: ['test/integration/assertions/*-renders.ts'],
        rules: {
            // These imports resolve inside each consumer after its bundles are built.
            'import/no-unresolved': ['error', {ignore: ['^#dist/']}]
        }
    },
    {
        files: ['src/@types/**/*.ts'],
        rules: {'@typescript-eslint/no-unused-vars': 'off'}
    }
];
