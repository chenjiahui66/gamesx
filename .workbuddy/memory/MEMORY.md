# 项目长期记忆：恐龙数学冒险岛 H5

## 技术栈与结构
- Taro 4.3.3 + Vue3 + TypeScript + SCSS，仅 H5；`npm run build:h5` 输出到 `dist/`。
- 首页数据由 `src/config/games.json` 驱动；跳转统一走 `src/utils/navigation.ts`。
- `games/` 下 4 个独立 HTML 小游戏，原样拷贝到 `dist/games/`；共享音效模块在 `games/shared/`（sfx.js/sound.css），
  答对/答错分别调用 `window.DinoSFX.correct()/wrong()`；右上角 `.music-toggle` 开关共用，
  状态存 localStorage `dino-island-sfx-on`（不是背景音乐）。
- 首页是 11 个紧凑菜单（每行 4 个）+ 1 个「即将更新」占位格；全部为内链游戏。
  原两个外链游戏源码已纳入 `games/dino-number-bond`、`games/ten-add-sub`（从线上抓取，去掉 inject.js，加了返回按钮）。
  首页不展示任何游戏数量/外链数量/免费畅玩统计；定位 4-10 岁，内置题目均为 10 以内加减（乘法口诀限 2-5）。
- 首页有类型切换栏，配置在 `games.json` 顶层 `genres`（全部打头），每个游戏用 `genre` 关联；
  逻辑在 `IndexPage` 的 `activeGenre` / `filteredCategories`，筛选时 CategorySection 隐藏分类标题，占位格只在「全部」显示。
- 游戏目录：`shape-match`（图形配对）、`pattern-game`（图形规律）、`count-game`（趣味数数）、
  `memory-flip`（记忆翻牌）、`find-different`（火眼金睛），以及原有数学/数字游戏；全部复用共享音效开关。
- publicPath 必须区分环境：`config/index.js` 用 `'/'`（dev server 需要根路径，否则 runtime.js 报 Unexpected token '<'），
  `config/prod.js` 覆盖为 `'./'`（子目录部署）；`games.json` 图片也用 `./assets/...`。

## H5 适配硬约束（勿改）
- 样式按 750 设计稿写 px，依赖 Taro pxtransform 转 rem：
  `config/index.js` → `h5.postcss.pxtransform.enable` 必须为 `true`（`minRootSize: 20, maxRootSize: 40`）。
- `src/index.html` 必须保留 `<script><%= htmlWebpackPlugin.options.script %></script>`；
  它用于注入动态根字号脚本，删掉后 rem 不随屏幕缩放，手机端会巨大溢出。
- 验证适配要用移动端视口模拟（Chrome CDP `Emulation.setDeviceMetricsOverride`），
  不能只用 `--window-size=390`（无头浏览器最小窗宽约 500px，结果会误判）。
- 平板（601~1100px）需单独断点：根字号封顶 40px，设计稿 px 会 1:1 变成 CSS 像素，手机上的尺寸直接套到 768 会过大。
  首页已在 index.vue / CategorySection / GameCard 加 601~900 与 901~1100 两档；勿删。
- `games/shape-match` 的心形必须用可缩放的 SVG data-URI `mask`；原 `clip-path:path()` 是绝对像素，
  图形放大或缩小会把心形裁成半边。

## 历史坑位
- `@tarojs/webpack5-runner@4.3.3` 需精确 `webpack@5.91.0`；H5 需显式装 `@tarojs/plugin-platform-h5`。
- `babel.config.js` 的 `taro` preset 需 `ts: true`；`src/app.ts` 必须导出 `createApp(App)` 实例且不要手动 mount。
- npm 装包用 `npm install --registry=https://registry.npmmirror.com` 更快。
