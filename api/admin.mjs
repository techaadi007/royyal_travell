// Admin panel backend (Vercel Function).
// Every save becomes one commit on GitHub, and Vercel deploys that commit.
//
// Environment variables, set in Vercel and never in this public repo:
//   ADMIN_PASSWORD  password for admin.html, at least 12 characters
//   GITHUB_TOKEN    fine-grained token for this repo, "Contents: Read and write"
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const REPO = "techaadi007/royyal_travell";
const BRANCH = "main";
const CATALOGUE = "data/catalogue.js";
const PREFIX = "window.royyalCatalogue = ";
const COOKIE = "__Host-rt_admin";
const SESSION_HOURS = 12;
const TOUR_ICONS = { spiritual: "🛕", hills: "🏔️", heritage: "🏰", corporate: "💼" };
const VEHICLE_CATEGORIES = ["cars", "traveller", "bus"];

class UserError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

const reply = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

// Login --------------------------------------------------------------------
const sha = (value) => createHash("sha256").update(value).digest();
const same = (a, b) => timingSafeEqual(sha(a), sha(b));
// Changing the password or the token signs everyone out
const sign = (value) => createHmac("sha256", `${process.env.ADMIN_PASSWORD}:${process.env.GITHUB_TOKEN}`)
  .update(value).digest("base64url");

function sessionCookie(hours) {
  const expires = String(Date.now() + hours * 3600_000);
  const value = hours ? `${expires}.${sign(expires)}` : "";
  return `${COOKIE}=${value}; Path=/; Max-Age=${hours * 3600}; HttpOnly; Secure; SameSite=Strict`;
}

function isSignedIn(request) {
  const cookie = (request.headers.get("cookie") || "").split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  const [expires, signature] = (cookie?.slice(COOKIE.length + 1) || "").split(".");
  return Boolean(expires && signature && same(signature, sign(expires)) && Number(expires) > Date.now());
}

// Slows down password guessing (per running instance)
let failures = [];
async function login(password) {
  failures = failures.filter((time) => time > Date.now() - 15 * 60_000);
  if (failures.length >= 10) throw new UserError("Too many wrong passwords. Try again after 15 minutes.", 429);
  if (typeof password === "string" && same(password, process.env.ADMIN_PASSWORD)) {
    failures = [];
    return;
  }
  failures.push(Date.now());
  await new Promise((resolve) => setTimeout(resolve, 1000));
  throw new UserError("Wrong password.", 401);
}

// GitHub -------------------------------------------------------------------
async function github(path, body, method = body ? "POST" : "GET") {
  const response = await fetch(`https://api.github.com/repos/${REPO}/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      "User-Agent": "website-admin"
    },
    body: body && JSON.stringify(body)
  });
  if (response.ok) return response.json();
  console.error("GitHub", method, path, response.status, await response.text());
  if (response.status === 401) throw new UserError("GitHub token is wrong or has expired. Create a new one and update GITHUB_TOKEN in Vercel.", 502);
  if (response.status === 403 || response.status === 404) throw new UserError("GitHub token does not have write access to this repository (Contents: Read and write).", 502);
  const error = new UserError("GitHub did not accept the change. Nothing was saved, please try again.", 502);
  error.githubStatus = response.status;
  throw error;
}

async function readCatalogue(ref) {
  const file = await github(`contents/${CATALOGUE}?ref=${ref}`);
  const text = Buffer.from(file.content, "base64").toString("utf8").trim();
  return JSON.parse(text.slice(PREFIX.length).replace(/;$/, ""));
}

// Applies the change to the newest catalogue, so an older open tab or a code
// push in between never gets overwritten
async function commitChange(files, change) {
  const blobs = await Promise.all(files.map(async ({ path, data }) => ({
    path, mode: "100644", type: "blob", sha: (await github("git/blobs", { content: data, encoding: "base64" })).sha
  })));
  for (let attempt = 1; ; attempt++) {
    const head = (await github(`git/ref/heads/${BRANCH}`)).object.sha;
    const [base, catalogue] = await Promise.all([github(`git/commits/${head}`), readCatalogue(head)]);
    const message = change(catalogue);
    if (!catalogue.tours.some((t) => !t.hidden) || !catalogue.vehicles.some((v) => !v.hidden)) {
      throw new UserError("At least one tour and one vehicle must stay visible on the website.");
    }
    catalogue.updatedAt = new Date().toISOString();
    const content = `${PREFIX}${JSON.stringify(catalogue, null, 2)};\n`;
    const tree = await github("git/trees", {
      base_tree: base.tree.sha,
      tree: [...blobs, { path: CATALOGUE, mode: "100644", type: "blob", content }]
    });
    const commit = await github("git/commits", { message, tree: tree.sha, parents: [head] });
    try {
      await github(`git/refs/heads/${BRANCH}`, { sha: commit.sha, force: false }, "PATCH");
      return { catalogue, commit: commit.sha };
    } catch (error) {
      // 422: someone else pushed meanwhile; start again from their commit
      if (error.githubStatus !== 422 || attempt === 3) throw error;
    }
  }
}

// Form data ----------------------------------------------------------------
const text = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const list = (value, max = 40) => (Array.isArray(value) ? value : []).map((v) => text(v, 300)).filter(Boolean).slice(0, max);
function required(value, label) {
  if (!value.length) throw new UserError(`${label} is required.`);
  return value;
}
function oneOf(value, options, label) {
  if (!options.includes(value)) throw new UserError(`Choose a ${label}.`);
  return value;
}

const slug = (name) => name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "item";

function imageExtension(bytes) {
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") return "jpg";
  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return "png";
  if (bytes.subarray(0, 4).toString() === "RIFF" && bytes.subarray(8, 12).toString() === "WEBP") return "webp";
  throw new UserError("Photos must be JPG, PNG or WebP.");
}

// Photos are existing paths, or "new:0" for the first uploaded file
function readPhotos(photos, uploads, folder) {
  const files = [];
  const paths = (Array.isArray(photos) ? photos : []).slice(0, 20).map((photo) => {
    if (/^assets\/[\w./-]+$/.test(photo) && !photo.includes("..")) return photo;
    const index = /^new:(\d)$/.exec(photo)?.[1];
    const data = index && uploads?.[index];
    if (typeof data !== "string") throw new UserError("A photo could not be read. Add it again.");
    const bytes = Buffer.from(data, "base64");
    const path = `assets/uploads/${folder}/${Date.now()}-${randomBytes(3).toString("hex")}.${imageExtension(bytes)}`;
    files.push({ path, data: bytes.toString("base64") });
    return path;
  });
  return { paths: required(paths, "At least one photo"), files };
}

function readTour(item) {
  return {
    title: required(text(item.title, 120), "Name"),
    category: oneOf(item.category, Object.keys(TOUR_ICONS), "category"),
    duration: required(text(item.duration, 60), "Duration"),
    highlights: text(item.highlights, 300),
    highlightList: list(item.highlightList),
    highlightNote: text(item.highlightNote, 400),
    route: required(list(item.route), "Route"),
    itinerary: required(list(item.itinerary), "Itinerary"),
    hidden: Boolean(item.hidden)
  };
}

function readVehicle(item) {
  return {
    name: required(text(item.name, 120), "Name"),
    category: oneOf(item.category, VEHICLE_CATEGORIES, "category"),
    catLabel: required(text(item.catLabel, 40), "Label"),
    seatsLabel: required(text(item.seatsLabel, 80), "Seating"),
    variants: required(list(item.variants), "Seating options"),
    colors: list(item.colors),
    ac: required(text(item.ac, 60), "AC"),
    luggage: required(text(item.luggage, 60), "Luggage"),
    tagline: text(item.tagline, 300),
    features: list(item.features),
    idealFor: list(item.idealFor),
    hidden: Boolean(item.hidden)
  };
}

// Leave out empty optional fields, as the website expects
function tidy(item) {
  for (const key of ["colors", "highlightList", "highlightNote"]) if (!item[key]?.length) delete item[key];
  if (!item.hidden) delete item.hidden;
  return item;
}

function findIndex(rows, id) {
  const index = rows.findIndex((row) => row.id === id);
  if (index < 0) throw new UserError("This item no longer exists. Reload the page.", 409);
  return index;
}

async function save({ type, item, uploads }) {
  const isTour = type === "tour";
  const fields = isTour ? readTour(item) : readVehicle(item);
  const name = fields.title || fields.name;
  const id = item.id || `${slug(name)}-${randomBytes(3).toString("hex")}`;
  const { paths, files } = readPhotos(item.photos, uploads, isTour ? "tours" : "vehicles");
  const photos = isTour ? { cover: paths[0], photos: paths } : { img: paths[0], gallery: paths };
  return commitChange(files, (catalogue) => {
    const rows = isTour ? catalogue.tours : catalogue.vehicles;
    if (item.id) {
      const index = findIndex(rows, item.id);
      rows[index] = tidy({ ...rows[index], ...fields, ...photos });
    } else {
      rows.push(tidy({ id, ...(isTour && { icon: TOUR_ICONS[fields.category] }), ...fields, ...photos }));
    }
    return `Admin: ${item.id ? "update" : "add"} ${type} "${name}"`;
  });
}

const changeRow = ({ type, id }, verb, change) => commitChange([], (catalogue) => {
  const rows = type === "tour" ? catalogue.tours : catalogue.vehicles;
  const index = findIndex(rows, id);
  const name = rows[index].title || rows[index].name;
  change(rows, index);
  return `Admin: ${verb} ${type} "${name}"`;
});

const actions = {
  save,
  visibility: (body) => changeRow(body, body.hidden ? "hide" : "show", (rows, i) => {
    rows[i] = tidy({ ...rows[i], hidden: Boolean(body.hidden) });
  }),
  delete: (body) => changeRow(body, "delete", (rows, i) => rows.splice(i, 1))
};

async function handle(request) {
  if (!process.env.GITHUB_TOKEN || (process.env.ADMIN_PASSWORD || "").length < 12) {
    throw new UserError("Setup is not finished: add GITHUB_TOKEN and ADMIN_PASSWORD (12 or more characters) in Vercel, then redeploy.", 503);
  }
  if (request.method === "GET") {
    if (!isSignedIn(request)) throw new UserError("Please sign in.", 401);
    return reply({ catalogue: await readCatalogue(BRANCH) });
  }
  if (request.method !== "POST") throw new UserError("Not allowed.", 405);

  // Only our own pages may send changes
  const origin = request.headers.get("origin");
  if (!origin || new URL(origin).host !== request.headers.get("host")
    || !request.headers.get("content-type")?.startsWith("application/json")) throw new UserError("Not allowed.", 403);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") throw new UserError("The request could not be read.");
  if (body.action === "login") {
    await login(body.password);
    return reply({ ok: true }, 200, { "Set-Cookie": sessionCookie(SESSION_HOURS) });
  }
  if (body.action === "logout") return reply({ ok: true }, 200, { "Set-Cookie": sessionCookie(0) });
  if (!isSignedIn(request)) throw new UserError("Your session has ended. Please sign in again.", 401);
  if (!Object.hasOwn(actions, body.action) || !["tour", "vehicle"].includes(body.type)
    || (body.action === "save" && (!body.item || typeof body.item !== "object"))) throw new UserError("The request could not be read.");
  return reply(await actions[body.action](body));
}

export default {
  async fetch(request) {
    try {
      return await handle(request);
    } catch (error) {
      if (!(error instanceof UserError)) console.error(error);
      return reply({ error: error instanceof UserError ? error.message : "Something went wrong. Nothing was saved, please try again." }, error.status || 500);
    }
  }
};
