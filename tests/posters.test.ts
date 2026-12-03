import { describe, it, expect } from "vitest";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { POSTER_EDITIONS, CONCURRENCY_TRIANGLES, buildPosterSVG } from "../src/lib/posters";

describe("Custom Sri Yantra Posters & SVG Geometry", () => {
  it("provides 5 distinct custom poster editions", () => {
    expect(POSTER_EDITIONS).toHaveLength(5);
    const slugs = new Set(POSTER_EDITIONS.map((p) => p.slug));
    expect(slugs.size).toBe(5);
  });

  it("uses all 9 Gérard Huet interlocking triangles in poster SVGs", () => {
    expect(CONCURRENCY_TRIANGLES).toHaveLength(9);
    for (const edition of POSTER_EDITIONS) {
      const svg = buildPosterSVG(edition);
      expect(svg).toContain(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${edition.width} ${edition.height}"`);
      const polygonCount = (svg.match(/<polygon /g) || []).length;
      expect(polygonCount).toBe(9);
    }
  });

  it("renders non-empty static PNG and SVG files in public/posters/", () => {
    const publicDir = path.resolve("public");
    for (const edition of POSTER_EDITIONS) {
      const pngAbs = path.join(publicDir, edition.pngPath.replace(/^\//, ""));
      const svgAbs = path.join(publicDir, edition.svgPath.replace(/^\//, ""));
      expect(existsSync(pngAbs)).toBe(true);
      expect(existsSync(svgAbs)).toBe(true);
      expect(statSync(pngAbs).size).toBeGreaterThan(10000);
      expect(statSync(svgAbs).size).toBeGreaterThan(1000);
    }
  });
});
