import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const imageNames = [
  "nasia-logo.jpeg",
  "nasia-stations.jpeg",
  "nasia-tankers.jpeg",
  "nasia-vehicle.jpeg",
];

describe("local website images", () => {
  it("uses every original JPEG from public/images", () => {
    const source = [
      readFileSync("src/components/site.tsx", "utf8"),
      readFileSync("src/components/sections.tsx", "utf8"),
    ].join("\n");

    for (const name of imageNames) {
      expect(source).toContain(`/images/${name}`);
      const bytes = readFileSync(`public/images/${name}`);
      expect(bytes.subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]));
      expect(bytes.subarray(-2)).toEqual(Buffer.from([0xff, 0xd9]));
    }
  });

  it("has no Lovable asset-service dependency in website image sources", () => {
    const source = [
      readFileSync("src/components/site.tsx", "utf8"),
      readFileSync("src/components/sections.tsx", "utf8"),
    ].join("\n");

    expect(source).not.toMatch(/\.asset\.json|__l5e|_15e|assets-web/);
  });
});
