---
name: build-and-deploy
description: 打包或部署 POW! ARCADE 集合站/任意游戏到 Web、GitHub Pages、单文件 HTML、Reddit Devvit、YouTube Playables 时使用。触发词：打包、build、部署、deploy、上线、发 Reddit、YouTube、单文件。
---

# 打包与部署

先在根目录 `npm install`。命令速查（以 pow-fruit 为例，新游戏换 slug）：

| 目标 | 命令 | 产物 |
|---|---|---|
| 集合站 | `npm run build:web` | `apps/web/dist/client/`（预渲染 /、/games、/faq、/how-to-play） |
| 游戏 Web | `npm run build:game:pow-fruit:web` | `games/pow-fruit/dist/` |
| 游戏单文件 | `npm run build:game:pow-fruit:single` | `games/pow-fruit/dist-single/pow-fruit.html` |
| 游戏 Reddit | `npm run build:game:pow-fruit:reddit` | `games/pow-fruit/dist-reddit/` |
| Reddit 上架包 | `npm run package:game:pow-fruit:reddit` | 图标/文案/清单/构建 zip |
| 游戏 YouTube | `npm run build:game:pow-fruit:youtube` | `games/pow-fruit/dist-youtube/`（SDK 已注入） |

## 各目标部署
- **GitHub Pages**：push `main` 触发 `.github/workflows/deploy.yml`——构建 apps/web（集合站）
  + `build:game:pow-fruit:web`，再把游戏 dist 拷到站点的 `/games/pow-fruit/`，
  一起上传为一个 Pages 产物；自动按仓库名设 BASE_PATH/VITE_SITE_URL，
  robots/sitemap/llms 由 `apps/web/scripts/write-seo-files.mjs` 在构建末尾按 VITE_SITE_URL 生成。
  仓库 Settings → Pages → Source 选 GitHub Actions。
- **单文件 HTML**：双击/手机可开；微信里 .html 文件不执行 JS，必须走 http 链接托管。
  源码里的 `game.html` 是 Vite 入口模板，不能双击（file:// 拦模块脚本报 CORS）。
- **Reddit**：用户本地建 Devvit React 模板项目后，
  `node games/pow-fruit/platforms/reddit/merge-into-devvit.mjs <devvit项目路径>`，
  再在该项目 `npm install && npm run dev` playtest。细节见
  `games/pow-fruit/platforms/reddit/README.md`。
- **YouTube**：见 `games/pow-fruit/platforms/youtube/README.md`（需先申请 Playables）。

## .env 隔离与验证（每次交付必做）
- 平台 key 只在对应 `games/<slug>/.env.<platform>`，只被对应适配器引用；
  `VITE_*` 会进客户端，禁止放真密钥。`apps/web/.env` 必须有 `VITE_PLATFORM=web`。
- `grep -ri "reddit\|youtube\|ytgame\|devvit" apps/web/dist/client` → 0 命中；
  reddit 包不含 youtube/ytgame，youtube 包不含 reddit/devvit；
  youtube 包 index.html 含 `game_api` SDK 且在游戏代码之前。

## 红线
- 不经用户账号不推 GitHub、不发 Reddit/YouTube、不提交审核；账号操作只给步骤。
- 不重复/外传一次性凭证（如 Devvit 创建 token）。
