import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { vehicles } from '../src/vehicles.js';

const output = new URL('../public/vehicles/', import.meta.url);
const manifest = new URL('../src/vehiclePhotos.json', import.meta.url);
const cache = new URL('./vehicle-sources.json', import.meta.url);
const headers = { 'User-Agent': 'SriChowdeshwariTravelsFleet/1.0 (vehicle catalogue photo attribution)' };
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const plain = value => String(value || '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").trim();
const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const normalize = title => title.replaceAll('_', ' ').toLowerCase();
async function get(url) {
  let error;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response;
    } catch (err) {
      error = err;
      await sleep(1500 * (attempt + 1));
    }
  }
  throw error;
}
async function readJson(url) {
  try { return JSON.parse(await readFile(url, 'utf8')); } catch { return {}; }
}
await mkdir(output, { recursive: true });
const sources = await readJson(cache);
const photos = await readJson(manifest);
const overrides = {
  'Maruti Suzuki WagonR': '2020_Maruti_Suzuki_Wagon_R_VXi_(O)_(India)_front_view.png',
  'Maruti Suzuki Baleno': '2022_Maruti_Suzuki_Baleno_Alpha_(India)_front_view.jpg',
  'Toyota Urban Cruiser Taisor': 'Front_view_of_Toyota_Urban_Cruiser_Taisor.jpg',
  'MG Hector': 'MG_Hector_Diesel_(India)_front_view.png',
  'Kia Carens': '2022_Kia_Carens_1.4_(India)_front_view_01.jpg',
  'Toyota Innova': '2014_Toyota_Innova_2.5_J_in_Silver_Metallic,_front_right.jpg',
  'Toyota Innova Crysta': 'Toyota_Innova_Crysta_2.4_Z_front_right.jpg',
  'Audi A6': 'Audi_A6_C8.jpg',
  'Volvo S90': '2016_Volvo_S90_Inscription_front.jpg',
  'Mahindra Thar': 'Mahindra_Thar_Photoshoot_at_Perupalem_Beach_(West_Godavari_District,_AP,_India)_Djdavid.jpg'
};
for (const [name, filename] of Object.entries(overrides)) {
  sources[name] = { filename, article: name };
  if (photos[name]?.filename !== filename) delete photos[name];
}
await writeFile(cache, JSON.stringify(sources, null, 2) + '\n');
for (const vehicle of vehicles) {
  if (sources[vehicle.name]) continue;
  try {
    const url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(vehicle.article.replaceAll(' ', '_'));
    const summary = await (await get(url)).json();
    const original = summary.originalimage?.source;
    if (!original?.includes('/wikipedia/commons/')) throw new Error('No Commons photo');
    const parts = new URL(original).pathname.split('/');
    const filename = decodeURIComponent(parts.includes('thumb') ? parts.at(-2) : parts.at(-1));
    sources[vehicle.name] = { filename, article: summary.title };
    await writeFile(cache, JSON.stringify(sources, null, 2) + '\n');
    console.log('SOURCE', vehicle.name, filename);
  } catch (err) { console.error('SOURCE FAILED', vehicle.name, err.message); }
  await sleep(450);
}
const pending = vehicles.filter(vehicle => sources[vehicle.name] && !photos[vehicle.name]);
for (let i = 0; i < pending.length; i += 10) {
  const batch = pending.slice(i, i + 10);
  const api = new URL('https://commons.wikimedia.org/w/api.php');
  api.search = new URLSearchParams({
    action: 'query', titles: batch.map(v => 'File:' + sources[v.name].filename).join('|'),
    prop: 'imageinfo', iiprop: 'url|extmetadata|mime', iiurlwidth: '800', format: 'json', redirects: '1'
  });
  let query;
  try { query = (await (await get(api)).json()).query; }
  catch (err) { console.error('BATCH FAILED', err.message); continue; }
  const aliases = new Map([...(query.normalized || []), ...(query.redirects || [])].map(x => [normalize(x.from), x.to]));
  for (const vehicle of batch) {
    try {
      let title = 'File:' + sources[vehicle.name].filename;
      for (let j = 0; j < 5 && aliases.has(normalize(title)); j++) title = aliases.get(normalize(title));
      const page = Object.values(query.pages).find(p => normalize(p.title) === normalize(title));
      const image = page?.imageinfo?.[0];
      if (!image || !['image/jpeg', 'image/png', 'image/webp'].includes(image.mime)) throw new Error('No supported photo');
      const meta = image.extmetadata || {};
      const license = plain(meta.LicenseShortName?.value);
      if (!/^(CC BY|CC0|Public domain|PDM)/i.test(license)) throw new Error('Review license: ' + license);
      const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[image.mime];
      const file = slug(vehicle.name) + '.' + extension;
      let response;
      try {
        response = await fetch(image.thumburl || image.url, { headers, signal: AbortSignal.timeout(20000) });
        if (!response.ok) throw new Error('Thumbnail unavailable');
      } catch { response = await get(image.url); }
      await writeFile(new URL(file, output), new Uint8Array(await response.arrayBuffer()));
      photos[vehicle.name] = {
        file: '/vehicles/' + file, source: image.descriptionurl, author: plain(meta.Artist?.value) || 'See source',
        license, licenseUrl: plain(meta.LicenseUrl?.value), article: sources[vehicle.name].article,
        filename: sources[vehicle.name].filename
      };
      await writeFile(manifest, JSON.stringify(photos, null, 2) + '\n');
      console.log('PHOTO', vehicle.name);
    } catch (err) { console.error('PHOTO FAILED', vehicle.name, err.message); }
    await sleep(300);
  }
  await sleep(1500);
}
console.log('Photos:', Object.keys(photos).length, '/', vehicles.length);
