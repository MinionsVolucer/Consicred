import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const files = [
  "hero-consicred.png",
  "atendimento-consicred.png",
  "simulacao-digital.png",
  "institucional-atendimento.png",
  "institucional-parceiros.png",
  "institucional-sobre.png",
  "legal-politica-privacidade.png",
  "legal-seguranca.png",
  "legal-termos-uso.png",
  "produto-consignado-inss.png",
  "produto-portabilidade.png",
  "produto-refinanciamento.png",
  "produto-servidor-publico.png",
];

const imageRoot = "public/images";
const backupRoot = "public/images-recolored-backup";

function rgbToHsv(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const v = max;

  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }

  return { h, s, v };
}

function hsvToRgb(h, s, v) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;

  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

function hueDistance(a, b) {
  const diff = Math.abs(a - b);
  return Math.min(diff, 360 - diff);
}

function wasForcedBrandRed(r, g, b, a) {
  if (a === 0) return false;
  const { h, s, v } = rgbToHsv(r, g, b);
  return hueDistance(h, 343) <= 11 && s >= 0.58 && v >= 0.18 && r > g * 1.45 && r > b * 1.05;
}

function restorePixel(r, g, b, a) {
  if (!wasForcedBrandRed(r, g, b, a)) return [r, g, b, a, false];

  const { s, v } = rgbToHsv(r, g, b);
  const restored = hsvToRgb(332, Math.max(0.22, Math.min(0.62, s / 1.55)), Math.min(1, v / 0.95));
  return [restored.r, restored.g, restored.b, a, true];
}

await fs.mkdir(backupRoot, { recursive: true });

for (const file of files) {
  const filePath = path.join(imageRoot, file);
  const backupPath = path.join(backupRoot, file);

  try {
    await fs.access(filePath);
  } catch {
    continue;
  }

  try {
    await fs.access(backupPath);
  } catch {
    await fs.copyFile(filePath, backupPath);
  }

  const image = sharp(filePath).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  let changed = 0;

  for (let index = 0; index < data.length; index += 4) {
    const [r, g, b, a, didChange] = restorePixel(data[index], data[index + 1], data[index + 2], data[index + 3]);
    if (!didChange) continue;
    data[index] = r;
    data[index + 1] = g;
    data[index + 2] = b;
    data[index + 3] = a;
    changed += 1;
  }

  await sharp(data, { raw: info }).png().toFile(filePath);
  console.log(`${filePath}: ${changed} pixels softened`);
}
