# 加一个新游戏到 POW! ARCADE

1. **建包**：复制 `games/pow-fruit/` → `games/<slug>/`，改 `package.json`
   name 为 `@pow-arcade/<slug>`，exports 指向自己的 `GameApp`。
   保留 `game.html`、`vite.config.ts`（web/reddit/youtube 三 mode）、
   `.env*`、`platforms/` kit 结构，换 `src/game/` 与 `src/components/`。
2. **平台接入**：`createPlatform({ saveKey: "<slug>SaveV1" })`，
   平台 key 只进对应 `.env.<platform>`。
3. **i18n**：英文 key、默认英文、中文抽屉切换（参考 pow-fruit 的 i18n.ts）。
4. **上集合站**：`apps/web/package.json` 加依赖，`src/site.ts` 的
   `collectionGames` 注册（名称/简介/长尾词/状态），可玩则在首页
   lazy import；更新 `scripts/write-seo-files.mjs` 的 sitemap 条目与 llms 文案。
5. **素材**：截图/宣传视频必须真实玩法渲染，参考 pow-fruit 的
   `scripts/record-promo.ts` 做法，放 `games/<slug>/docs/assets/`。
6. **命令别名**：根 `package.json` 加 `build:game:<slug>:*`。
7. **验证**：四种打包 + web 构建 + 隔离 grep（见 AGENTS.md 验证清单）。
