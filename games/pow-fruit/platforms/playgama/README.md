# POW! FRUIT on Playgama

线上（资格测试）：https://playgama.ai/play/2fticbv7m36ly5
控制台草稿：https://developer.playgama.com/applications/cmxye56b515f6my0hm7t9a586
（应用 id `cmxye56b515f6my0hm7t9a586`，通过官方 MCP `https://developer.playgama.com/api/mcp` 创建）

一个 Bridge SDK 分发到 20+ 平台（Playgama、Yandex、CrazyGames、Poki、
YouTube Playables、MSN、Telegram、Reddit 等）。开发者分成 70%–90%（阶梯），
提现 PayPal / Wise / 加密货币 / 银行转账。支持广告与内购（本游戏只接广告）。

## 代码侧集成
- Bridge v2 CDN（官方推荐）：`https://bridge.playgama.com/v2/stable/playgama-bridge.js`
  作为构建产物第一个脚本注入；适配器 `packages/platform/src/playgama.ts`
- `bridge.initialize()` 等待完成才调 API；读 `bridge.platform.language`
- 进度**只**走 `bridge.storage`（不用 localStorage，审核硬性要求）
- 交互就绪发 `sendMessage('game_ready')`
- 暂停/音频状态事件（pause/audio_state_changed）接引擎；启动时若插屏已打开先静音暂停
- 插屏在结算页自然断点（**分成强制要求**，跳过首局、≥75 秒间隔，Bridge 默认
  最小间隔 60 秒）；激励护盾只在 `rewarded` 状态发奖
- `playgama-bridge-config.json` 在构建根目录（源文件在本目录，vite 构建时复制）

### 为过审做的玩法层改动（所有平台共用同一份源码）
- **音频是真实 mp3 文件**（审核 3.3.2 拒绝代码合成 Web Audio）：`scripts/render-audio.mjs`
  （`npm run media:audio`）把原来的合成器离线渲染成 `src/assets/audio/*.mp3`
  （24 个：bgm_0..3 四个连击层循环 + 20 个音效）；`GameAudio` 用静态 import +
  AudioBuffer 播放；BGM playbackRate = 关卡 BPM / 138，连击层切换时按同一偏移换循环。
  `vite.config.ts` 的 `assetsInlineLimit` 用函数把音频排除在内联外；单文件构建
  `build-single.mjs` 给 esbuild 加 `loader: { ".mp3": "dataurl" }`。
- **playgama 构建不碰 localStorage / ?lang**（审核 3.2.1 / 3.4.2）：`src/i18n.ts`
  用 `IS_PLAYGRAMA` 门控，语言只从 Bridge 的 `platform.language` 来。
- **暂停键 Esc → P**（审核 1.5.2 禁止桌面用 Esc，浏览器保留给退出全屏）。
- 静音按钮、横竖屏适配、无外部链接/统计、标题一致等已满足。

## 打包与上架包
```bash
npm run build:game:pow-fruit:playgama
# → games/pow-fruit/dist-playgama/（index.html + playgama-bridge-config.json 在根）

npm run package:game:pow-fruit:playgama
# → games/pow-fruit-playgama-package/ 与 .zip
#   game.zip（index.html 在 zip 根，含 24 个 mp3，~500KB）
#   covers/cover-square-800x800.png / cover-portrait-1080x1920.png / cover-landscape-1920x1080.png
#   screenshots/screenshot-gameplay.png / screenshot-fever.png / screenshot-power.png（打击感强的帧）
#   icon-512.png、listing.json、LISTING.md、CHECKLIST.md、README.md
```
封面由 `npm run media:covers` 生成（同时写 crazygames 和 playgama 两套，Playgama
竖版必须 1080×1920，CrazyGames 的 800×1200 会被拒）。

## 上架流程（官方 MCP，已跑通）
1. `hermes mcp login playgama`（用户本机 OAuth，浏览器点 Allow）；工具名 `mcp__playgama__*`
2. `create_application` {title:"POW! FRUIT", engine:"js"} → 返回应用 id（DRAFT）
3. `update_application_form`：description ≥100 字符、howToPlayText ≥100 字符、
   story 150–900 字符且以具体问题结尾、category:"arcade"、isVertical:true、
   isHorizontal:false、supportedDevices:["IOS","ANDROID","DESKTOP"]、
   supportedLanguages:["EN","ZH"]、excludedPlatforms:["REDDIT","YOUTUBE"]、
   distributeEverywhere:true、link、agent/model/modelId（本游戏填
   agent:"other", model:"deepseek", modelId:"deepseek-v4.1-flash-1214"）
4. 构建上传：`start_archive_upload` → 用返回的 uploadUrl `curl -T game.zip -H "Content-Type: application/zip"` → `confirm_archive_upload` → 等 ~20s → `get_archive_status` 到 PASSED / bridgeSdk FOUND
5. 封面：`start_cover_upload` {cover:"square"|"portrait"|"landscape", format:"png"} → curl PUT → `confirm_cover_upload`
6. 截图：`start_media_upload` {kind:"screenshot", format:"png"} → curl PUT → `confirm_media_upload`
   （MCP 不能删截图，传错只能在控制台手动删）
7. Trailer：横版 MP4（`kind:"trailer"`，一个，重传会替换）；竖版宣传片放
   Gameplay Videos（`kind:"video"`）。横版由竖版 promo 加模糊背景合成：
   `ffmpeg -i promo.mp4 -filter_complex "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,gblur=sigma=30,eq=brightness=-0.05[bg];[0:v]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2" -c:v libx264 -preset medium -crf 23 -movflags +faststart -c:a aac -b:a 128k trailer-1920x1080.mp4`
8. 控制台点 **Publish for qualification**（只能人工点，MCP 不行）→ 资格测试上线，
   达标后自动进审核。不要再单独走 Playgama 分发到 Reddit/YouTube（已在表单排除，
   这两条线走直连 Devvit / Playables）。

## 当前状态
- 草稿已建、表单全填、archive PASSED（Bridge 2.5.3，加载 2.18s）
- 封面 3 张、截图 5 张（3 张原图 + 2 张打击感强的 FEVER/POWER 帧）、横版 Trailer、
  竖版 Gameplay Video 均已上传
- 资格测试地址：https://playgama.ai/play/2fticbv7m36ly5
- 官网已挂 Playgama 链接（`apps/web/src/site.ts` 的 `PLAYGAMA_URL`：platforms 页、
  footer、首页和 POW! FRUIT 页、JSON-LD sameAs）
