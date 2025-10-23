// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
   {
      ignores: ['eslint.config.mjs'],
   },
   eslint.configs.recommended,
   ...tseslint.configs.recommendedTypeChecked,
   eslintPluginPrettierRecommended,
   {
      languageOptions: {
         globals: {
            ...globals.node,
            ...globals.jest,
         },
         sourceType: 'commonjs',
         parserOptions: {
            projectService: true,
            tsconfigRootDir: import.meta.dirname,
         },
      },
   },
   {
      rules: {
         'no-prototype-builtins': 'off',
         '@typescript-eslint/interface-name-prefix': 'off',
         '@typescript-eslint/explicit-function-return-type': 'off',
         '@typescript-eslint/explicit-module-boundary-types': 'off',
         '@typescript-eslint/no-explicit-any': 'off',
         '@typescript-eslint/no-unsafe-assignment': 'off',
         '@typescript-eslint/no-unsafe-call': 'off',
         '@typescript-eslint/no-unsafe-member-access': 'off',
         '@typescript-eslint/no-unsafe-argument': 'warn',
         '@typescript-eslint/no-floating-promises': 'off',
         '@typescript-eslint/no-unsafe-return': 'off',
         '@typescript-eslint/no-empty-object-type': 'off',
         '@typescript-eslint/await-thenable': 'off',
         '@typescript-eslint/require-await': 'off',
         '@typescript-eslint/no-unsafe-enum-comparison': 'off',
         '@typescript-eslint/no-unused-vars': [
            'error',
            {
               args: 'all',
               argsIgnorePattern: '^_',
               caughtErrors: 'all',
               caughtErrorsIgnorePattern: '^_',
               destructuredArrayIgnorePattern: '^_',
               varsIgnorePattern: '^_',
               ignoreRestSiblings: true,
            },
         ],
         'no-case-declarations': 'off',
         'no-useless-escape': 'off',
         'no-empty-function': [
            'error',
            { allow: ['arrowFunctions', 'constructors'] },
         ],
         quotes: ['error', 'single'],
         'no-multiple-empty-lines': ['error', { max: 1 }],
         '@typescript-eslint/naming-convention': [
            'error',
            {
               selector: 'interface',
               format: ['PascalCase'],
               prefix: ['I'],
            },
            {
               selector: 'enum',
               format: ['PascalCase'],
               prefix: ['E'],
            },
            {
               selector: 'typeAlias',
               format: ['PascalCase'],
               prefix: ['Ty'],
            },
            {
               selector: 'class',
               format: ['PascalCase'],
               suffix: [
                  'Dto',
                  'Entity',
                  'Controller',
                  'Module',
                  'Service',
                  'Decorator',
                  'Config',
                  'Guard',
                  'Decorator',
                  'Strategy',
                  'Filter',
                  'Adapter',
                  'Interceptor',
                  'Pipe',
               ],
            },
         ],
      },
   },
);
