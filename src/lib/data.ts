import { promises as fs } from "fs";
import path from "path";
import {
  defaultFAQ,
  defaultGallery,
  defaultPortfolio,
  defaultReviews,
  defaultSettings,
  type FAQItem,
  type GalleryItem,
  type PortfolioItem,
  type ReviewItem,
  type SiteSettings,
} from "../../data/defaults";

const DATA_DIR = path.join(process.cwd(), "data");

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(filename: string, fallback: T): Promise<T> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data) as T;
  } catch {
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2));
    return fallback;
  }
}

async function writeJson<T>(filename: string, data: T): Promise<void> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

export async function getPortfolio(): Promise<PortfolioItem[]> {
  return readJson("portfolio.json", defaultPortfolio);
}

export async function savePortfolio(data: PortfolioItem[]): Promise<void> {
  await writeJson("portfolio.json", data);
}

export async function getReviews(): Promise<ReviewItem[]> {
  return readJson("reviews.json", defaultReviews);
}

export async function saveReviews(data: ReviewItem[]): Promise<void> {
  await writeJson("reviews.json", data);
}

export async function getFAQ(): Promise<FAQItem[]> {
  const faq = await readJson("faq.json", defaultFAQ);
  return faq.sort((a, b) => a.order - b.order);
}

export async function saveFAQ(data: FAQItem[]): Promise<void> {
  await writeJson("faq.json", data);
}

export async function getGallery(): Promise<GalleryItem[]> {
  return readJson("gallery.json", defaultGallery);
}

export async function saveGallery(data: GalleryItem[]): Promise<void> {
  await writeJson("gallery.json", data);
}

export async function getSettings(): Promise<SiteSettings> {
  return readJson("settings.json", defaultSettings);
}

export async function saveSettings(data: SiteSettings): Promise<void> {
  await writeJson("settings.json", data);
}
