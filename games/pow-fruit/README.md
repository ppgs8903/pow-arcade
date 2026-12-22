# @pow-arcade/pow-fruit — POW! FRUIT 砰砰果拳

POW! ARCADE 首发游戏：多圈点点乐 + 连点/长按/滑动/拖拽/炸弹/道具，
6 关（128–148 BPM）+ 无限模式（分数耗到 0 失败），难度由算法推导
（`src/game/difficulty.ts`），默认英文、抽屉切中文，音频为离线渲染的 mp3 文件
（`npm run media:audio` 生成，门户审核要求真实音频），无外部素材。

![gameplay](docs/assets/screenshot-gameplay.png)
▶️ 宣传视频：[docs/assets/promo.mp4](docs/assets/promo.mp4)（真实玩法录制）

## 独立打包与部署

| 目标 | 命令 | 产物 / 说明 |
|---|---|---|
| Web 静态站 | `npm run build` | `dist/`，丢任何静态托管 |
| 单文件 HTML | `npm run build:single` | `dist-single/pow-fruit.html`，双击/手机可开（微信需 http 链接） |
| Reddit Devvit | `npm run build:reddit` | `dist-reddit/`，合并进 Devvit 项目见 [platforms/reddit/README.md](platforms/reddit/README.md) |
| Reddit 上架包 | `npm run package:reddit` | 图标+文案+清单+构建 zip |
| YouTube Playables | `npm run build:youtube` | `dist-youtube/`，见 [platforms/youtube/README.md](platforms/youtube/README.md) |
| CrazyGames | `npm run build:crazygames` | `dist-crazygames/`，见 [platforms/crazygames/README.md](platforms/crazygames/README.md) |
| Poki | `npm run build:poki` | `dist-poki/`，见 [platforms/poki/README.md](platforms/poki/README.md) |
| Playgama | `npm run build:playgama` | `dist-playgama/`，见 [platforms/playgama/README.md](platforms/playgama/README.md) |
| Playgama 上架包 | `npm run package:playgama` | `game.zip` + 封面 + 截图 + 文案 zip；线上 https://playgama.ai/play/2fticbv7m36ly5 |
| GamePix | `npm run build:gamepix` | `dist-gamepix/`，见 [platforms/gamepix/README.md](platforms/gamepix/README.md) |
| GameMonetize | `npm run build:gamemonetize` | `dist-gamemonetize/`，见 [platforms/gamemonetize/README.md](platforms/gamemonetize/README.md) |
| 本地开发 | `npm run dev` | localhost |

平台隔离：`.env.<platform>` 各管各的 key（web/reddit/youtube/crazygames/poki/playgama/gamepix/gamemonetize），
适配器来自 `@pow-arcade/platform`，每个包只含自己平台的代码。

## 素材

`npm run media:promo` 重录宣传视频+截图（真实引擎渲染），
`npm run media:covers` 重生成门户封面，`npm run media:audio` 重渲染 BGM/音效 mp3，
`npm run media:og` 重生成集合站 OG 图。素材在 `docs/assets/`。

← 返回[根 README](../../README.md) · 约定见 [AGENTS.md](../../AGENTS.md)
