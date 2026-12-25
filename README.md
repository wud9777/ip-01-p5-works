# 潮汐与回声 · LUMEN ECHO

**《互动编程》作业一 · p5.js 静态与动态作品**

- 作者：董杰
- 学号：25610706130021
- 课程：《互动编程》2026 秋季学期
- 仓库：`ip-01-p5-works`（公开）
- 网站：<https://wud9777.github.io/ip-01-p5-works/>
- 静态作品：<https://wud9777.github.io/ip-01-p5-works/static.html>
- 交互作品：<https://wud9777.github.io/ip-01-p5-works/dynamic.html>

## 作品一：潮汐碑 / TIDE MONOLITH

![潮汐碑静态构图](screenshots/static.jpg)

只用形状、颜色和位置构成的静态图景。画面以五色调色板完成：夜蓝、深蓝、青绿、奶油色与珊瑚色。圆、弧线、刻度、点阵和拱形碑身互相嵌套，没有图片、文字或随机噪点。

- **技术**：p5.js 2.3.4 / Canvas 2D / 程序化几何
- **文件**：`static.html`、`js/static-sketch.js`
- **p5.js 结构**：只在 `setup()` 中绘制一次，不定义 `draw()`，并在末尾调用 `noLoop()`。
- **循环生成**：潮汐弧线、日晷刻度、点阵与碑身色带均使用 `for` 循环构建。
- **色谱**：`PALETTE` 中固定使用 5 个颜色，所有图形只从这 5 个颜色取值。

## 作品二：回声潮 / ECHO TIDE

![回声潮互动作品](screenshots/dynamic.jpg)

把静态构图里的弧线交给粒子，让画面开始呼吸。粒子沿圆形潮池转动并留下短促尾迹，点击会释放向外扩散的脉冲，鼠标位置则轻轻牵引整个潮汐场。中心“回声核”与作业一中的日蚀/碑形元素互相呼应。

- **技术**：p5.js 2.3.4 / Canvas 2D / 粒子系统 / 实时交互
- **文件**：`dynamic.html`、`js/dynamic-sketch.js`
- **p5.js 结构**：在 `draw()` 中逐帧更新并使用 `deltaTime`，让不同刷新率下的速度观感保持一致。
- **粒子数量**：320 个，使用 `for` 循环初始化，颜色同样只来自 5 个调色板颜色。
- **交互**：
  - 鼠标移动 / 拖拽：潮汐场向指针方向移动；
  - 鼠标点击 / 触屏点按：在点击处释放两道向外扩散的脉冲；
  - `Space`：暂停 / 继续；
  - `1` / `2` / `3`：切换速度（0.6× / 1.0× / 1.6×）；
  - `R`：重置粒子。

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
| 静态作品只用形状、颜色、位置，不写 `draw()` 循环 | `static.html` 只在 `setup()` 中绘制，没有 `draw()` 函数 |
| 静态作品至少一个 `for` 循环生成重复元素 | 弧线、刻度、点阵、色带等位置均使用 `for` 循环 |
| 动态作品使用 `draw()` 且至少有 2 种交互 | 鼠标移动、点击、键盘 `Space` / `1-3` / `R` |
| 颜色不超过 5 种 | 两件作品统一使用 5 色调色板：`#081326`、`#17324f`、`#59bfb2`、`#f2e4c7`、`#e85d4a` |
| 画布打开时不要出现滚动条错位 | 作品页 `overflow: hidden`，画布通过 CSS 缩放并居中；动态作品随窗口尺寸重设画布 |
| 运行稳定、动画流畅 | 固定粒子数量，使用 `deltaTime` 更新；窗口缩放时仅重设画布 |
| 代码变量命名清晰、注释完整 | 文件顶部有总说明，绘制函数按职责拆分，关键参数集中为常量 |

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
│  ├─ p5.js                   p5.js 2.3.4
│  └─ NOTICE-p5.md            p5.js 版权说明
├─ LICENSE                    本项目代码的 MIT 许可证
└─ README.md
```

## 版权与第三方依赖

- 本项目代码与作品：© 2026 董杰，使用 MIT License（见 `LICENSE`）。
- [p5.js](https://p5js.org/) 2.3.4：© Processing Foundation 及贡献者，使用 LGPL-2.1 许可证；版权及许可证链接见 `vendor/NOTICE-p5.md`。
- 作品中的截图由本项目页面直接截取，仅用于说明与展示。
