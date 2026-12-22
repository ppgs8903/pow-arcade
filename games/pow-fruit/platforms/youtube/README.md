# YouTube Playables 发布

1. 构建：`npm run build:youtube`（产物在 `dist-youtube/`）
   - 构建会自动在 index.html 里、游戏代码之前注入 Playables SDK：
     `https://www.youtube.com/game_api/v1`
   - 相对路径 base，产物自包含（当前约 280KB，远低于 30MiB 上限）
2. 把 `dist-youtube/` 打包 zip，按 YouTube Playables 开发者流程提交审核。

已按 SDK 规范接入（`src/platform/youtube.ts`）：
- `firstFrameReady()`（首帧）→ `gameReady()`（可交互）顺序调用
- 进度只用 `ytgame.game.saveData/loadData` 云存档，且先 load 后 save
- `system.onPause/onResume` 暂停/恢复，`onAudioEnabledChange` 同步静音
- `engagement.sendScore` 上报分数，`events.logCoreEvent` 关卡事件
- 广告：`ads.requestInterstitialAd / requestRewardedAd`
  （结算页"看广告得护盾"已接 rewarded）
- 语言：默认英文，`system.getLanguage()` 为中文时自动切中文界面

参考：https://developers.google.com/youtube/gaming/playables/reference/sdk
