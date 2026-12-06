import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    ignores: [
      'dist-packages/**',
      '.agents/**',
      'playwright-report/**',
      'test-results/**',
      'tiers/*/server/db/migrations/**',
    ],
  },
  {
    files: ['tiers/basic/**/*.{ts,mts,cts,js,mjs,vue}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '*tiers/standard*',
                '**/tiers/standard/**',
                '../standard/*',
                '../../standard/*',
                '../../../standard/*',
                '../../../../standard/*',
                '../../../../../standard/*',
              ],
              message: 'Tier Basic dilarang mengimpor modul apa pun dari Tier Standard.',
            },
          ],
        },
      ],
    },
  },
  {
    rules: {
      'vue/multi-word-component-names': 'off',
      'vue/no-multiple-template-root': 'off',
    },
  },
)
