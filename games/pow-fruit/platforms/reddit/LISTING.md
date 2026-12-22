# Reddit 应用上架资料（直接复制到开发者后台）

- App name: `pow-fruit`
- Display name: POW! FRUIT
- Icon: `icon-512.png`（本目录）
- Category: Games
- Dedicated subreddit: r/pow_fruit_dev（社区文案见 SUBREDDIT.md）

## Short description
Punch the fruit! Tap, mash, hold, swipe and drag in a 30-second dopamine arcade rush.

## Long description
POW! FRUIT is a fast, juicy arcade game that lives right in your Reddit feed.

Fruit circles pop up everywhere — punch them before the ring closes!
- TAP the circles, MASH the golden fruit, HOLD to charge, SWIPE along the arrow, DRAG fruit into the star
- Don't tap the bombs!
- Chain combos to fill the FEVER meter, trigger double score, and watch the crowd gather to cheer you on
- Grab power-ups: slow-mo, screen clear, 2x points, and a shield
- 6 levels, each with its own mechanic mix, plus an ENDLESS mode where your score constantly drains — hit zero and it's over

Your progress, stars and best scores are saved to your account. How long can you survive?

## 发布检查清单
1. [ ] 本地建 Devvit 项目（React 模板，名 pow-fruit）
2. [ ] 跑合并脚本 merge-into-devvit.mjs
3. [ ] npm install && npm run dev，playtest 帖子能打开游戏
4. [ ] 真机：滑动/拖拽手势、声音、刷新后存档还在
5. [ ] 删除模板演示 /api 路由
6. [ ] 后台填图标 icon-512.png + 上面的描述
7. [x] 建专用 subreddit r/pow_fruit_dev，贴 SUBREDDIT.md 的描述/置顶帖/规则
8. [ ] 提交审核（npm run launch / npx devvit publish；upload 只是私有版本）
9. [ ] 审核通过后安装到 r/pow_fruit_dev 并发游戏帖
