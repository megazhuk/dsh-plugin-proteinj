/**
 * Build the browser half into DSH's window.__ModuleLoader__ envelope.
 * The source is JSX; React is provided by the DSH browser module table.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outFile = join(root, 'client', 'client.js')
mkdirSync(dirname(outFile), { recursive: true })
const result = await build({
  entryPoints: [join(root, 'client', 'src', 'main.jsx')],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  external: ['react'],
  jsx: 'transform',
  logLevel: 'warning',
  write: false,
  minify: false,
  legalComments: 'none',
})
const bundle = result.outputFiles[0].text.replace(/\n?\/\/# sourceMappingURL=.*$/m, '')
const wrapped = [
  '/* PROTEINJ client bundle — generated from client/src by scripts/build-client.mjs. */',
  'window.__ModuleLoader__.load({',
  '  id: "dsh-plugin-proteinj",',
  '  factory(require) {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  bundle,
  '    return module.exports;',
  '  },',
  '});',
  '',
].join('\n')
writeFileSync(outFile, wrapped, 'utf8')
console.log(`Built ${outFile} (${wrapped.length} bytes)`)
