# POW! ARCADE 砰砰街机

**A free online mini-game collection — bite-size browser arcade games, no download.**
小游戏集合：每个游戏都能单独打包，部署到 Web、Reddit、YouTube、CrazyGames、Poki、Playgama、GamePix、GameMonetize 等平台；
集合网站负责宣传和 SEO/GEO，游戏在网页里直接可玩。

首发游戏：**POW! FRUIT**（砰砰果拳）— 点圈、连点、长按、滑动、拖拽、躲炸弹的
多巴胺打击小游戏，6 关 + 无限模式。

![POW! FRUIT gameplay](games/pow-fruit/docs/assets/screenshot-gameplay.png)

▶️ 宣传视频（18 秒真实玩法）：[games/pow-fruit/docs/assets/promo.mp4](games/pow-fruit/docs/assets/promo.mp4)

**在线玩：** [官网 /games/pow-fruit/](https://ppgs8903.github.io/pow-arcade/games/pow-fruit/) ·
[Playgama](https://playgama.ai/play/2fticbv7m36ly5) ·
[Reddit 社区 r/pow_fruit_dev](https://www.reddit.com/r/pow_fruit_dev/)

## 目录结构

```
pow-arcade/
├── apps/
│   └── web/                  # 集合网站（TanStack Start，预渲染，GitHub Pages）
├── games/
│   └── pow-fruit/            # 游戏 1：POW! FRUIT（可独立打包部署）
├── packages/
│   └── platform/             # 共享平台适配层（web / reddit / youtube）
├── docs/                     # 集合文档（加新游戏指南等）
├── skills/                   # 项目 skill（给 AI agent 的常用工作流）
├── .github/workflows/        # GitHub Pages 自动部署（只构建 apps/web）
├── AGENTS.md                 # AI agent 工程手册（改代码前先读）
└── package.json              # npm workspaces 根 + 统一命令
```

## 子包索引

| 包 | 说明 | 文档 |
|---|---|---|
| [apps/web](apps/web/README.md) | POW! ARCADE 集合站：落地页、游戏墙、`/games`、`/how-to-play`、`/faq`，SEO/GEO/长尾词，游戏页内可玩 | [README](apps/web/README.md) |
| [games/pow-fruit](games/pow-fruit/README.md) | POW! FRUIT 游戏本体：引擎/渲染/音频/难度算法/i18n/素材，独立打包 web/reddit/youtube/crazygames/poki/playgama/gamepix/gamemonetize/单文件 | [README](games/pow-fruit/README.md) · [Playgama](games/pow-fruit/platforms/playgama/README.md) · [Reddit](games/pow-fruit/platforms/reddit/README.md) · [YouTube](games/pow-fruit/platforms/youtube/README.md) |
| [packages/platform](packages/platform/README.md) | `PlatformAdapter` 接口 + 8 个平台适配器（web/reddit/youtube/crazygames/poki/playgama/gamepix/gamemonetize），所有游戏共用 | [README](packages/platform/README.md) |

## 命令速查

先在根目录 `npm install`（workspaces 一次装齐）。

| 命令 | 作用 | 产物 |
|---|---|---|
| `npm run dev:web` | 本地跑集合网站 | localhost |
| `npm run build:web` | 构建集合网站（预渲染） | `apps/web/dist/client/` |
| `npm run dev:game:pow-fruit` | 本地跑单个游戏 | localhost |
| `npm run build:game:pow-fruit:web` | 游戏 Web 版（静态站） | `games/pow-fruit/dist/` |
| `npm run build:game:pow-fruit:reddit` | 游戏 Reddit/Devvit 版 | `games/pow-fruit/dist-reddit/` |
| `npm run build:game:pow-fruit:youtube` | 游戏 YouTube Playables 版 | `games/pow-fruit/dist-youtube/` |
| `npm run build:game:pow-fruit:single` | 游戏单文件 HTML（双击/手机可开） | `games/pow-fruit/dist-single/pow-fruit.html` |
| `npm run build:game:pow-fruit:crazygames` | 游戏 CrazyGames 版 | `games/pow-fruit/dist-crazygames/` |
| 游戏 Poki 版 | `npm run build:game:pow-fruit:poki` | `games/pow-fruit/dist-poki/` |
| 游戏 Playgama 版 | `npm run build:game:pow-fruit:playgama` | `games/pow-fruit/dist-playgama/` |
| 游戏 GamePix 版 | `npm run build:game:pow-fruit:gamepix` | `games/pow-fruit/dist-gamepix/` |
| 游戏 GameMonetize 版 | `npm run build:game:pow-fruit:gamemonetize` | `games/pow-fruit/dist-gamemonetize/` |
| `npm run package:game:pow-fruit:reddit` | Reddit 上架包（图标/文案/清单/构建） | `games/pow-fruit-reddit-package.zip` |
| `npm run package:game:pow-fruit:playgama` | Playgama 上架包（game.zip + 封面 + 截图 + 文案） | `games/pow-fruit-playgama-package.zip` |
| `npm run media:covers` | 重生成门户封面（CrazyGames 800×1200 / Playgama 1080×1920 等） | `games/pow-fruit/platforms/*/assets/` |
| `npm run media:audio`（在 games/pow-fruit 内） | 离线渲染 BGM/音效为 mp3（门户审核要求真实音频文件） | `games/pow-fruit/src/assets/audio/` |
| `npm run media:promo` | 重录宣传视频+截图（真实玩法渲染） | `games/pow-fruit/docs/assets/` |
| `npm run media:og` | 重生成 OG 分享图（圆脸角色） | `apps/web/public/og-image.png` |
| `npm run typecheck` | 全仓类型检查 | — |

也可以进任意子包目录单独跑它自己的脚本（每个游戏自包含）。

## 部署矩阵

| 目标 | 打包命令 | 部署方式 |
|---|---|---|
| 集合网站（GitHub Pages） | push 到 `main` 自动 | Settings → Pages → Source 选 **GitHub Actions**；工作流自动按仓库名设置 `BASE_PATH`/`VITE_SITE_URL` |
| 游戏 Web 版 | `build:game:<slug>:web` | `dist/` 丢任何静态托管（Pages/Netlify/自己的服务器） |
| 游戏单文件 | `build:game:<slug>:single` | 一个 HTML 文件，双击或发手机直接玩（微信里需走 http 链接） |
| Reddit（Devvit） | `build:game:<slug>:reddit` + 合并脚本 | 专用社区 r/pow_fruit_dev；见 [games/pow-fruit/platforms/reddit/README.md](games/pow-fruit/platforms/reddit/README.md) |
| YouTube Playables | `build:game:<slug>:youtube` | 见 [games/pow-fruit/platforms/youtube/README.md](games/pow-fruit/platforms/youtube/README.md) |

| CrazyGames | `build:game:<slug>:crazygames` | 见 [games/pow-fruit/platforms/crazygames/README.md](games/pow-fruit/platforms/crazygames/README.md) |
| Poki | `build:game:<slug>:poki` | 见 [games/pow-fruit/platforms/poki/README.md](games/pow-fruit/platforms/poki/README.md) |
| Playgama（已上线） | `build:game:<slug>:playgama` + `package:game:<slug>:playgama` | 通过 Playgama MCP 上传 zip/封面/截图/Trailer 后控制台 Publish for qualification；线上：https://playgama.ai/play/2fticbv7m36ly5 ；见 [games/pow-fruit/platforms/playgama/README.md](games/pow-fruit/platforms/playgama/README.md) |
| GamePix | `build:game:<slug>:gamepix` | 见 [games/pow-fruit/platforms/gamepix/README.md](games/pow-fruit/platforms/gamepix/README.md) |
| GameMonetize | `build:game:<slug>:gamemonetize` | 见 [games/pow-fruit/platforms/gamemonetize/README.md](games/pow-fruit/platforms/gamemonetize/README.md) |

平台隔离：每个平台的 `.env.<platform>` 和适配器代码只进自己的包，
Web 包里不带任何门户平台的 SDK 和 key（构建后可 grep 验证）。

## 加一个新游戏

1. 复制 `games/pow-fruit/` 为 `games/<slug>/`，改 `package.json` 的 `name` 为
   `@pow-arcade/<slug>`，换游戏代码（`src/game/`、`src/components/`），保留
   `game.html` + `vite.config.ts` 的多平台打包结构。
2. 平台接入用 `@pow-arcade/platform` 的 `createPlatform({ saveKey })`，
   `.env.<platform>` 按平台隔离 key（web/reddit/youtube/crazygames/poki/playgama/gamepix/gamemonetize）。
3. 在 `apps/web/src/site.ts` 的 `collectionGames` 注册游戏（名称、简介、
   长尾关键词、是否可玩），落地页游戏墙和 `/games` 自动展示；
   可玩的游戏在首页 lazy import 它的包（参考 POW! FRUIT）。
4. 更新 OG 图；`sitemap.xml`/`robots.txt`/`llms.txt` 由构建脚本生成（`apps/web/scripts/write-seo-files.mjs`）；
   宣传素材必须用真实玩法渲染（见 AGENTS.md）。
5. 根 `package.json` 加 `build:game:<slug>:*` 命令别名。

详细约定见 [docs/adding-a-game.md](docs/adding-a-game.md) 和 [AGENTS.md](AGENTS.md)。

## Skills（AI agent 常用工作流）

| Skill | 用途 |
|---|---|
| [add-new-game](skills/add-new-game/SKILL.md) | 新增小游戏：脚手架、注册游戏墙/SEO、平台接入 |
| [build-and-deploy](skills/build-and-deploy/SKILL.md) | 各目标打包部署 + .env 隔离验证 |
| [promo-media](skills/promo-media/SKILL.md) | 宣传视频/截图/OG 图（真实玩法渲染） |
| [seo-geo](skills/seo-geo/SKILL.md) | SEO/GEO/长尾词、JSON-LD、llms.txt |
| [game-tuning](skills/game-tuning/SKILL.md) | 难度算法、玩法规则、多巴胺红线 |
| [i18n](skills/i18n/SKILL.md) | 英文 key、默认英文、新增文案流程 |

## 文档索引

- [AGENTS.md](AGENTS.md) — AI agent 工程手册（红线、约定、验证清单）
- [apps/web/README.md](apps/web/README.md) — 集合网站
- [games/pow-fruit/README.md](games/pow-fruit/README.md) — POW! FRUIT 游戏与各平台部署
- [packages/platform/README.md](packages/platform/README.md) — 平台适配层
- [docs/adding-a-game.md](docs/adding-a-game.md) — 加新游戏指南
- [games/pow-fruit/platforms/reddit/LISTING.md](games/pow-fruit/platforms/reddit/LISTING.md) — Reddit 上架文案
- [games/pow-fruit/platforms/playgama/README.md](games/pow-fruit/platforms/playgama/README.md) — Playgama 集成、审核要求与上架流程

## License

All Rights Reserved（见 [LICENSE](LICENSE)）。游戏角色、美术、音乐均为原创，未经许可不得复制、修改或商用。
