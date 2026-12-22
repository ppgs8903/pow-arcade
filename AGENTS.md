# AGENTS.md — POW! ARCADE 工程手册

给 AI agent 的工作约定。改这个仓库前先读完。用户是关谷，中/英/日沟通，
回复用用户当条消息的语言。

## 项目定位

- **POW! ARCADE（砰砰街机）是一个小游戏集合**，不是单游戏项目。
  网站宣传集合，POW! FRUIT 是首发主打游戏，后续会加更多游戏。
- 每个游戏必须能**单独打包、单独部署**到 Web、Reddit（Devvit）、
  YouTube Playables、CrazyGames、Poki、Playgama、GamePix、GameMonetize 等平台；集合站只是其中一个分发渠道。

## 目录约定

```
apps/web/            集合站（TanStack Start 预渲染，GitHub Pages）
games/<slug>/        每个游戏一个自包含包（引擎/组件/i18n/素材/平台 kit）
packages/platform/   共享 PlatformAdapter + 8 个适配器（web/reddit/youtube/crazygames/poki/playgama/gamepix/gamemonetize）
docs/                集合级文档
```

- 网站**不许 fork 游戏源码**：通过 workspace 包名 import
  （如 `@pow-arcade/pow-fruit`），游戏代码只有一份，在 `games/<slug>/`。
- 新游戏 = 新建 `games/<slug>/` + 在 `apps/web/src/site.ts` 的
  `collectionGames` 注册 + 根命令别名。见 docs/adding-a-game.md。
- 游戏包内部结构保持一致：`src/game/`（引擎/渲染/音频/难度）、
  `src/components/`、`src/locales/`、`src/i18n.ts`、`game.html`、
  `vite.config.ts`（每平台一个 mode，门户 SDK 只在自己 mode 注入）、`platforms/`（各平台 kit）、
  `docs/assets/`（截图/宣传视频）、`scripts/`。

## 平台隔离规则（硬性）

- 平台选择靠 `.env.<platform>` 的 `VITE_PLATFORM`，适配器动态 import，
  每个包只含自己平台的代码和 key。平台专属 key 只写在对应 `.env.*`
  且只被对应适配器引用（如 `VITE_REDDIT_API_BASE`、`VITE_YT_REWARD_SHIELD_ID`、`VITE_GAMEMONETIZE_GAME_ID`）。
- `VITE_*` 变量会打进客户端，**永远不要放真密钥**。
- 游戏逻辑只依赖 `PlatformAdapter` 接口（`@pow-arcade/platform`），
  不直接调任何平台 SDK。存档 key 由游戏传入 `createPlatform({ saveKey })`。
- 集合站 `apps/web/.env` 必须有 `VITE_PLATFORM=web`，否则 web 产物会混入
  其他平台适配器代码。

## i18n

- i18next，**英文 key**（`t("home.start")`），默认英文，中文在设置抽屉切换。
- 新增文案同步补 `en.json` + `zh.json`；英文界面不许出现中文
  （设置抽屉里的语言名「中文」除外）。

## 美术与玩法红线（用户反复确认过，不要回退）

- 角色是**圆脸**：猫耳、粉头带+黄徽章+右侧飘带、奶油脸、斜眉、圆点眼、
  粉腮红、猫嘴；深紫节日夹克+黄 T+青短裤。不要改脸型。
- **多巴胺 ≠ 霓虹**：糖果色 + 动效，不要闪烁、光污染、背景变色循环、激光束。
- 特效**不许大面积遮挡打击区**；双手出拳，左圈左手右圈右手。
- **无装饰性侧边文字/背景字母**，只许玩法相关文字（标签、拟声、夸赞词、
  浮字、FEVER、道具状态、事件横幅）。
- 标题 POW! 热粉 / FRUIT 紫 / 黑底黄字徽章；**不要逐字多色拼贴**（已被否）。
- 玩法：多圈可点，tap/mash/hold/swipe/drag/炸弹别点/道具，前 3 秒就拉起互动；
  连点均匀出现、同时最多一个，普通 2–3 次、一局最多一个 7–11 次大连点；
  无限模式分数耗到 0 失败。
- **难度用算法不要写死**：`src/game/difficulty.ts` 的难度值 d∈[0,1]
  （时间 logistic 曲线 + 准确率橡皮筋）推导全部参数，长按时长逐个变化。

## 宣传素材

- 截图/视频/OG 图必须来自**真实游戏渲染**（引擎+渲染器逐帧录制，
  `npm run media:promo` / `media:og`），不许用绘图脚本仿画角色或玩法
  （方脸假视频已被用户否过两次）。

## Skills

常用工作流在 `skills/`，动手前先读对应 SKILL.md：
[add-new-game](skills/add-new-game/SKILL.md) ·
[build-and-deploy](skills/build-and-deploy/SKILL.md) ·
[promo-media](skills/promo-media/SKILL.md) ·
[seo-geo](skills/seo-geo/SKILL.md) ·
[game-tuning](skills/game-tuning/SKILL.md) ·
[i18n](skills/i18n/SKILL.md)

## 常用命令

根目录：`npm install` 后 `dev:web` / `build:web` /
`build:game:pow-fruit[:web|:reddit|:youtube|:crazygames|:poki|:playgama|:gamepix|:gamemonetize|:single]` /
`package:game:pow-fruit:reddit` / `media:promo` / `media:og` / `typecheck`。
完整表见根 README。

## 验证清单（交付前必跑）

1. `npm run build:web` 预渲染 `/`、`/games`、`/pow-fruit`、`/platforms`、`/faq`、`/how-to-play` 成功，
   产物含集合品牌、meta、JSON-LD。
2. 隔离 grep：`grep -ri "reddit\|youtube\|ytgame\|devvit\|crazygames\|poki\|playgama\|gamepix\|gamemonetize" apps/web/dist/client`
   必须 0 命中（官网指向 r/pow_fruit_dev 社区的普通外链除外，那不是 SDK 代码）；每个平台包只含自己平台的 SDK 字符串。
3. 游戏各平台打包（web/single/reddit/youtube/crazygames/poki/playgama/gamepix/gamemonetize）都成功。
4. `npm run typecheck` 通过。
5. 改了素材就亲眼看图/抽帧确认圆脸和真实玩法。

## 不要做的事

- 不经用户账号不推 GitHub、不发任何平台、不提交审核；
  平台账号操作（Devvit 创建、Playables 申请）只能用户本地做，
  你只准备包和脚本，并说明步骤。
- 不重复、不外传一次性凭证（如 Devvit 创建命令里的 token）。
- 不引入第三方角色/Logo/美术/音乐素材；参考项目只借鉴通用概念。
- 不把单文件/网站/平台包的产物混进源码提交（.gitignore 已覆盖 dist*）。
