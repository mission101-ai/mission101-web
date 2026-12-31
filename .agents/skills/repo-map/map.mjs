#!/usr/bin/env node
/**
 * What belongs together on this site, read from the files as they are now.
 *
 * map.mjs             every page: its component, and whether it is prerendered, in the sitemap and in a test
 * map.mjs /en/events/ one page: its component, sections, texts and tests
 * map.mjs "TEXT"      where a text or key lives: key, both languages, the components that show it, the tests that name it
 * map.mjs check       what is in one place and missing in another; exits with 1 then
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE_URL, getAllPrerenderRoutes, loadLocales } from '../../../scripts/seo-head.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf-8');
const walk = (folder) =>
  fs.readdirSync(path.join(root, folder), { withFileTypes: true }).flatMap((entry) => {
    const file = `${folder}/${entry.name}`;
    return entry.isDirectory() ? walk(file) : [file];
  });

const sources = walk('src').filter((file) => /\.tsx?$/.test(file) && !file.includes('/components/ui/'));
const specs = walk('e2e');
const prerendered = getAllPrerenderRoutes().map((route) => route.urlPath);
const sitemap = [...read('public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].replace(BASE_URL, ''));
const routes = [...read('src/App.tsx').matchAll(/<Route path="([^"]+)" element={<(\w+)/g)]
  .map(([, url, component]) => ({ url, component }))
  .filter(({ url }) => url === '/' || url.endsWith('/'));

function flatten(value, prefix = '') {
  if (value === null || typeof value !== 'object') return { [prefix]: String(value) };
  return Object.assign({}, ...Object.entries(value).map(([key, inner]) => flatten(inner, prefix ? `${prefix}.${key}` : key)));
}
const locales = loadLocales();
const texts = { en: flatten(locales.en), ua: flatten(locales.ua) };

/** Every key a component names, `a.${slug}.b` too: file, and a pattern that fits the key and all below it. */
const uses = sources.flatMap((file) =>
  [...read(file).matchAll(/[`'"]([\w-]+(?:\.(?:[\w-]+|\$\{[^}]+\}))+)[`'"]/g)]
    .filter(([, key]) => key.split('.')[0] in locales.en)
    .map(([, key]) => {
      const pattern = key.split(/\$\{[^}]+\}/).map((part) => part.replace(/[.]/g, '\\.')).join('[^.]+');
      return { file, key, pattern: new RegExp(`^${pattern}(\\.|$)`) };
    })
);

/** On every page, so their texts say nothing about one page. */
const SHARED = /(UzhhorodNav|FooterSection|SEO|CursorGlow)\.tsx$/;

const component = (url) => routes.find((route) => new RegExp(`^${route.url.replace(/:\w+/g, '[^/]+')}$`).test(url))?.component;
const testsOf = (word) =>
  specs.flatMap((file) => read(file).split('\n').flatMap((line, index) => (line.includes(word) ? [`${file}:${index + 1}`] : [])));
const show = (title, lines) => console.log(`${title}: ${lines.length ? lines.join(', ') : 'none'}`);

function pages() {
  for (const url of new Set([...prerendered, ...sitemap])) {
    const missing = [!prerendered.includes(url) && 'NOT prerendered', !sitemap.includes(url) && 'NOT in the sitemap'].filter(Boolean);
    console.log([url, component(url) ?? 'NO ROUTE', ...missing].join(' | '));
  }
}

function page(url) {
  const slashed = url.endsWith('/') ? url : `${url}/`;
  const name = component(slashed);
  if (!name) return console.log(`${url}: no such route in src/App.tsx`);
  const file = `src/pages/${name}.tsx`;
  const parts = [...read(file).matchAll(/from '@\/(components\/[^']+)'/g)].map((match) => `src/${match[1]}.tsx`);
  console.log(`${slashed}: ${file}`);
  show('Parts', parts);
  show('Texts in src/i18n/locales/', [...new Set(uses.filter((use) => [file, ...parts].includes(use.file) && !SHARED.test(use.file)).map((use) => use.key))]);
  show('Prerendered by scripts/seo-head.mjs', [String(prerendered.includes(slashed))]);
  show('In public/sitemap.xml', [String(sitemap.includes(slashed))]);
  show('Tests', testsOf(slashed.replace(/\/$/, '') || "goto('/')"));
}

function find(word) {
  const has = (text) => text?.toLowerCase().includes(word.toLowerCase());
  const keys = Object.keys({ ...texts.en, ...texts.ua }).filter((key) => has(key) || has(texts.en[key]) || has(texts.ua[key]));
  for (const key of keys.slice(0, 15)) {
    console.log(`\n${key}\n  en: ${texts.en[key] ?? 'MISSING'}\n  ua: ${texts.ua[key] ?? 'MISSING'}`);
    show('  shown by', [...new Set(uses.filter((use) => use.pattern.test(key)).map((use) => use.file))]);
  }
  if (keys.length > 15) console.log(`\n… and ${keys.length - 15} more keys: use more words`);
  const files = [...sources, 'index.html', 'scripts/seo-head.mjs', ...walk('public').filter((file) => /\.(html|xml|txt)$/.test(file))];
  console.log('');
  show('Also written in', files.filter((file) => has(read(file))));
  show('Tests', testsOf(word));
}

function check() {
  const wrong = [
    ...Object.keys(texts.en).filter((key) => !(key in texts.ua)).map((key) => `${key}: only in en.json`),
    ...Object.keys(texts.ua).filter((key) => !(key in texts.en)).map((key) => `${key}: only in ua.json`),
    ...prerendered.filter((url) => !sitemap.includes(url)).map((url) => `${url}: prerendered, not in public/sitemap.xml`),
    ...sitemap.filter((url) => !prerendered.includes(url)).map((url) => `${url}: in the sitemap, not in scripts/seo-head.mjs`),
    ...prerendered.filter((url) => !component(url)).map((url) => `${url}: no route in src/App.tsx`),
  ];
  console.log(wrong.length ? wrong.join('\n') : 'ok');
  process.exitCode = wrong.length ? 1 : 0;
}

const word = process.argv.slice(2).join(' ').trim();
if (!word) pages();
else if (word === 'check') check();
else if (word.startsWith('/')) page(word);
else find(word);
