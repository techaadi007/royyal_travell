import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "assets/tour-card-photos");
const candidates = {
  "mathura-agra": ["Krishna Janmasthan Temple Complex", "Vishram Ghat", "Mathura"],
  "golden-triangle": ["Hawa Mahal", "Amer Fort"],
  "amritsar-vaishnodevi": ["Golden Temple", "Amritsar"],
  "shimla-manali": ["Solang Valley", "Manali, Himachal Pradesh"],
  "uttarakhand-nainital": ["Nainital Lake", "Nainital"],
  "char-dham": ["Badrinath Temple", "Gangotri Temple"],
  "himalayan-5n6d": ["Rishikesh", "Lakshman Jhula"],
  "mussoorie-8d7n": ["Kanatal", "Dhanaulti", "Mussoorie"],
  "rajasthan-grand-tour": ["Jaisalmer Fort", "Mehrangarh"],
  "khatu-salasar-jeen-mata": ["Khatu Shyam Ji Temple", "Khatu Shyam Ji", "Salasar Balaji"]
};
const clean = s => (s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function request(url, binary = false) {
  for (let i = 0; i < 4; i++) {
    try {
      const res = await fetch(url, {headers: {"User-Agent": "RoyyalTourist/1.0 (travel website destination photos)"}});
      if (!res.ok) throw Error("HTTP " + res.status);
      return binary ? Buffer.from(await res.arrayBuffer()) : await res.json();
    } catch (e) {
      if (i === 3) throw e;
      await sleep(1500 * 2 ** i);
    }
  }
}
const api = (base, params) => request(base + "?" + new URLSearchParams({...params, format: "json"}));
await fs.mkdir(out, {recursive: true});
let credits = {};
try { credits = JSON.parse(await fs.readFile(path.join(out, "credits.json"), "utf8")); } catch {}
for (const [id, titles] of Object.entries(candidates)) {
  if (credits[id]) continue;
  for (const title of titles) {
    try {
      const page = await api("https://en.wikipedia.org/w/api.php", {action: "query", titles: title, redirects: "1", prop: "pageimages", piprop: "name"});
      const filename = Object.values(page.query?.pages || {})[0]?.pageimage;
      if (!filename || !/\.jpe?g$/i.test(filename)) continue;
      const info = await api("https://commons.wikimedia.org/w/api.php", {action: "query", titles: "File:" + filename, prop: "imageinfo", iiprop: "url|size|extmetadata", iiurlwidth: "1400"});
      const img = Object.values(info.query?.pages || {})[0]?.imageinfo?.[0];
      const meta = img?.extmetadata || {};
      const license = clean(meta.LicenseShortName?.value);
      if (!img || img.width < img.height || img.width < 900 || !/CC BY|CC0|public domain|\bPD\b|GFDL/i.test(license)) continue;
      const data = await request(img.thumburl || img.url, true);
      if (data[0] !== 255 || data[1] !== 216) continue;
      const file = id + ".jpg";
      await fs.writeFile(path.join(out, file), data);
      credits[id] = {file, title: filename, author: clean(meta.Artist?.value), license, licenseUrl: clean(meta.LicenseUrl?.value), source: img.descriptionurl};
      await fs.writeFile(path.join(out, "credits.json"), JSON.stringify(credits, null, 2));
      console.log("Saved", id, filename);
      break;
    } catch (e) { console.log("Skipped", title, e.message); }
    await sleep(1000);
  }
  await sleep(1000);
}
await fs.writeFile(path.join(out, "credits.js"), "window.tourCardPhotoCredits = " + JSON.stringify(credits) + ";\n");
