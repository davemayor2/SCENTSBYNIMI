import fs from "node:fs";
import path from "node:path";

/**
 * Walks `public/images/` on the server and returns the list of public URLs
 * (e.g. "/images/hero/hero-bg.jpg") currently present on disk.
 * Allows <SafeImage /> to render styled placeholders with zero 404 noise while
 * automatically picking up newly dropped local assets on refresh.
 */
export function getAvailableLocalImages(): string[] {
  const imagesDir = path.join(process.cwd(), "public", "images");
  if (!fs.existsSync(imagesDir)) {
    return [];
  }

  const found: string[] = [];

  function walk(dir: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (
        entry.isFile() &&
        /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(entry.name)
      ) {
        const relative = path
          .relative(path.join(process.cwd(), "public"), fullPath)
          .split(path.sep)
          .join("/");
        found.push(`/${relative}`);
      }
    }
  }

  walk(imagesDir);
  return found;
}
