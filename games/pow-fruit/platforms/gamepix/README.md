# POW! FRUIT on GamePix

适合独立开发者：HTML5 分发到数百个合作站，开发者拿净收入 50%，可非独家。

## 已集成（代码侧）
- SDK v3：手动生命周期配置 `window.GamePixConfig = { lifecycle: 'manual' }`
  + `https://integration.gamepix.com/sdk/v3/gamepix.sdk.js`，只在 gamepix
  构建注入且在游戏代码之前；适配器 `packages/platform/src/gamepix.ts`
- 必备 `pause`/`resume` 处理器（`GamePix.events.on`，暂停同时静音；
  SDK 在广告前后自动调用）
- 生命周期：`lifecycle.loading(50→100)` → `await lifecycle.loaded()` →
  首局 `lifecycle.gameStart()`
- 广告：`ads.interstitial()` 结算页自然断点（跳过首局、≥75 秒间隔）；
  `ads.reward()` 激励护盾，只在 `{success:true}` 发奖
- 语言 `GamePix.lang()`；存档 localStorage（SDK 自动同步到 Player）
- 分数上报 `updateScore` + `happyMoment('level_complete')`
- 相对路径、英文默认、无外链

## 打包
```bash
npm run build:game:pow-fruit:gamepix
# 产物 games/pow-fruit/dist-gamepix/，提交时 zip 内容（index.html 在根）
```

## 你要做的（账号侧）
1. GamePix 开发者后台注册、创建游戏（Info/Assets/Editorial/Build 页签）
2. 上传 dist-gamepix 的 zip；封面可用 `../crazygames/assets/` 三张
   （真实渲染），截图用 `../../docs/assets/screenshot-*.png`
3. 用 GamePix Test Tool 跑一遍 SDK 检查（生命周期/暂停/广告）再送审
