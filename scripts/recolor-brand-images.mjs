import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const target = { r: 224, g: 1, b: 63 };
const roots = ["public/images", "Imagens"];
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

const targetHue = rgbToHsv(target.r, target.g, target.b).h;

function isBrandPink(r, g, b) {
  const { h, s, v } = rgbToHsv(r, g, b);
  const pinkHue = h >= 318 || h <= 18;
  const redDominant = r > g * 1.12 && r > b * 0.86;
  const enoughColor = s > 0.16 && v > 0.2;
  const likelySkin =
    r > 125 &&
    g > 65 &&
    b > 48 &&
    r > g &&
    g > b &&
    Math.abs(r - g) < 95 &&
    Math.abs(g - b) < 82 &&
    s < 0.5;

  return pinkHue && redDominant && enoughColor && !likelySkin;
}

function recolorPixel(r, g, b, a) {
  if (a === 0 || !isBrandPink(r, g, b)) {
    return [r, g, b, a, false];
  }

  const { s, v } = rgbToHsv(r, g, b);
  const next = hsvToRgb(targetHue, Math.min(1, Math.max(s * 1.55, 0.78)), Math.min(1, Math.max(v * 0.95, 0.2)));
  return [next.r, next.g, next.b, a, true];
}

await fs.mkdir("scripts", { recursive: true });

for (const root of roots) {
  for (const file of files) {
    const filePath = path.join(root, file);
    try {
      await fs.access(filePath);
    } catch {
      continue;
    }

    const image = sharp(filePath).ensureAlpha();
    const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
    let changed = 0;

    for (let index = 0; index < data.length; index += 4) {
      const [r, g, b, a, didChange] = recolorPixel(data[index], data[index + 1], data[index + 2], data[index + 3]);
      if (!didChange) continue;
      data[index] = r;
      data[index + 1] = g;
      data[index + 2] = b;
      data[index + 3] = a;
      changed += 1;
    }

    await sharp(data, { raw: info }).png().toFile(filePath);
    console.log(`${filePath}: ${changed} pixels recolored`);
  }
}
