import { access, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const graph = JSON.parse(
  await readFile(new URL("../src/data/graph.json", import.meta.url), "utf8"),
);
const output = new URL("../src/data/portraits.json", import.meta.url);
const publicDir = fileURLToPath(new URL("../public/portraits/", import.meta.url));
const names = [
  ...new Set(
    graph.nodes
      .filter((node) => node.status.graph === "visible")
      .flatMap((node) => node.people.map((person) => person.en)),
  ),
].sort();

const chunks = (items, size = 40) =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, (index + 1) * size),
  );

const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

async function query(endpoint, params, attempt = 0) {
  const url = new URL(endpoint);
  url.search = new URLSearchParams(params);
  let response;
  try {
    response = await fetch(url, {
      headers: { "user-agent": "ScienceHistoryAtlas/1.0 (educational project)" },
    });
  } catch (error) {
    if (attempt >= 5) throw error;
    await delay(2_000 * (attempt + 1));
    return query(endpoint, params, attempt + 1);
  }
  if (response.status === 429 && attempt < 5) {
    await delay(2_000 * (attempt + 1));
    return query(endpoint, params, attempt + 1);
  }
  if (!response.ok) throw new Error(`${response.status} ${url.hostname}`);
  return response.json();
}

function aliases(result) {
  return new Map(
    [...(result.query.normalized ?? []), ...(result.query.redirects ?? [])].map(
      ({ from, to }) => [from, to],
    ),
  );
}

function resolveAlias(name, map) {
  let resolved = name;
  for (let index = 0; index < 4 && map.has(resolved); index += 1) {
    resolved = map.get(resolved);
  }
  return resolved;
}

function fileKey(name) {
  return name.replace(/^File:/, "").replaceAll("_", " ").toLowerCase();
}

function slug(name) {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function text(value = "") {
  return value
    .replace(/<[^>]+>/g, " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#039;", "'")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
}

const wikiImages = new Map();
for (const batch of chunks(names)) {
  const result = await query("https://en.wikipedia.org/w/api.php", {
    action: "query",
    format: "json",
    formatversion: "2",
    piprop: "name",
    prop: "pageimages",
    redirects: "1",
    titles: batch.join("|"),
  });
  const aliasMap = aliases(result);
  const pages = new Map(result.query.pages.map((page) => [page.title, page]));
  for (const name of batch) {
    const page = pages.get(resolveAlias(name, aliasMap));
    if (page?.pageimage) wikiImages.set(name, page.pageimage);
  }
}

const commonsImages = new Map();
for (const batch of chunks([...new Set(wikiImages.values())])) {
  await delay(700);
  const result = await query("https://commons.wikimedia.org/w/api.php", {
    action: "query",
    format: "json",
    formatversion: "2",
    iiprop: "url|extmetadata",
    iiurlwidth: "500",
    prop: "imageinfo",
    titles: batch.map((name) => `File:${name}`).join("|"),
  });
  for (const page of result.query.pages) {
    const info = page.imageinfo?.[0];
    if (!info?.thumburl) continue;
    commonsImages.set(fileKey(page.title), {
      credit: text(info.extmetadata?.Artist?.value),
      license: text(info.extmetadata?.LicenseShortName?.value) || "Wikimedia Commons",
      source: info.descriptionurl,
      remote: info.thumburl,
    });
  }
}

const portraits = {};
for (const name of names) {
  const image = commonsImages.get(fileKey(wikiImages.get(name) ?? ""));
  if (!image) continue;
  const local = `${publicDir}/${slug(name)}.jpg`;
  try {
    await access(local);
    portraits[name] = { ...image, src: `/portraits/${slug(name)}.jpg` };
  } catch {
    portraits[name] = { ...image, src: image.remote };
  }
  delete portraits[name].remote;
}

await writeFile(output, `${JSON.stringify(portraits, null, 2)}\n`);
console.log(`${Object.keys(portraits).length}/${names.length} profiles matched`);
