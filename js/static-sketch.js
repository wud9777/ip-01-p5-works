/*
 * 《潮汐碑 / TIDE MONOLITH》
 * 作业一 · 静态作品
 * 技术：p5.js 2.3.4
 * 说明：只在 setup() 中绘制一次，不定义 draw()，不使用图片、文字或随机噪点。
 * 颜色：全画面只使用 PALETTE 中的 5 个颜色。
 */

const PALETTE = {
  night: '#081326',
  deep: '#17324f',
  teal: '#59bfb2',
  cream: '#f2e4c7',
  coral: '#e85d4a'
};

const WIDTH = 1200;
const HEIGHT = 800;

function setup() {
  createCanvas(WIDTH, HEIGHT);
  pixelDensity(1);
  noStroke();

  background(PALETTE.night);

  drawTideArcs();
  drawSolarInstrument();
  drawDotField();
  drawMonolith();

  // 静态作品：绘制一次后停止循环。
  noLoop();
}

/* 以太阳为圆心、向左下方展开的潮汐弧线。
   使用 for 循环重复生成 11 条弧线，半径与线宽形成节奏。 */
function drawTideArcs() {
  const cx = 865;
  const cy = 285;
  const colors = [PALETTE.deep, PALETTE.teal, PALETTE.deep, PALETTE.coral];

  push();
  noFill();
  for (let i = 0; i < 11; i++) {
    const radius = 330 + i * 36;
    stroke(colors[i % colors.length]);
    strokeWeight(i % 3 === 0 ? 10 : 5);
    strokeCap(ROUND);
    arc(cx, cy, radius * 2, radius * 2, Math.PI * 0.54, Math.PI * 1.18, OPEN);
  }
  pop();
}

/* 右上方的“日晷/日蚀”：由外圈刻度、圆盘与错位的内圆组成。
   刻度环同样由 for 循环生成。 */
function drawSolarInstrument() {
  const cx = 865;
  const cy = 285;

  // 外侧细环与一圈刻度
  push();
  noFill();
  stroke(PALETTE.teal);
  strokeWeight(3);
  circle(cx, cy, 250 * 2);

  stroke(PALETTE.cream);
  strokeWeight(2);
  for (let i = 0; i < 48; i++) {
    const angle = TWO_PI * i / 48;
    const inner = 252;
    const outer = i % 4 === 0 ? 270 : 261;
    line(
      cx + Math.cos(angle) * inner,
      cy + Math.sin(angle) * inner,
      cx + Math.cos(angle) * outer,
      cy + Math.sin(angle) * outer
    );
  }
  pop();

  // 暖色太阳与阴影内圆，错开后留下月牙形亮面
  push();
  noStroke();
  fill(PALETTE.cream);
  circle(cx, cy, 230 * 2);

  fill(PALETTE.deep);
  circle(cx + 28, cy + 26, 204 * 2);

  // 一道珊瑚色弧线压在内圆外沿，呼应潮汐弧线
  noFill();
  stroke(PALETTE.coral);
  strokeWeight(10);
  arc(cx, cy, 228 * 2, 228 * 2, Math.PI * 0.56, Math.PI * 1.08, OPEN);
  pop();
}

/* 左上方的点阵：用双层 for 循环生成重复圆点，尺寸按行列节奏变化。 */
function drawDotField() {
  push();
  noStroke();
  const startX = 86;
  const startY = 92;
  const step = 30;
  const cols = 9;
  const rows = 9;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = startX + col * step;
      const y = startY + row * step;
      const wave = Math.sin((row + 1) * 0.85 + col * 0.38);
      const d = 4 + 5 * (wave + 1) / 2;
      const pick = (row * 3 + col + Math.floor(Math.abs(wave) * 3)) % 4;

      if (pick === 0) fill(PALETTE.coral);
      else if (pick === 1) fill(PALETTE.cream);
      else if (pick === 2) fill(PALETTE.teal);
      else fill(PALETTE.deep);

      circle(x, y, d);
    }
  }
  pop();
}

/* 画面中心偏左的“碑”：深蓝色投影 + 奶油色拱身 + 珊瑚色圆窗。
   柱脚下的横向色带用 for 循环生成。 */
function drawMonolith() {
  const x = 372;
  const top = 288;
  const w = 164;
  const bodyTop = 370;
  const bottom = 688;

  // 向右下方落下的深蓝投影
  push();
  noStroke();
  fill(PALETTE.deep);
  arc(x + 44 + w / 2, top + 38 + w / 2, w, w, Math.PI, TWO_PI, CHORD);
  rect(x + 44, bodyTop + 38, w, bottom - bodyTop);
  pop();

  // 奶油色拱形碑身
  push();
  noStroke();
  fill(PALETTE.cream);
  arc(x + w / 2, bodyTop, w, w, Math.PI, TWO_PI, CHORD);
  rect(x, bodyTop, w, bottom - bodyTop);

  // 珊瑚色圆窗与青绿色横向刻线
  fill(PALETTE.coral);
  circle(x + w / 2, bodyTop - 4, 82);

  fill(PALETTE.teal);
  for (let i = 0; i < 5; i++) {
    const y = 560 + i * 22;
    const bandW = 84 - i * 10;
    rect(x + (w - bandW) / 2, y, bandW, 7, 3.5);
  }

  fill(PALETTE.night);
  circle(x + w / 2, bodyTop - 4, 24);
  pop();

  // 底座：两块深蓝椭圆和一条奶油细线
  push();
  noStroke();
  fill(PALETTE.deep);
  ellipse(x + w / 2 + 20, bottom + 8, 300, 42);
  fill(PALETTE.teal);
  ellipse(x + w / 2 + 20, bottom + 8, 214, 18);
  noFill();
  stroke(PALETTE.cream);
  strokeWeight(3);
  line(x - 20, bottom + 33, x + w + 90, bottom + 33);
  pop();
}
