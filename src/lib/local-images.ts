import fs from "fs";
import path from "path";
import type { CarImage } from "@/types/database";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function walkImageFiles(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const results: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkImageFiles(fullPath));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXTENSIONS.has(ext)) {
        results.push(fullPath);
      }
    }
  }

  return results;
}

/**
 * Recursively discovers all vehicle images inside `public/images/<folderName>`,
 * prioritizing explicit preferred cover filenames (e.g. "Front View") first.
 */
export function discoverCarImages(
  carId: string,
  carName: string,
  folderName: string,
  preferredCoverFile?: string
): CarImage[] {
  const publicDir = path.join(process.cwd(), "public");
  const targetDir = path.join(publicDir, "images", folderName);
  const discovered = walkImageFiles(targetDir);

  const sorted = discovered.sort((a, b) => {
    const baseA = path.basename(a);
    const baseB = path.basename(b);

    if (preferredCoverFile) {
      if (baseA === preferredCoverFile && baseB !== preferredCoverFile) return -1;
      if (baseB === preferredCoverFile && baseA !== preferredCoverFile) return 1;
    }

    return baseA.localeCompare(baseB);
  });

  return sorted.map((absPath, index) => {
    const rel = path
      .relative(publicDir, absPath)
      .split(path.sep)
      .join("/");

    return {
      id: `${carId}-img-${index}`,
      car_id: carId,
      image_url: `/${rel}`,
      storage_path: null,
      alt_text: `${carName} — Photo ${index + 1}`,
      is_cover: index === 0,
      sort_order: index,
      created_at: "2026-12-08T00:00:00.000Z",
    };
  });
}
