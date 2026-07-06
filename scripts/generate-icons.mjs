import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");
const source = path.join(publicDir, "assets", "images", "철모로고 (4).png");

const sizes = {
  favicon16: 16,
  favicon32: 32,
  apple: 180,
};

async function main() {
  await mkdir(publicDir, { recursive: true });

  const favicon16 = await sharp(source).resize(sizes.favicon16, sizes.favicon16).png().toBuffer();
  const favicon32 = await sharp(source).resize(sizes.favicon32, sizes.favicon32).png().toBuffer();
  const apple = await sharp(source).resize(sizes.apple, sizes.apple).png().toBuffer();

  await writeFile(path.join(publicDir, "favicon-16x16.png"), favicon16);
  await writeFile(path.join(publicDir, "favicon-32x32.png"), favicon32);
  await writeFile(path.join(publicDir, "apple-touch-icon.png"), apple);

  const ico = await pngToIco([favicon16, favicon32]);
  await writeFile(path.join(publicDir, "favicon.ico"), ico);

  const manifest = {
    name: "철거의 모든것",
    short_name: "철거의 모든것",
    description:
      "부산·경남 철거 전문기업 철거의 모든것. 상가철거, 사무실철거, 원상복구, 폐기물처리, 철거지원금까지 원스톱 서비스.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1a1a1a",
    lang: "ko",
    icons: [
      {
        src: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };

  await writeFile(
    path.join(publicDir, "site.webmanifest"),
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8"
  );

  console.log("Generated favicon.ico, apple-touch-icon.png, site.webmanifest");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
