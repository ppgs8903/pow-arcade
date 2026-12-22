---
name: i18n
description: 新增/修改游戏或网站文案、加语言时使用。触发词：i18n、国际化、翻译、英文 key、中文、英文界面。
---

# 国际化

## 约定
- i18next + react-i18next，**英文 key**：`t("home.start")`、`t("game.mash")`、
  `level.<n>.name`、`props.*`、`praise`/`signs` 数组、`site.*`。
- **默认英文**（所有平台）；中文在右上角设置抽屉切换（选完自动关抽屉）；
  YouTube 版用 SDK getLanguage 给中文玩家切中文。
- 语言文件：`games/<slug>/src/locales/en.json` + `zh.json`；
  入口 `src/i18n.ts`（SSR/预渲染守卫：localStorage/document 访问要 try/catch）。
- 英文界面不许出现中文（抽屉里语言名「中文」除外）；英文长词注意字号适配
  （styles.css 的 .lang-en 规则、容器查询单位）。

## 新增文案流程
1. 代码里用英文 key 写 `t("...")`，不要硬编码中文/英文字符串。
2. en.json + zh.json 同步补齐；数组类（praise/signs）用 returnObjects。
3. 在游戏目录跑 `npm run i18n:extract`（i18next-cli，配置 i18next.config.ts，
   preservePatterns 已含 praise/signs/props.*/level.*/site.*），
   `npm run i18n:status` 确认无缺失。
4. 验证：英文首页无中文、抽屉切换中英正常且自动关闭、四种打包成功。

## 红线
- key 必须是英文语义，不要用中文当 key；不要只补一种语言就交付。
