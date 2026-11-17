// Rebuilds js/app.offline.js and js/lab-home.offline.js from the ES-module sources in js/.
// Run after editing any js/*.js file (needs Node.js):
//   npm install esbuild@0.23.1
//   node tools/build-offline.mjs

// Bundles the Robot Lab ES modules into the classic-script *.offline.js files the pages load
// (so the lab works when opened straight from disk, file://, with no web server).
import * as esbuild from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const lab = path.resolve(process.argv[2] || fileURLToPath(new URL('..', import.meta.url)));
const vendor = path.join(lab, 'vendor/three');

const plugin = {
  name: 'robotlab',
  setup(b) {
    // './sim.js?v=abc' → './sim.js'
    b.onResolve({ filter: /\?v=/ }, args => ({ path: path.resolve(args.resolveDir, args.path.replace(/\?.*$/, '')) }));
    b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(vendor, 'three.module.min.js') }));
    b.onResolve({ filter: /^three\/addons\// }, args => ({ path: path.join(vendor, 'addons', args.path.slice('three/addons/'.length)) }));
  },
};

for (const [entry, out] of [['js/app.js', 'js/app.offline.js'], ['js/lab-home.js', 'js/lab-home.offline.js']]) {
  await esbuild.build({
    entryPoints: [path.join(lab, entry)],
    outfile: path.join(lab, out),
    bundle: true, format: 'iife', minify: true, target: 'es2022', legalComments: 'none',
    plugins: [plugin], logLevel: 'warning',
  });
  console.log('built', out);
}
