# @pow-arcade/web — POW! ARCADE 集合网站

集合站本体：TanStack Start + React + TypeScript，预渲染静态站，
部署到 GitHub Pages（根目录 `.github/workflows/deploy.yml` 自动构建本包 +
`games/pow-fruit` 独立游戏页，一起发到 `/<repo>/` 与 `/<repo>/games/pow-fruit/`）。

- 页面：`/`（Hero 轮播 + Play Stage iframe 舞台 + 可筛选游戏墙 + 玩法 Tab/FAQ）、
  `/games`、`/how-to-play`、`/faq`，全部预渲染，可抓取。
- 视觉系统（参考 `stitch_pow_arcade_redesign`）：Tailwind v4 + `src/site.css` 里的
  @theme tokens（Boogaloo / Capriola / Courier Prime 字体、ink/punch-pink/fever-gold 等配色、
  comic-shadow、halftone 背景）；图标是 `src/components/Icons.tsx` 内联 SVG，不用图标字体。
- Play Stage 用 iframe 加载独立游戏页 `games/pow-fruit/`；dev 时 `vite.config.ts`
  的 `serveGameDist` 中间件会从 `games/pow-fruit/dist` 提供该路径，
  所以本地预览舞台前先 `npm run build:game:pow-fruit:web`。
- SEO/GEO：集合长尾词（free online mini games collection、browser arcade
  games no download）、每页 meta/canonical/OG/Twitter、JSON-LD
  （WebSite + CollectionPage/ItemList + VideoGame + FAQPage）、
  manifest、OG 图；`sitemap.xml`、`robots.txt`、`llms.txt` 由
  `scripts/write-seo-files.mjs` 在构建末尾按 `VITE_SITE_URL` 生成（不再放 public/）。
- 游戏不 fork 源码：舞台通过 iframe 引用游戏包产物（不再在站点里直接
  import 游戏组件）；`.env` 里 `VITE_PLATFORM=web` 保证产物不含
  Reddit/YouTube 代码。
- 站点 URL 由 `VITE_SITE_URL` 配置（CI 按仓库名推导）；
  自定义域名时只改 `VITE_SITE_URL`（CI 里按仓库名推导）。
- 独立游戏页：游戏包 `npm run build` 产物由 CI 拷到 `dist/client/games/pow-fruit/`，
  站点首页和游戏墙有链接；预渲染 filter 跳过该路径（不是站点路由）。

命令：`npm run dev` / `npm run build`（产物 `dist/client/`）。
加游戏到游戏墙：改 `src/site.ts` 的 `collectionGames`。

← 返回[根 README](../../README.md) · 约定见 [AGENTS.md](../../AGENTS.md)
