// node stills.mjs <outDir> <t1,t2,...>  -> PNG stills + contact sheet input
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [out, ts] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'Film'});
for (const t of ts.split(',').map(Number)) {
  await renderStill({composition, serveUrl, frame: Math.round(t * 30), output: path.join(out, `t${t.toFixed(2).padStart(6, '0')}.png`), imageFormat: 'png'});
  process.stdout.write(`${t} `);
}
