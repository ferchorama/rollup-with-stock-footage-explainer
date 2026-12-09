// Full render: node render.mjs <Film> <out.mp4>   (H.264 + AAC, 30 fps, 1080x1920)
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [id, out] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id, chromiumOptions: {gl: 'angle'}});
let last = -1;
await renderMedia({composition, serveUrl, codec: 'h264', audioCodec: 'aac', audioBitrate: '320k', crf: 14, x264Preset: 'veryfast', outputLocation: out, chromiumOptions: {gl: 'angle'}, concurrency: 6,
  onProgress: ({progress}) => { const p = Math.floor(progress * 10); if (p !== last) { last = p; process.stdout.write(`${p * 10}% `); } }});
console.log(`\n${id} -> ${out} (${composition.durationInFrames} frames)`);
