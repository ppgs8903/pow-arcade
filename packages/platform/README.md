# @pow-arcade/platform — 平台适配层

所有游戏共用的 `PlatformAdapter` 接口与三个适配器：

- `web`：localStorage 存档，无广告/排行榜（集合站和 Web 版用）
- `reddit`：Devvit Web 模型，fetch `/api/*` 到模板 Hono 服务端（Redis 存档+排行榜），
  服务端 drop-in 见各游戏 `platforms/reddit/server-routes.ts`
- `youtube`：Playables SDK（云存档、sendScore、激励广告、语言检测）

用法：

```ts
import { createPlatform } from "@pow-arcade/platform";
const platform = await createPlatform({ saveKey: "myGameSaveV1" });
```

平台由构建时 `.env.<platform>` 的 `VITE_PLATFORM` 选择，适配器动态 import，
每个平台的包只含自己的代码和 key。游戏逻辑只依赖接口，不碰平台 SDK。
新平台 = 在这里加一个适配器 + `index.ts` 注册分支，游戏代码不动。

← 返回[根 README](../../README.md)
