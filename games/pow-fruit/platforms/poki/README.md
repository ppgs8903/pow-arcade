# POW! FRUIT on Poki

全球知名网页游戏平台，桌面+移动流量大。**精选合作制**：不是自助上传，
要先申请/被选中，合作条款与授权方式单独谈。

## 已集成（代码侧）
- PokiSDK：`https://game-cdn.poki.com/scripts/v2/poki-sdk.js`，只在 poki
  构建注入，适配器 `packages/platform/src/poki.ts`
- `PokiSDK.init()` → 交互就绪时 `gameLoadingFinished()`
- `gameplayStart/gameplayStop` 包住每局（开始/暂停/结束/退出）
- `commercialBreak()` 在结算页自然断点（跳过首局、≥75 秒间隔；是否真出广告
  Poki 系统决定，可放心多报机会）
- `rewardedBreak()` 结算页激励护盾，只在 resolve `true` 时发奖
- 广告期间静音+暂停（break 回调触发时），结束恢复
- 存档 localStorage（Poki 无存档模块）；相对路径、英文默认、无外链

## 打包
```bash
npm run build:game:pow-fruit:poki   # 产物 games/pow-fruit/dist-poki/
```

## 你要做的（账号侧）
1. developers.poki.com 申请开发者合作，提交游戏介绍/试玩链接
   （可用集合站 GitHub Pages 链接或单文件 HTML 先行展示）
2. 谈妥条款后在 Poki for Developers 上传 dist-poki
3. 用 Poki Inspector 拖入构建文件夹验证事件顺序：
   gameLoadingFinished → gameplayStart → gameplayStop → commercialBreak → …
4. 桌面端横屏体验是 Poki 重点：竖屏游戏会居中显示，确认大屏下不糊、鼠标可玩
   （本游戏点击/拖拽均支持鼠标）
