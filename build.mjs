// Assemble les sources de src/ en un seul fichier HTML autonome.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = p => readFileSync(join(root, 'src', p), 'utf8');

const css = src('style.css');
const body = readdirSync(join(root, 'src', 'html')).filter(f => f.endsWith('.html')).sort().map(f => src('html/' + f)).join('\n');
const js = ['math', 'core', 'figs', 'sims-a', 'sims-b', 'sims-c', 'train'].map(n => `/* ===== ${n}.js ===== */\n` + src(`js/${n}.js`)).join('\n') + '\nboot();\n';

if (/<\/script/i.test(js)) throw new Error('« </script » dans le JS');
let html = src('index.html');
// les fonctions de remplacement évitent l'interprétation des « $ » du code
html = html.replace('/*@@CSS@@*/', () => css).replace('<!--@@BODY@@-->', () => body).replace('/*@@JS@@*/', () => js);
if (/@@(CSS|BODY|JS)@@/.test(html)) throw new Error('marqueur non remplacé');

// index.html : la page servie par GitHub Pages (et le fichier à ouvrir hors-ligne)
const out = join(root, 'index.html');
writeFileSync(out, html);
console.log('OK', out, (html.length / 1024).toFixed(0) + ' Ko');
