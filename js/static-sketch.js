// ============================================================================
// 微缩枣 / MINIATURE JUJUBE
// 互动编程 · 作业一 · 静态作品
//
// 依据《Miniature jujube copy》整理，按作业要求改造：
// 1. 只在 setup() 中绘制一次，不定义 draw()，也没有动画循环；
// 2. 用 for 循环生成三分格线；
// 3. 只使用 5 个基色：纸色、墨色、红、蓝、黄；
//    透明度只让同一基色叠在纸面上，不引入新的色相。
// 画面只由形状、颜色与位置构成，不使用图片和文字。
// ============================================================================

const COLORS = {
  paper: [213, 210, 200],   // #D5D2C8，原始练习的纸色
  ink: [30, 30, 30],        // 墨色
  red: [200, 50, 50],       // 红
  blue: [50, 80, 150],      // 蓝
  yellow: [240, 180, 60]    // 黄
};

const SCALE = 2; // 以 380 × 570 的原始构图为底稿，放大一倍输出

function setup() {
  createCanvas(380 * SCALE, 570 * SCALE);
  background(...COLORS.paper);

  // 用 for 循环画出横向与纵向的三分格线。
  // 线条先画，后面的半透明圆形会让它们隐约透出来。
  stroke(...COLORS.ink);
  strokeWeight(3 * SCALE);
  for (let i = 1; i <= 2; i++) {
    const x = i * width / 3;
    const y = i * height / 3;
    line(x, 0, x, height);
    line(0, y, width, y);
  }

  // 红、蓝、黄三个圆形。透明度属于同一颜色，不增加第五种以外的色相。
  noStroke();
  fill(...COLORS.red, 200);
  circle(150 * SCALE, 220 * SCALE, 180 * SCALE);

  fill(...COLORS.blue, 200);
  circle(230 * SCALE, 300 * SCALE, 140 * SCALE);

  fill(...COLORS.yellow);
  circle(120 * SCALE, 350 * SCALE, 100 * SCALE);

  // 黑色三角形。
  fill(...COLORS.ink);
  triangle(280 * SCALE, 450 * SCALE, 380 * SCALE, 350 * SCALE, 380 * SCALE, 520 * SCALE);

  // 原练习中的灰色矩形改为同属墨色的半透明矩形：
  // 这样既保留灰块的视觉重量，也不增加第六个色相。
  fill(...COLORS.ink, 150);
  rect(20 * SCALE, 420 * SCALE, 80 * SCALE, 120 * SCALE);

  // 三个墨色圆点。
  fill(...COLORS.ink);
  circle(260 * SCALE, 200 * SCALE, 15 * SCALE);
  circle(120 * SCALE, 380 * SCALE, 10 * SCALE);
  circle(330 * SCALE, 250 * SCALE, 8 * SCALE);
}
