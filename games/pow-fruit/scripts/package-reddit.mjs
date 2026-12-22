/** Reddit (Devvit) release packaging.
 *
 *  npm run package:reddit
 *
 *  Produces ../pow-fruit-reddit-package/ and ../pow-fruit-reddit-package.zip
 *  containing everything needed to publish on Reddit:
 *    icon.svg / icon-512.png   app icon (designed here, regenerated each run)
 *    listing.json / LISTING.md store listing copy (name, descriptions, tags)
 *    CHECKLIST.md              publish steps
 *    build/                    the Reddit game bundle (dist-reddit)
 *    merge-into-devvit.mjs     one-command merge into a Devvit React project
 *    server-routes.ts          Redis save + leaderboard server routes
 *    README.md                 integration guide
 */
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "..", "pow-fruit-reddit-package");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

/* ---------- app icon (SVG source of truth; PNG shipped alongside) ---------- */
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FF5CA8"/><stop offset="1" stop-color="#FF2E88"/>
    </linearGradient>
    <radialGradient id="apple" cx="0.35" cy="0.3" r="0.9">
      <stop offset="0" stop-color="#FF7A6B"/><stop offset="1" stop-color="#FF3B30"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <g stroke="#FF8AC2" stroke-width="26">
    <path d="M-80 512 L512 -80"/><path d="M-160 512 L432 -80"/><path d="M0 512 L592 -80"/>
  </g>
  <!-- burst behind the apple -->
  <path fill="#FFD23F" opacity="0.9" d="M256 40 L292 128 L384 84 L360 182 L462 176 L396 252 L478 306 L382 330 L420 428 L328 386 L296 486 L248 396 L164 462 L168 360 L66 386 L112 296 L16 252 L110 212 L66 116 L164 148 L168 44 L240 120 Z"/>
  <!-- apple -->
  <circle cx="238" cy="272" r="138" fill="url(#apple)" stroke="#191423" stroke-width="14"/>
  <ellipse cx="188" cy="222" rx="42" ry="30" fill="#FFB3A7" transform="rotate(-24 188 222)"/>
  <rect x="228" y="104" width="20" height="56" rx="8" fill="#784814" stroke="#191423" stroke-width="6"/>
  <ellipse cx="316" cy="112" rx="56" ry="30" fill="#57CC5E" stroke="#191423" stroke-width="8" transform="rotate(-18 316 112)"/>
  <!-- boxing glove punching in from bottom-right -->
  <g transform="rotate(-14 392 392)">
    <rect x="330" y="408" width="124" height="52" rx="16" fill="#2EC4E6" stroke="#191423" stroke-width="10"/>
    <ellipse cx="392" cy="356" rx="88" ry="78" fill="#FF69B4" stroke="#191423" stroke-width="13"/>
    <path d="M340 306 v64 M392 292 v76 M444 306 v64" stroke="#191423" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="356" cy="322" rx="26" ry="18" fill="#FFB3D9"/>
  </g>
  <!-- POW! -->
  <text x="42" y="478" font-family="Arial Rounded MT Bold, Arial Black, sans-serif"
        font-size="96" font-weight="900" fill="#FFD23F" stroke="#191423" stroke-width="10"
        paint-order="stroke" transform="rotate(-4 42 478)">POW!</text>
</svg>
`;
writeFileSync(join(out, "icon.svg"), iconSvg);
writeFileSync(join(root, "platforms/reddit/icon.svg"), iconSvg);
cpSync(join(root, "platforms/reddit/icon-512.png"), join(out, "icon-512.png"));

/* ---------- store listing ---------- */
const listing = {
  appName: "pow-fruit",
  displayName: "POW! FRUIT",
  category: "Games",
  icon: "icon-512.png",
  shortDescription:
    "Punch the fruit! Tap, mash, hold, swipe and drag in a 30-second dopamine arcade rush.",
  longDescription: [
    "POW! FRUIT is a fast, juicy arcade game that lives right in your Reddit feed.",
    "",
    "Fruit circles pop up everywhere — punch them before the ring closes!",
    "- TAP the circles, MASH the golden fruit, HOLD to charge, SWIPE along the arrow, DRAG fruit into the star",
    "- Don't tap the bombs!",
    "- Chain combos to fill the FEVER meter, trigger double score, and watch the crowd gather to cheer you on",
    "- Grab power-ups: slow-mo, screen clear, 2x points, and a shield",
    "- 6 levels, each with its own mechanic mix, plus an ENDLESS mode where your score constantly drains — hit zero and it's over",
    "",
    "Your progress, stars and best scores are saved to your account. How long can you survive?",
  ].join("\n"),
  tags: ["arcade", "reflex", "fruit", "combo", "endless", "casual"],
  languages: ["en", "zh"],
  defaultLanguage: "en",
};
writeFileSync(join(out, "listing.json"), JSON.stringify(listing, null, 2));
writeFileSync(join(out, "LISTING.md"), `# Reddit 应用上架资料（直接复制到开发者后台）

- App name: \`${listing.appName}\`
- Display name: ${listing.displayName}
- Icon: \`icon-512.png\`（矢量源 \`icon.svg\`）
- Category: ${listing.category}
- Tags: ${listing.tags.join(", ")}

## Short description
${listing.shortDescription}

## Long description
${listing.longDescription}
`);

writeFileSync(join(out, "CHECKLIST.md"), `# Reddit 发布检查清单

1. [ ] 本地建 Devvit 项目（React 模板，名 pow-fruit）
2. [ ] 在游戏项目根目录跑合并脚本：node platforms/reddit/merge-into-devvit.mjs <devvit项目路径>
3. [ ] npm install && npm run dev，playtest 帖子能打开游戏
4. [ ] 真机：滑动/拖拽手势、声音、刷新后存档还在
5. [ ] 删除模板演示 /api 路由（合并脚本会提醒）
6. [ ] 后台填图标 icon-512.png + LISTING.md 的描述
7. [ ] 项目根目录 README.md 已由合并脚本写入（审核要求）
8. [ ] 提交审核：npx devvit publish
`);

/* ---------- game bundle + integration files ---------- */
execSync("npm run build:reddit", { cwd: root, stdio: "inherit" });
cpSync(join(root, "dist-reddit"), join(out, "build"), { recursive: true });
for (const f of ["merge-into-devvit.mjs", "server-routes.ts", "README.md", "APP_README.md"]) {
  cpSync(join(root, "platforms/reddit", f), join(out, f));
}

/* ---------- zip ---------- */
const zipPath = join(root, "..", "pow-fruit-reddit-package.zip");
rmSync(zipPath, { force: true });
try {
  execSync(`zip -qr "${zipPath}" pow-fruit-reddit-package`, { cwd: join(root, "..") });
  console.log(`\nPackaged: ${zipPath}`);
} catch {
  console.log(`\nPackaged folder: ${out} (zip command unavailable, folder only)`);
}
console.log("Contents: icon.svg, icon-512.png, listing.json, LISTING.md, CHECKLIST.md, build/, merge-into-devvit.mjs, server-routes.ts, README.md, APP_README.md");
