---
name: add-new-game
description: 新增一款小游戏到 POW! ARCADE 集合时使用——建 games/<slug> 包、接入平台适配、注册到集合站游戏墙/路由/SEO 并验证。触发词：加新游戏、新游戏、add game、games/<slug>。
---

# 新增小游戏

## 步骤
1. 脚手架：复制 `games/pow-fruit/` → `games/<slug>/`，删 `dist*`/`node_modules`；
   改 `package.json` name=`@pow-arcade/<slug>`、exports 指向自己的 `src/GameApp.tsx`。
   保留结构：`game.html`、`vite.config.ts`（web/reddit/youtube 三 mode）、
   `.env`/`.env.reddit`/`.env.youtube`/`.env.example`、`platforms/`、`scripts/`、`docs/assets/`。
2. 游戏代码：换 `src/game/`（引擎/渲染/音频/难度）与 `src/components/`；
   难度必须算法推导（见 game-tuning skill），文案走 i18n（见 i18n skill）。
3. 平台接入：`import { createPlatform } from "@pow-arcade/platform"`，
   `createPlatform({ saveKey: "<slug>SaveV1" })`；package.json 加
   `"@pow-arcade/platform": "*"` 依赖。平台 key 只进对应 `.env.<platform>`。
4. 注册到集合站：
   - `apps/web/package.json` 加 `"@pow-arcade/<slug>": "*"`；
   - `apps/web/src/site.ts` 的 `collectionGames` 加条目（名称/简介/长尾词/状态 playable|coming-soon）；
   - 可玩则在 `apps/web/src/routes/index.tsx` lazy import 游戏包挂到主打区或新路由；
   - 更新 `apps/web/public/sitemap.xml`、`llms.txt`（见 seo-geo skill）。
5. 根 `package.json` 加别名：`build:game:<slug>:web|reddit|youtube|single`。
6. 素材：真实玩法截图/视频放 `games/<slug>/docs/assets/`（见 promo-media skill）。
7. 写 `games/<slug>/README.md`（打包表+部署+回链根 README），更新根 README 子包索引。

## 验证
- 根目录 `npm install` 后：`build:game:<slug>:web|reddit|youtube|single` 全成功；
- `npm run build:web` 预渲染成功，游戏墙出现新游戏；
- 隔离 grep：`grep -ri "reddit\|youtube\|ytgame\|devvit" apps/web/dist/client` 为 0；
- `npm run typecheck` 通过。

## 红线
- 网站不 fork 游戏源码，只 import workspace 包。
- Coming soon 占位必须明确标注，不许虚假宣称可玩。
- 不引入第三方角色/美术/音乐素材。
