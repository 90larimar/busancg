import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");
const source = path.join(publicDir, "favicon-source.png");

const SITE_TITLE = "철거의 모든것 | 부산·경남 철거 전문";
const SITE_DESCRIPTION = "부산·경남 철거, 원상복구, 상가철거, 폐기물처리 전문.";

const sizes = {
  favicon16: 16,
  favicon32: 32,
  apple: 180,
};

function withVersion(assetPath, version) {
  return `${assetPath}?v=${version}`;
}

async function main() {
  const config = JSON.parse(
    await readFile(path.join(root, "favicon.config.json"), "utf8")
  );
  const version = config.version;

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
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    lang: "ko",
    icons: [
      {
        src: withVersion("/favicon-32x32.png", version),
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: withVersion("/apple-touch-icon.png", version),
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

  console.log(`Generated favicon assets from ${path.basename(source)}`);
  console.log(`Cache bust version: ${version}`);
  console.log(`Title: ${SITE_TITLE}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
