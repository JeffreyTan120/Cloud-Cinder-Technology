import { build } from 'esbuild'; import { readFileSync, writeFileSync, mkdirSync, statSync, copyFileSync } from 'fs'; import { gzipSync } from 'zlib';
const dev = process.argv.includes('--dev'), out = dev ? process.env.OUT : '../../showcase/inside';
const squeeze = s => s.replace(/\/\*\s*glsl\s*\*\/`([\s\S]*?)`/g, (_, x) => '`' + x.replace(/\/\/.*$/gm, '').split('\n').map(l => l.trim().startsWith('#') ? '\n' + l.trim() + '\n' : l.trim().replace(/\s+/g, ' ').replace(/ ?([-+*\/=<>(){},;?:&|!]) ?/g, '$1')).join(' ').replace(/ ?\n+ ?/g, '\n') + '`');
const glsl = { name: 'glsl', setup(b) { b.onLoad({ filter: /src[\\/].*\.js$/ }, a => { let s = readFileSync(a.path, 'utf8'); if (!dev) s = squeeze(s).replace(/^\s*\/\/.*$/gm, ''); return { contents: s, loader: 'js' }; }); } };
mkdirSync(out, { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', target: 'es2022', minify: !dev, legalComments: 'none', define: { __DEV__: String(dev) }, outfile: out + '/app.js', plugins: [glsl] });
copyFileSync('share.jpg', out + '/share.jpg'); let h = readFileSync('index.html', 'utf8'); const kb = Math.round((gzipSync(readFileSync(out + '/app.js')).length + gzipSync(h).length) / 1024); writeFileSync(out + '/index.html', h.replaceAll('{{KB}}', kb)); console.log(out, Math.round(statSync(out + '/app.js').size / 1024) + ' KB, sent as ' + kb + ' KB');
