# 静物与流场 · TWO STUDIES

**《互动编程》作业一 · p5.js 静态与动态作品**

- 作者：董杰
- 学号：25610706130021
- 课程：《互动编程》2026 秋季学期
- 仓库：`ip-01-p5-works`（公开）
- 网站：<https://wud9777.github.io/ip-01-p5-works/>
- 静态作品：<https://wud9777.github.io/ip-01-p5-works/static.html>
- 交互作品：<https://wud9777.github.io/ip-01-p5-works/dynamic.html>

## 作品一：微缩枣 / MINIATURE JUJUBE

![微缩枣静态构图](screenshots/static.jpg)

纸色底、三分格线、红蓝黄三个半透明圆形、一个黑色三角形、一个墨色半透明矩形和三个墨色圆点。画面没有图片、文字、动画或随机元素，只有形状、颜色和位置。

- **来源**：根据前期 p5 练习《Miniature jujube copy》整理；
- **技术**：p5.js 2.4.0 / Canvas 2D / 单次静态绘制；
- **文件**：`static.html`、`js/static-sketch.js`；
- **p5.js 结构**：只在 `setup()` 中绘制一次，**没有定义 `draw()`**；画布 760 × 1140，按原始 380 × 570 构图放大两倍；
- **循环**：用 `for (let i = 1; i <= 2; i++)` 生成横向与纵向三分格线；三个彩色圆形与格线叠放，保留原练习的透叠关系；
- **五色**：整件作品只使用 **5 个基色**——纸色 `#D5D2C8`、墨色、红、蓝、黄。透明通道只用于同一墨色/红色/蓝色的叠色，不引入新的色相；原练习的灰色矩形已并入墨色半透明矩形，以守住五色上限。

## 作品二：必要的风格 / NECESSARY STYLE

![必要的风格互动作品](screenshots/dynamic.jpg)

一张由 Perlin noise 牵引的节点网格。每个节点都有自己的流线方向，节点之间只连接右边与下边的邻居；鼠标靠近时会被沿反方向推开，点击后回到初始位置。原来的 800 × 800 固定画布改成了随窗口变化的画布，节点数量保持在约 1100 个。

- **来源**：根据前期 p5 练习《Necessary style》整理；
- **技术**：p5.js 2.4.0 / Canvas 2D / Perlin noise / 实时交互；
- **文件**：`dynamic.html`、`js/dynamic-sketch.js`；
- **p5.js 结构**：在 `draw()` 中逐帧更新，`noise()` 用第三个参数推进时间；
- **节点**：约 1100 个；间距随窗口面积计算，节点之间用 `for` 循环逐个更新；
- **调色**：美术画面只用 4 个基色——深色底、青、紫、线性的蓝；透明通道产生拖尾；
- **交互**：
  - `MOVE / DRAG`：鼠标进入 150px 半径后，节点被推开；
  - `CLICK`（触屏点按）：把所有节点拉回初始网格；
  - 页面会在窗口尺寸变化时重设画布与网格；
  - 没有使用键盘控制，交互说明与海报告知一致。

## 本地运行

项目不需要构建工具，也没有外部网络依赖（p5.js 已放在 `vendor/` 中）。

- 直接双击 `index.html` 即可打开；
- 或在项目目录启动任意静态服务器，例如：

```bash
# 任选其一
python -m http.server 8000
# 然后打开 http://localhost:8000/
```

为了让页面在 `file://` 下也能稳定打开，两个作品在加载 p5.js 后设置了 `p5.disableFriendlyErrors = true`，避免 p5 2.x 的错误提示系统通过 `fetch` 读取本地源文件时在控制台产生无关报错。

## 作业要求对照

| 要求 | 实现 |
| --- | --- |
| 一个首页，能点击进入静态与动态两个作品 | `index.html` 提供两张作品卡片和完整链接 |
| 静态作品只用形状、颜色、位置，不写 `draw()` 循环 | `static.html` 没有定义 `draw()`，只在 `setup()` 中绘制一次 |
| 静态作品至少一个 `for` 循环生成重复元素 | `js/static-sketch.js` 用 for 循环生成横、纵三分格线 |
| 静态作品颜色不超过 5 种 | 5 个基色：纸色、墨色、红、蓝、黄；透明度不另算色相 |
| 动态作品使用 `draw()` 且至少有 2 种交互 | `draw()` 逐帧更新；鼠标移动推开节点、点击归位，共 2 种交互 |
| 颜色不超过 5 种 | 动态作品画面只用 4 个基色；页面 HUD 标识不参与作品美术配色 |
| 画布打开时不要出现滚动条错位 | 两个作品页 `overflow: hidden`；静态画布按视口等比缩放；动态画布随窗口尺寸重设 |
| 运行稳定、动画流畅 | 节点数约 1100；用 `lerp()` 平滑追随流场目标；窗口缩放时重设网格 |
| 代码变量命名清晰、注释完整 | 文件顶部有总说明，绘制按步骤注释，参数集中定义 |

## 代码结构

```text
ip-01-p5-works/
├─ index.html                 作品索引页
├─ static.html                静态作品页
├─ dynamic.html               动态作品页
├─ css/
│  └─ style.css               全站样式
├─ js/
│  ├─ static-sketch.js        静态作品
│  └─ dynamic-sketch.js       动态作品
├─ screenshots/               静态/动态作品截图
├─ vendor/
│  ├─ p5.js                   p5.js 2.4.0
│  └─ NOTICE-p5.md            p5.js 版权说明
├─ LICENSE                    本项目代码的 MIT 许可证
└─ README.md
```

## 版权与第三方依赖

- 本项目代码与作品：© 2026 董杰，使用 MIT License（见 `LICENSE`）。
- 两件作品的初始构图与流场逻辑来自本人前期 p5 练习《Miniature jujube copy》《Necessary style》，本仓库按作业一要求进行了结构、颜色与运行方式上的整理。
- [p5.js](https://p5js.org/) 2.4.0：© Processing Foundation 及贡献者，使用 LGPL-2.1 许可证；版权及许可证链接见 `vendor/NOTICE-p5.md`。
- 作品中的截图由本项目页面直接截取，仅用于说明与展示。
