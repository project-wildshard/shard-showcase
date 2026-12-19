// Puts the spirit's look where layers/ reads it: recipe.json and recipe.glsl
// into layers/light.json, beside what only a picture of a hero needs.
//
//   node layers.mjs [layers folder]
//
// Change the look in recipe.json or recipe.glsl, run this, then
// `record.mjs --restyle <take folder>`.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), to = join(resolve(process.argv[2] ?? join(here, '../../../../layers')), 'light.json');
const recipe = JSON.parse(readFileSync(join(here, '../recipe.json'), 'utf8')), glsl = readFileSync(join(here, '../recipe.glsl'), 'utf8').split('\n').filter((l) => !l.startsWith('//'));
const old = JSON.parse(readFileSync(to, 'utf8'));
const own = { detailR: 0.05, hugR: 0.0075, thinR: 0.035, exposure: 1.2 }; // in hero heights, but the exposure
for (const k of Object.keys(own)) if (old.made && typeof old[k] === 'number') own[k] = old[k]; // yours to change in light.json
const line = (o) => Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n');
writeFileSync(to, `{\n  "made": "by hub/modules/spirit/make/layers.mjs; change recipe and glsl there",\n${line(own)},\n  "recipe": ${JSON.stringify(recipe)},\n  "glsl": [\n${glsl.filter(Boolean).map((l) => '    ' + JSON.stringify(l)).join(',\n')}\n  ]\n}\n`);
console.log(to);
