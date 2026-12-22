# POW! FRUIT on CrazyGames

优先推荐的欧美流量平台。广告分成（另有内购，本游戏未接）。

## 已集成（代码侧）
- SDK v3：`https://sdk.crazygames.com/crazygames-sdk-v3.js`，只在 crazygames
  构建的 `<head>` 注入（`vite.config.ts`），适配器
  `packages/platform/src/crazygames.ts`
- `SDK.init()` 后才用各模块；`loadingStart/loadingStop`
- `gameplayStart/gameplayStop` 包住每局（开始/暂停/结束/退出），Full Launch 必查
- 门户静音设置同步（`settings.muteAudio` + 变更监听）
- 存档走 Data 模块（localStorage 形状、登录用户云同步、上限 1MB），不用裸 localStorage
- 广告只走 `ad.requestAd('midgame'|'rewarded')`：结算页自然断点插屏（跳过首局、
  ≥75 秒间隔）、结算页激励护盾；`adStarted` 静音+暂停，结束/失败恢复
- 相对路径 `./assets`、英文默认、无外链/交叉推广、无自制全屏按钮
- 封面三张已生成（真实渲染、只有游戏名文字）：`assets/cover-1920x1080.png`、
  `cover-800x1200.png`、`cover-800x800.png`，重生成 `npm run media:covers`

## 打包
```bash
npm run build:game:pow-fruit:crazygames   # 根目录
# 产物 games/pow-fruit/dist-crazygames/（index.html 在根目录）
```
CrazyGames 不收 zip：上传时选 dist-crazygames 文件夹内容（扁平结构）。
体积远低于上限（初始下载 ≤50MB、移动首页 ≤20MB、总 ≤250MB/1500 文件）。

## 你要做的（账号侧，无法代办）
1. developer.crazygames.com 注册开发者账号，创建游戏
2. 上传 dist-crazygames 内容 + 三张封面；预览视频需 15–20 秒无声、横版 1080p
   和竖版 2:3 各一（可用 `docs/assets/promo.mp4` 剪，竖版现成，横版需裁切/加边）
3. 先过 QA 进 Basic Launch（限量流量 7–21 天、广告关闭），表现达标再申请
   Full Launch（全球发布、广告分成开启、二次 QA）
4. 本地测 SDK：localhost 打开构建产物，URL 加 `?crazygames_sandbox=1` 触发测试广告，
   确认 gameplay 事件和广告静音

## 注意
- SDK 只在 CrazyGames 域名和 localhost 生效，其他域名调用会抛错（适配器已兜底）
- 竖屏游戏桌面端两侧黑边/背景图是允许的；文字在 907×510 iframe 里要可读
- 新玩家须一键内进玩法（本游戏首页 START 即开局，符合）
