# 恐龙数学冒险岛 🦕

面向 5～12 岁儿童的恐龙主题数学游戏聚合平台（第一期 H5 版本）。

一个 **JSON 驱动的游戏首页** + 多个 **独立 H5 游戏页面**。首页负责展示与跳转，游戏彼此独立、可单独部署与更新。

---

## 技术栈

- Taro 4.x（H5 构建模式）
- Vue 3
- TypeScript
- SCSS
- 无后端 / 无数据库 / 无登录 / 无复杂状态管理

兼容 PC 与移动端浏览器，优先适配手机竖屏，采用响应式布局。

---

## 快速开始

```bash
# 安装依赖
npm install

# 本地开发（监听模式，浏览器打开终端提示的地址）
npm run dev:h5

# 生产构建，产物输出到 dist/
npm run build:h5
```

构建完成后：

- `dist/index.html` —— 游戏聚合首页
- `dist/assets/**` —— Logo、Banner、游戏封面
- `dist/games/**` —— 四款独立 H5 游戏

本地预览生产构建：

```bash
npx serve dist
# 或
python -m http.server 8080 --directory dist
```

---

## 目录结构

```
src/
├── assets/
│   ├── images/            # Logo、Banner
│   ├── covers/            # 游戏封面
│   └── icons/             # 图标（预留）
├── components/
│   ├── GameCard/          # 游戏卡片
│   └── CategorySection/   # 游戏分类区块
├── config/
│   ├── games.json         # 唯一菜单配置源
│   └── types.ts           # TypeScript 类型定义
├── pages/index/index.vue  # 首页
├── utils/navigation.ts    # 统一跳转工具
├── app.config.ts
├── app.scss
└── app.ts

games/
├── dinosaur-math/index.html    # 恐龙数学闯关
├── multiplication/index.html   # 乘法口诀挑战
├── number-treasure/index.html  # 数字寻宝
└── quick-math/index.html       # 60 秒速算
```

---

## 菜单配置说明

所有菜单信息都来自 `src/config/games.json`，修改后重新构建即可生效，无需改代码。

### 应用信息

```json
"app": {
  "name": "恐龙数学冒险岛",
  "subtitle": "和恐龙朋友一起探索数学世界",
  "logo": "/assets/images/logo.svg",
  "banner": "/assets/images/banner.svg"
}
```

### 分类与游戏

```json
{
  "id": "math-adventure",          // 分类唯一标识
  "name": "数学冒险",               // 分类标题
  "description": "玩游戏，学数学",  // 分类副标题
  "icon": "🦕",                    // 分类图标（emoji）
  "order": 1,                      // 分类排序，越小越靠前
  "games": [
    {
      "id": "dinosaur-math",       // 游戏唯一标识
      "name": "恐龙数学闯关",       // 游戏名称
      "description": "...",        // 游戏介绍
      "cover": "/assets/covers/dinosaur-math.svg", // 封面图
      "icon": "🧮",                // 图标（emoji）
      "tag": "热门",               // 角标（可选）
      "order": 1,                  // 游戏排序，越小越靠前
      "enabled": true,             // false 则不展示
      "type": "h5",                // 跳转类型：h5 / internal
      "target": "./games/dinosaur-math/index.html" // 跳转目标
    }
  ]
}
```

**可以做的事：**

| 需求 | 修改方式 |
| --- | --- |
| 改游戏名称 / 介绍 / 图标 | 改对应 `name` / `description` / `icon` |
| 换封面 | 替换图片文件，或改 `cover` 路径（图片缺失时自动降级为渐变+emoji 封面） |
| 改排序 | 调整 `order` 数值（越小越靠前） |
| 隐藏游戏 | 将 `enabled` 设为 `false`，或将游戏从数组移除 |
| 改分类/分类顺序 | 改分类字段或分类的 `order` |
| 改跳转地址 | 改 `target` |

### 跳转规则（统一收口在 `src/utils/navigation.ts`）

- `type: "h5"`
  - 外链必须使用 **HTTPS**（如 `https://game.example.com/index.html`）
  - 站内静态游戏支持相对路径（如 `./games/xxx/index.html`）或根路径（`/games/xxx/index.html`）
  - 空链接、非法地址会被拦截并给出提示
- `type: "internal"`
  - Taro 内部路由能力已预留；使用时需在 `src/app.config.ts` 注册对应页面
  - 第一期没有内部页面，菜单中未使用该类型
- 其他未知类型：提示「暂不支持的游戏类型」

首页组件不编写任何跳转判断逻辑，全部调用 `navigateToGame()`。

---

## 部署说明

### 方式一：整体部署（推荐用于首页 + 自带游戏）

将 `dist/` 目录整个上传到任意静态托管服务（Nginx、Vercel、Netlify、OSS 静态站点、GitHub Pages 等）。首页与四款游戏会一起上线，菜单中的相对路径直接可用。

Nginx 示例：

```nginx
server {
    listen 80;
    root /path/to/dist;
    index index.html;
    location / { try_files $uri $uri/ /index.html; }
}
```

### 方式二：游戏独立部署

`games/*/index.html` 不依赖首页、不依赖构建产物，可以直接把某个 `games/xxx/` 目录单独上传到任意静态托管服务。上线后把 `games.json` 中对应游戏的 `target` 改为该站点的 HTTPS 地址即可。

> 注意：如果部署在子路径（如 `https://example.com/dino/`），请将 `config/prod.js` 与 `config/index.js` 中的 `h5.publicPath` 改为对应子路径后重新构建。

---

## 第一期范围

**包含：**

- Taro + Vue3 + TypeScript H5 项目
- JSON 驱动的精致游戏首页（品牌区 / Banner / 分类 / 卡片 / 页脚）
- 统一导航工具（H5 外链 + internal 预留）
- 四款可独立运行的 H5 数学小游戏

**不包含（明确禁止）：**

- 微信小程序端、用户登录/注册
- 后端接口、数据库、管理后台
- 答题记录、成绩持久化
- 会员、支付、广告系统、复杂游戏引擎
"# gamesx" 
