# @pow-arcade/platform — 平台适配层

所有游戏共用的 `PlatformAdapter` 接口与八个适配器：

- `web`：localStorage 存档，无广告/排行榜（集合站和 Web 版用）
- `reddit`：Devvit Web 模型，fetch `/api/*` 到模板 Hono 服务端（Redis 存档+排行榜），
  服务端 drop-in 见各游戏 `platforms/reddit/server-routes.ts`
- `youtube`：Playables SDK（云存档、sendScore、激励广告、语言检测）
- `crazygames`：SDK v3（loading/gameplay 事件、Data 模块云存档、midgame/rewarded、门户静音同步）
- `poki`：PokiSDK（gameLoadingFinished、gameplay bracketing、commercial/rewarded break）
- `playgama`：Bridge v2（initialize、storage 存档、game_ready、暂停/音频事件、插屏+激励）
- `gamepix`：SDK v3 手动生命周期（loading/loaded/gameStart、pause/resume 处理器、ads 插屏/激励、lang）
- `gamemonetize`：SDK_OPTIONS+gameId（SDK_GAME_PAUSE 静音暂停、showBanner 插屏，无激励）

用法：

```ts
import { createPlatform } from "@pow-arcade/platform";
const platform = await createPlatform({ saveKey: "myGameSaveV1" });
```

平台由构建时 `.env.<platform>` 的 `VITE_PLATFORM` 选择，适配器动态 import，
每个平台的包只含自己的代码和 key。游戏逻辑只依赖接口，不碰平台 SDK。
游戏侧通用接线：关卡开始/恢复调 `gameplayStart?.()`，结束/暂停/退出调
`gameplayStop?.()`，结算页自然断点插屏（跳过首局、≥75 秒间隔），
激励按钮只在 `capabilities.rewarded` 时显示。
新平台 = 在这里加一个适配器 + `index.ts` 注册分支 + 游戏包 `.env.<platform>` +
vite mode（SDK script 只在该 mode 注入），游戏代码不动。

← 返回[根 README](../../README.md)
