import { defineConfig } from 'tsdown'

export default defineConfig({
  platform: 'neutral',
  format: ['cjs', 'esm'],
  dts: true,
  exports: true,
})
