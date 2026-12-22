# POW! FRUIT on Playgama

一个 Bridge SDK 分发到 20+ 平台（Playgama、Yandex、CrazyGames、Poki、
YouTube Playables、MSN、Telegram、Reddit 等）。开发者分成 70%–90%（阶梯），
提现 PayPal / Wise / 加密货币 / 银行转账。支持广告与内购（本游戏只接广告）。

## 已集成（代码侧）
- Bridge v2 CDN（官方推荐）：`https://bridge.playgama.com/v2/stable/playgama-bridge.js`
  作为构建产物第一个脚本注入；适配器 `packages/platform/src/playgama.ts`
- `bridge.initialize()` 等待完成才调 API；读 `bridge.platform.language`
- 进度**只**走 `bridge.storage`（不用 localStorage，审核硬性要求）
- 交互就绪发 `sendMessage('game_ready')`
- 暂停/音频状态事件（pause/audio_state_changed）接引擎；启动时若插屏已打开先静音暂停
- 插屏在结算页自然断点（**分成强制要求**，跳过首局、≥75 秒间隔，Bridge 默认
  最小间隔 60 秒）；激励护盾只在 `rewarded` 状态发奖
- `playgama-bridge-config.json` 在构建根目录（源文件在本目录，vite 构建时复制）

## 打包
```bash
npm run build:game:pow-fruit:playgama
# 产物 games/pow-fruit/dist-playgama/（index.html + playgama-bridge-config.json 在根）
# 提交时把 dist-playgama 内容打 zip（index.html 在 zip 根，≤300MB，文件名纯拉丁）
```

## 你要做的（账号侧）
1. playgama.com 开发者入口注册，创建游戏、选分发平台
2. 用官方 config editor 核对/补全 `playgama-bridge-config.json`
   （当前是最小骨架：playgama 平台 + 插屏最小间隔；加内购/排行榜时在此声明）
3. 上传 zip 走审核（qualification 要求 Bridge ≥2.2.0，CDN v2 stable 满足）
4. 注意：经 Playgama 分发到 Reddit/YouTube 的版本与直连 Devvit/Playables
   是两条分成线，不要重复提交同一渠道

## 审核要点（已按要求做）
- 无外部统计/登录链接、无 URL sitelock、移动端全屏手势可玩、
  桌面端画面贴边（竖屏居中）、无页面滚动、无关不掉的弹窗
