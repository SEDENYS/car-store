/**
 * Скачивает изображения из Figma в public/images.
 * Нужно: .env с FIGMA_ACCESS_TOKEN, предварительно node scripts/figma-fetch.mjs (figma-export.json).
 *
 * Запуск: node scripts/figma-download-images.mjs
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "public", "images");

try {
  const env = readFileSync(join(root, ".env"), "utf8");
  for (const line of env.split("\n")) {
    const m = line.match(/^\s*([^#=]+)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
  }
} catch (_) {}

const FIGMA_FILE_KEY = "zqYHgedcPed378IxtbTTLV";
const token = process.env.FIGMA_ACCESS_TOKEN;
if (!token) {
  console.error("FIGMA_ACCESS_TOKEN not found in .env");
  process.exit(1);
}

let data;
try {
  data = JSON.parse(readFileSync(join(root, "figma-export.json"), "utf8"));
} catch (e) {
  console.error("Сначала выполните: node scripts/figma-fetch.mjs");
  process.exit(1);
}

function findImageNodes(node, path = []) {
  const name = node.name || "";
  const id = node.id;
  const pathStr = path.join("/");
  const fills = node.fills || [];
  const hasImage = Array.isArray(fills) && fills.some((f) => f.type === "IMAGE");

  const list = [];
  if (hasImage && id) {
    const inHeroBlock = pathStr.includes("1 block") && (name === "Rectangle 1" || path[path.length - 1] === "1 block");
    list.push({ id, name: inHeroBlock ? "hero" : null });
  }
  for (const child of node.children || []) {
    list.push(...findImageNodes(child, [...path, name]));
  }
  return list;
}

const all = findImageNodes(data.document);
const hero = all.find((n) => n.name === "hero");
const rest = all.filter((n) => n.name !== "hero");

const items = [];
if (hero) items.push({ id: hero.id, slug: "hero" });
rest.forEach((n, i) => {
  items.push({ id: n.id, slug: `car-card-${i + 1}` });
});

if (items.length === 0) {
  console.log("Изображения с заливкой IMAGE не найдены в figma-export.json");
  process.exit(0);
}

const idsParam = items.map((i) => encodeURIComponent(i.id)).join(",");
const url = `https://api.figma.com/v1/images/${FIGMA_FILE_KEY}?ids=${idsParam}&format=png&scale=2`;
const res = await fetch(url, { headers: { "X-Figma-Token": token } });

if (!res.ok) {
  console.error("Figma API error:", res.status, await res.text());
  process.exit(1);
}

const json = await res.json();
if (json.err) {
  console.error("Figma API err:", json.err);
  process.exit(1);
}

const urlMap = json.images || {};
if (Object.keys(urlMap).length === 0) {
  console.log("API не вернул URL изображений.");
  process.exit(0);
}

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const slugById = Object.fromEntries(items.map((i) => [i.id, i.slug]));
let downloaded = 0;

for (const [nodeId, imageUrl] of Object.entries(urlMap)) {
  if (!imageUrl) continue;
  const slug = slugById[nodeId] || nodeId.replace(":", "-");
  const filename = `${slug}.png`;
  const filepath = join(outDir, filename);
  try {
    const imgRes = await fetch(imageUrl);
    if (!imgRes.ok) throw new Error(imgRes.status);
    writeFileSync(filepath, Buffer.from(await imgRes.arrayBuffer()));
    console.log("Сохранено:", filename);
    downloaded++;
  } catch (e) {
    console.error("Ошибка", filename, e.message);
  }
}

console.log(`Готово: ${downloaded} файлов в public/images`);
