import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true, // Generate declaration files
  clean: true, // Remove all files in the output directory before building
  sourcemap: true,
  shims: true, // Inject cjs and esm shims if needed
  banner: { // Add a banner to the generated files
    js: '#!/usr/bin/env node'
  },
  external: ['ink', 'react'] // Exclude external dependencies from the build
})
