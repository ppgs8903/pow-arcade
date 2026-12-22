---
name: promo-media
description: 生成或更新宣传素材时使用——宣传视频、截图、海报、OG 分享图。触发词：宣传视频、截图、OG 图、promo、demo 视频、素材。
---

# 宣传素材（必须真实玩法）

## 铁律
素材必须来自**真实游戏引擎+渲染器**逐帧录制。禁止用 PIL/绘图脚本仿画角色或玩法
（方脸假视频、方脸 OG 图都被用户否过）。角色是圆脸：猫耳、粉头带、黄徽章。

## 命令（根目录）
- `npm run media:promo` — 机器人用玩家同款输入（pointerDown/Move/Up）实打一局，
  录制 `games/pow-fruit/docs/assets/promo.mp4`（约 18s 竖屏，含合成 BGM/SFX）、
  `demo-poster.png`、`screenshot-home/gameplay/endless.png`（真实帧），
  并同步玩法图到 `apps/web/public/screenshot-gameplay.png`。
  脚本：`games/pow-fruit/scripts/record-promo.ts`（@napi-rs/canvas 驱动
  `src/game/engine.ts` + `renderer.ts`，ffmpeg 编码）。
- `npm run media:og` — 用真实 `Renderer.boxer()` 重生成
  `apps/web/public/og-image.png`（1200×630，POW! ARCADE 品牌）。
  脚本：`games/pow-fruit/scripts/make-og.ts`。

## 流程
1. 改了美术/玩法/品牌后重跑对应命令；新游戏照 record-promo.ts 的做法写自己的录制脚本。
2. 亲眼核对：看 OG 图（圆脸、无文字溢出），抽视频 2s/8s/15s 帧确认真实玩法
   （分数/连击递进、FEVER、气氛组）。
3. 文件名变更要同步 README 引用；同名覆盖注意用户端缓存，必要时换新文件名。
4. 重跑 `npm run build:web` 确认 dist 里是新素材（比对文件大小/hash）。

## 红线
- 标题卡/结尾卡可以有，但主体必须是真实游玩画面（≥80%）。
- 不用第三方素材；音频用合成音。
