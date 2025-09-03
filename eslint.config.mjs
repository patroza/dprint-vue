import dprint from "@ben_12/eslint-plugin-dprint";
import eslintPluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

import { defineConfig } from "eslint/config"


export default defineConfig(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  eslintPluginVue.configs['flat/recommended'],

  {
    files: ['**/*.{ts,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
    },


    plugins: {
      "@ben_12/dprint": dprint,
    },

    rules: {
      ...dprint.configs["typescript-recommended"].rules,
      ...dprint.configs["markup-recommended"].rules,
      "@ben_12/dprint/typescript": [
        "error",
        {
          // Use dprint JSON configuration file (default: "dprint.json")
          // It may be created using `dprint init` command
          // See also https://dprint.dev/config/
          configFile: "dprint.json",
          config: {
            // The TypeScript configuration of dprint
            // See also https://dprint.dev/plugins/typescript/config/
          },
        },
      ],
    }
  })