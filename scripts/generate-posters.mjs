import { mkdir, writeFile, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { POSTER_EDITIONS, buildPosterSVG } from "../src/lib/posters.ts";

const outDir = path.resolve("public/posters");
const tmpDir = path.resolve(".tmp-posters");

await mkdir(outDir, { recursive: true });
await mkdir(tmpDir, { recursive: true });

for (const edition of POSTER_EDITIONS) {
  const svg = buildPosterSVG(edition);
  const svgPath = path.join(outDir, `${edition.slug}.svg`);
  const pngPath = path.join(outDir, `${edition.slug}.png`);
  const htmlPath = path.join(tmpDir, `${edition.slug}.html`);

  await writeFile(svgPath, svg, "utf8");

  // Wrap SVG in exact-dimension HTML page with 0 margin for native 1:1 rasterization
  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: ${edition.width}px; height: ${edition.height}px; overflow: hidden; background: transparent; }
  svg { width: ${edition.width}px; height: ${edition.height}px; display: block; }
</style>
</head>
<body>${svg}</body>
</html>`;

  await writeFile(htmlPath, html, "utf8");

  console.log(`Rendering ${edition.slug}.png (${edition.width}x${edition.height})...`);
  execFileSync(
    "/usr/bin/google-chrome",
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${edition.width},${edition.height}`,
      `--screenshot=${pngPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: "pipe" }
  );

  // Optimize & ensure exact WxH via Python Pillow
  execFileSync(
    "python3",
    [
      "-c",
      `from PIL import Image; im = Image.open(${JSON.stringify(pngPath)}); im = im.crop((0, 0, ${edition.width}, ${edition.height})); im.save(${JSON.stringify(pngPath)}, "PNG", optimize=True)`,
    ],
    { stdio: "pipe" }
  );
}

await rm(tmpDir, { recursive: true, force: true });
console.log(`✅ Generated ${POSTER_EDITIONS.length} custom SVG + high-resolution PNG posters in public/posters/`);
