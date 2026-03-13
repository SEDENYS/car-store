import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

// Load .env manually (Node without --env-file)
try {
  const envPath = join(root, ".env");
  const env = readFileSync(envPath, "utf8");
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

const url = `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}`;
const res = await fetch(url, {
  headers: { "X-Figma-Token": token },
});

if (!res.ok) {
  console.error("Figma API error:", res.status, await res.text());
  process.exit(1);
}

const data = await res.json();
writeFileSync(join(root, "figma-export.json"), JSON.stringify(data, null, 2), "utf8");
console.log("Saved figma-export.json. Pages:", data.document?.children?.length ?? 0);
