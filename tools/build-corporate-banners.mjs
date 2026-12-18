import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "assets/corporate-banners");
const titles = JSON.parse(await fs.readFile(path.join(root, "tools/corporate-destination-titles.json"), "utf8"));
const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const clean = value => (value || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function fetchData(url, binary = false) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetch(url, { headers: { "User-Agent": "RoyyalToursBannerBuilder/1.0 (travel website)" } });
      if (!response.ok) throw new Error("HTTP " + response.status);
      return binary ? Buffer.from(await response.arrayBuffer()) : await response.json();
    } catch (error) {
      if (attempt === 3) throw error;
      await sleep(1000 * 2 ** attempt);
    }
  }
}
async function api(site, params) {
  return fetchData(site + "?" + new URLSearchParams({ ...params, format: "json" }));
}
await fs.mkdir(out, { recursive: true });
let credits = {};
try { credits = JSON.parse(await fs.readFile(path.join(out, "credits.json"), "utf8")); } catch {}
const force = new Set([]);
function suitable(image) {
  if (!image || image.width < image.height || image.width < 900) return false;
  const meta = image.extmetadata || {};
  const license = clean(meta.LicenseShortName?.value);
  return /CC BY|CC0|public domain|\bPD\b|GFDL/i.test(license)
    && /\.(jpe?g)(\?|$)/i.test(image.url)
    && !/\b(map|satellite|logo|flag|emblem|ISS\d|diagram)\b/i.test(decodeURIComponent(image.url).replaceAll("_", " "));
}
async function save(name, image, title) {
  const blob = await fetchData(image.thumburl || image.url, true);
  if (blob[0] !== 255 || blob[1] !== 216) throw new Error("Not JPEG");
  const meta = image.extmetadata || {};
  const file = slug(name) + ".jpg";
  await fs.writeFile(path.join(out, file), blob);
  credits[name] = { file, title, author: clean(meta.Artist?.value),
    license: clean(meta.LicenseShortName?.value), licenseUrl: clean(meta.LicenseUrl?.value), source: image.descriptionurl };
  await fs.writeFile(path.join(out, "credits.json"), JSON.stringify(credits, null, 2));
  console.log("OK", name, title);
}
const alternatives = {
  Delhi: ["India Gate", "Red Fort", "Humayun's tomb"],
  Sonmarg: ["Sonamarg", "Thajiwas Glacier"],
  Srinagar: ["Dal Lake", "Shalimar Bagh, Srinagar"],
  Kargil: ["Kargil, Ladakh", "Suru Valley"],
  Turtuk: ["Turtuk", "Shyok River"],
  Amritsar: ["Golden Temple", "Amritsar"],
  Chandigarh: ["Sukhna Lake", "Rock Garden of Chandigarh"],
  Kurukshetra: ["Brahma Sarovar", "Kurukshetra"],
  Panipat: ["Panipat", "Kabuli Bagh Mosque"],
  Rishikesh: ["Ram Jhula", "Rishikesh"],
  "Chardham Yatra": ["Kedarnath Temple", "Badrinath Temple"],
  "Uttar Pradesh": ["Varanasi", "Agra"],
  Agra: ["Taj Mahal"], Ayodhya: ["Ayodhya"],
  Prayagraj: ["Triveni Sangam", "Allahabad Fort"],
  Sarnath: ["Dhamek Stupa", "Sarnath"],
  Varanasi: ["Ghats of Varanasi", "Varanasi"],
  Vrindavan: ["Prem Mandir, Vrindavan", "Vrindavan"]
};
const pending = Object.keys(titles).filter(name => !credits[name] || force.has(name) || name === "Kurukshetra");
const candidates = pending.flatMap(name => (alternatives[name] || [titles[name]]).map(title => ({ name, title })));
const filenames = new Map();
for (let i = 0; i < candidates.length; i += 8) {
  const batch = candidates.slice(i, i + 8);
  const result = await api("https://en.wikipedia.org/w/api.php", {
    action: "query", titles: batch.map(x => x.title).join("|"), prop: "pageimages", piprop: "name", redirects: "1"
  });
  const redirects = new Map([...(result.query?.normalized || []), ...(result.query?.redirects || [])].map(x => [x.from, x.to]));
  for (const { title } of batch) {
    let resolved = title;
    for (let n = 0; n < 5 && redirects.has(resolved); n++) resolved = redirects.get(resolved);
    const page = Object.values(result.query?.pages || {}).find(p => p.title === resolved);
    if (page?.pageimage && /\.jpe?g$/i.test(page.pageimage)) filenames.set(title, page.pageimage);
  }
  await sleep(1000);
}
const infos = new Map();
const files = [...new Set(filenames.values())];
for (let i = 0; i < files.length; i += 6) {
  const batch = files.slice(i, i + 6);
  const result = await api("https://commons.wikimedia.org/w/api.php", {
    action: "query", titles: batch.map(x => "File:" + x).join("|"),
    prop: "imageinfo", iiprop: "url|size|extmetadata", iiurlwidth: "1400"
  });
  for (const page of Object.values(result.query?.pages || {})) {
    if (page.imageinfo?.[0]) infos.set(page.title.replace(/^File:/, "").replaceAll(" ", "_"), page.imageinfo[0]);
  }
  await sleep(1000);
}
for (const name of pending) {
  let saved = false;
  for (const { title } of candidates.filter(x => x.name === name)) {
    const filename = filenames.get(title);
    const image = infos.get(filename?.replaceAll(" ", "_"));
    if (!suitable(image)) continue;
    try {
      await save(name, image, filename);
      saved = true;
      break;
    } catch (error) { console.log("DOWNLOAD FAILED", name, error.message); }
  }
  if (!saved) console.log("FAILED", name, "No suitable photo");
  await sleep(1000);
}
