// eslint.config.js 极简无额外依赖版
const pluginPrettier = require('eslint-plugin-prettier')

module.exports = [
  {
    files: ['**/*.js'],
    ignores: ['node_modules/**', 'dist/**'],
    plugins: {
      prettier: pluginPrettier
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      // 手动写全局变量，不需要globals包
      globals: {
        // Node CommonJS 全局
        require: 'readonly',
        module: 'readonly',
        exports: 'readonly',
        __filename: 'readonly',
        __dirname: 'readonly',
        process: 'readonly',
        // 浏览器全局
        window: 'readonly',
        document: 'readonly',
        console: 'readonly'
      }
    },
    rules: {
      // 复刻官方 recommended 基础规则
      'no-undef': 'error',
      'no-unused-vars': 'warn',
      'no-debugger': 'warn',
      'prettier/prettier': 'error',
      'no-var': 'error',
      'prefer-const': 'warn'
    }
  }
]