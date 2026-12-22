/** Playgama release packaging.
 *
 *  npm run package:playgama
 *
 *  Produces ../pow-fruit-playgama-package/ and ../pow-fruit-playgama-package.zip:
 *    game.zip          the Playgama build (index.html at the ZIP ROOT, ≤300MB)
 *    covers/           square 800x800, portrait 800x1200, landscape 1920x1080
 *    screenshots/      real in-game frames
 *    icon-512.png      app icon
 *    listing.json / LISTING.md   form copy for developer.playgama.com
 *    CHECKLIST.md      upload + QA steps
 *    README.md         integration guide (platforms/playgama/README.md)
 */
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "..", "pow-fruit-playgama-package");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

/* ---------- build ---------- */
execSync("npm run build:playgama", { cwd: root, stdio: "inherit" });
const dist = join(root, "dist-playgama");
if (!existsSync(join(dist, "index.html"))) {
  throw new Error("dist-playgama/index.html missing — check build:playgama");
}

/* ---------- game.zip: index.html must be at the ZIP root ---------- */
const gameZip = join(out, "game.zip");
execSync(`zip -qr "${gameZip}" .`, { cwd: dist });

/* ---------- media ---------- */
const coverSrc = join(root, "platforms/playgama/assets");
mkdirSync(join(out, "covers"), { recursive: true });
for (const f of ["cover-square-800x800.png", "cover-portrait-1080x1920.png", "cover-landscape-1920x1080.png"]) {
  cpSync(join(coverSrc, f), join(out, "covers", f));
}
mkdirSync(join(out, "screenshots"), { recursive: true });
for (const f of ["screenshot-gameplay.png", "screenshot-fever.png", "screenshot-power.png"]) {
  cpSync(join(root, "docs/assets", f), join(out, "screenshots", f));
}
cpSync(join(root, "platforms/reddit/icon-512.png"), join(out, "icon-512.png"));

/* ---------- listing copy ---------- */
const listing = {
  title: "POW! FRUIT",
  engine: "HTML5 (custom canvas engine)",
  description: [
    "POW! FRUIT is a fast, juicy arcade game you can play in seconds — no download, no sign-up.",
    "",
    "Fruit circles pop up with shrinking timer rings. Clear each circle with the move it asks for: TAP to punch, MASH golden fruit, HOLD to charge, SWIPE along the arrow, DRAG fruit into the star. Never tap the bombs!",
    "",
    "Chain hits to fill the FEVER meter for double score, grab power-ups (slow-mo, screen clear, 2x points, shield) and survive six 30-second levels plus an endless mode where your score constantly drains.",
  ].join("\n"),
  howToPlay: [
    "Tap the fruit circles before their timer rings close.",
    "Golden fruit: mash (rapid taps). Hold: press and hold to charge. Swipe: drag in the arrow direction. Drag: pull fruit into the star ring.",
    "Bombs are the trap — let them expire safely for points; tapping one breaks your combo.",
    "Chain hits to trigger FEVER (double score). From level 2 power-ups rotate in: slow-mo, screen clear, double points and a shield.",
    "Six ~30-second levels plus Endless survival: your score drains to zero, so keep hitting.",
  ].join("\n"),
  supportedDevices: ["Desktop", "Mobile"],
  orientation: ["Portrait"],
  features: ["Cloud saves"],
  languages: ["English", "Chinese (Simplified)"],
  distributionNote:
    "Do not select Reddit or YouTube as distribution partners — those are shipped directly (Devvit / Playables) to avoid duplicate channels.",
  links: {
    web: "https://ppgs8903.github.io/pow-arcade/games/pow-fruit/",
    site: "https://ppgs8903.github.io/pow-arcade/",
  },
};
writeFileSync(join(out, "listing.json"), JSON.stringify(listing, null, 2));

writeFileSync(
  join(out, "LISTING.md"),
  `# Playgama 上架资料（复制到 developer.playgama.com 表单）

- Title: ${listing.title}
- Game Engine: ${listing.engine}
- Game Archive: \`game.zip\`（index.html 在 zip 根）
- Supported Devices: ${listing.supportedDevices.join(", ")}
- Screen Orientation: ${listing.orientation.join(", ")}
- Game Features: ${listing.features.join(", ")}
- Game Languages: ${listing.languages.join(", ")}
- Link: ${listing.links.web}

## Description
${listing.description}

## How to play
${listing.howToPlay}

## Media
- Covers: covers/cover-square-800x800.png（方形）、covers/cover-portrait-1080x1920.png（竖版）、covers/cover-landscape-1920x1080.png（横版）
- Icon: icon-512.png
- Screenshots: screenshots/screenshot-gameplay.png、screenshot-fever.png、screenshot-power.png（打击感强的帧）
- Video: games/pow-fruit/docs/assets/promo.mp4（可选）

## Distribution
${listing.distributionNote}
`
);

writeFileSync(
  join(out, "CHECKLIST.md"),
  `# Playgama 发布检查清单

1. [ ] 用 developer 后台（或 Playgama MCP）新建游戏 POW! FRUIT
2. [ ] 上传 \`game.zip\`（index.html 在 zip 根），等解包 + 构建检查通过
3. [ ] 填 LISTING.md 的 Description / How to play / 设备 / 竖屏 / 语言
4. [ ] 上传 covers、icon、screenshots
5. [ ] Distribution 里排除 Reddit / YouTube（已直连）
6. [ ] 点 Test Game 跑 QA Tool，修掉报错
7. [ ] 点 Submit Game 送审（提交审核只能人工点）
`
);

cpSync(join(root, "platforms/playgama/README.md"), join(out, "README.md"));

/* ---------- outer zip (whole package for archiving / hand-off) ---------- */
const zipPath = join(root, "..", "pow-fruit-playgama-package.zip");
rmSync(zipPath, { force: true });
try {
  execSync(`zip -qr "${zipPath}" pow-fruit-playgama-package`, { cwd: join(root, "..") });
  console.log(`\nPackaged: ${zipPath}`);
} catch {
  console.log(`\nPackaged folder: ${out} (zip command unavailable, folder only)`);
}
console.log("Contents: game.zip, covers/, screenshots/, icon-512.png, listing.json, LISTING.md, CHECKLIST.md, README.md");
