# Reddit (Devvit) 发布 — 选 React 模板

在 developers.reddit.com/new 创建应用时，模板选择器有 Web / Game Engines /
Other 三个页签。**选 Web 页签下的 React 模板**：

- 我们的游戏已经是 React + Vite + Canvas，React 模板正是
  React 19 + Vite + Hono 服务端 + TypeScript，开箱即用
- 不要选 Phaser / Three.js（Game Engines 页签）：我们有自己的引擎，
  引入它们只会增加包体积
- 不要选 Bare / Hello World：没有服务端框架，存档和排行榜要自己搭

## 步骤

1. developers.reddit.com/new → Web → **React**，应用名填 `pow-fruit`
   （3–20 字符，小写字母/数字/连字符）
2. 按模板提示 clone 项目、`npm install`、登录并注册应用
   （`npx devvit login`，必要时 `npx devvit init --force`）
3. 把游戏接进模板：
   - 模板的 `splash` 入口 = 信息流里的预览卡片，保留它，
     Play 按钮用 `requestExpandedMode` 打开 game 入口
   - 模板的 `game` 入口 = 本游戏：把本项目 `src/` 复制进模板
     `src/client/`（或用 `npm run build:reddit` 的产物替换 game.html）
   - 服务端：把 `server-routes.ts` 的路由注册进模板 `src/server/index.ts`
   - `devvit.json` 里加 `"permissions": { "redis": true }`
     （权限默认全关，不加存档/排行榜会静默失败）
4. `npm run dev` 本地 playtest（模板会建私有测试 subreddit），
   真机验证滑动/拖拽手势与 Reddit app 不冲突
5. 专用 subreddit 已建：**r/pow_fruit_dev**（审核要求）。社区描述、
   置顶帖、规则、flair 的可直接粘贴文案见同目录 `SUBREDDIT.md`
6. 发布：`npm run launch` / `npx devvit publish` 提交审核
   （`deploy`/upload 只是私有版本，不算送审）；审核通过后把 app
   安装到 r/pow_fruit_dev 并在那里发游戏帖

游戏端通过 `fetch /api/*` 与服务端通信（见 `src/platform/reddit.ts`），
存档与排行榜在 Redis 里。注意 Devvit 规则：应用内不要链接或推广
其他平台的版本。

语言：Reddit 构建默认英文界面（首页左上角可切中文），无需额外配置。

## 一键合并（推荐）

Devvit 项目建好后，不用手动复制文件，在本项目根目录跑：

```bash
node platforms/reddit/merge-into-devvit.mjs <devvit项目路径>
cd <devvit项目路径> && npm install && npm run dev
```

脚本自动完成：`devvit.json` 开 redis 权限、服务端路由注册、
游戏源码复制到 `src/client/pow-fruit/` 并接上 game 入口（splash 不动）、
补 i18next 依赖、写 `.env` 的 `VITE_PLATFORM=reddit`
（不写这个游戏会静默回退到 web 存档，云存档不生效）。
改动的文件都有 `.pow-backup` 备份，脚本可重复跑。

脚本还会把本游戏的 `APP_README.md`（每个游戏自己一份，放在
`games/<slug>/platforms/reddit/`）写成 Devvit 项目根目录的 `README.md`——
`npx devvit publish` 审核要求项目根目录必须有 app README。
