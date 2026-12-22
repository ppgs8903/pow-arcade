# POW! FRUIT on GameMonetize

HTML5 分发到合作网站，广告收入分成 45%，PayPal / USDT(ERC20) 提现，
最低提现 $30。

## 已集成（代码侧）
- 官方方式：先定义 `window.SDK_OPTIONS = { gameId, onEvent }` 再加载
  `https://api.gamemonetize.com/sdk.js`（适配器
  `packages/platform/src/gamemonetize.ts` 负责顺序，gameId 从
  `.env.gamemonetize` 的 `VITE_GAMEMONETIZE_GAME_ID` 读）
- `SDK_GAME_PAUSE` → 暂停+静音（强制要求）；`SDK_GAME_START` → 恢复
- `sdk.showBanner()` 结算页自然断点插屏（跳过首局、≥75 秒间隔）
- 无激励广告格式：`capabilities.rewarded=false`，结算页不显示护盾按钮
- 存档 localStorage；相对路径、英文默认

## 打包
```bash
# 1. 先把后台拿到的 gameId 填进 games/pow-fruit/.env.gamemonetize
npm run build:game:pow-fruit:gamemonetize
# 产物 games/pow-fruit/dist-gamemonetize/，zip 时 index.html 必须在根目录
```

## 你要做的（账号侧）
1. gamemonetize.com 注册开发者，Game Management → Add Game 创建游戏
2. 在游戏编辑页拿到 **32 位 gameId**（不是数字 id），填进
   `.env.gamemonetize` 的 `VITE_GAMEMONETIZE_GAME_ID` 后重新打包
   （gameId 是公开标识不是密钥，可以进仓库）
3. 上传 zip（Game Management → My games → 选游戏 → Drop file）
4. 在后台 Verify Game 里实际玩一遍触发广告，SDK 校验通过后 Request Activation
5. 缩略图可用 `../crazygames/assets/` 封面 + `../../docs/assets/` 截图
