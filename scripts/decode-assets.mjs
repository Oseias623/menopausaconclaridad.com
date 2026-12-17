// Gera os WebP otimizados em public/ a partir dos .b64 versionados.
// Motivo: o conector GitHub usado nas entregas só grava texto UTF-8;
// binário direto viraria base64 como texto. O prebuild roda antes do
// vite build (local e Vercel), então dist/ recebe as imagens reais.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = ["app-mockup", "recipe-bowl", "recipe-salad", "recipe-breakfast"];

mkdirSync(join(root, "public"), { recursive: true });
for (const name of files) {
  const b64 = readFileSync(join(root, "assets-b64", `${name}.webp.b64`), "utf8").trim();
  writeFileSync(join(root, "public", `${name}.webp`), Buffer.from(b64, "base64"));
  console.log(`decoded public/${name}.webp`);
}
