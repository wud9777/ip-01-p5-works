// ============================================================================
// 必要的风格 / NECESSARY STYLE
// 互动编程 · 作业一 · 动态作品
//
// 依据《Necessary style》整理，保留原来的流场逻辑：
// - 每个网格节点由 Perlin noise 计算一个方向与偏移；
// - 鼠标靠近时，节点沿反方向被推开；
// - 鼠标点击 / 触屏点按，节点回到初始网格；
// 画布随窗口调整，节点之间只连接右边与下边的邻居。
// ============================================================================

let time = 0;            // 推进 noise 的时间
let particles = [];      // 网格节点的当前位置与初始位置
let spacing = 30;        // 网格间距
let mouseRadius = 150;   // 鼠标斥力半径

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(Math.min(window.devicePixelRatio || 1, 1.5));
  buildGrid();
}

// 按照窗口面积决定间距，让节点数保持在约 1100 个左右，
// 这样全屏时仍然能维持流畅的帧率。
function buildGrid() {
  spacing = Math.max(24, Math.ceil(Math.sqrt(width * height / 1100)));
  particles = [];

  const cols = Math.ceil(width / spacing);
  const rows = Math.ceil(height / spacing);

  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const x = c * spacing;
      const y = r * spacing;
      particles.push({
        originX: x,
        originY: y,
        x,
        y,
        col: c,
        row: r,
        rows
      });
    }
  }

  const nodes = document.getElementById('state-nodes');
  if (nodes) nodes.textContent = particles.length + ' NODES';
}

function draw() {
  // 带透明度的深色背景会保留上一帧的痕迹，形成短促的拖尾。
  background(15, 15, 20, 200);
  time += 0.005;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    // 1. 用 Perlin noise 让每个节点沿自己的流线缓慢移动。
    const noiseVal = noise(p.originX * 0.005, p.originY * 0.005, time);
    const angle = noiseVal * TWO_PI * 2;
    const baseOffsetX = cos(angle) * 20;
    const baseOffsetY = sin(angle) * 20;

    // 2. 鼠标斥力。
    const d = dist(mouseX, mouseY, p.x, p.y);
    let pushX = 0;
    let pushY = 0;

    if (d < mouseRadius) {
      const force = (mouseRadius - d) / mouseRadius;
      pushX = (p.x - mouseX) * force * 1.5;
      pushY = (p.y - mouseY) * force * 1.5;
    }

    // 3. 目标位置 = 初始网格位置 + 流场偏移 + 斥力偏移。
    const targetX = p.originX + baseOffsetX + pushX;
    const targetY = p.originY + baseOffsetY + pushY;

    // 4. 用 lerp 让节点平滑地追上目标位置。
    p.x = lerp(p.x, targetX, 0.1);
    p.y = lerp(p.y, targetY, 0.1);

    // 5. 绘制节点：鼠标附近为青色，其余为暗紫色。
    noStroke();
    if (d < mouseRadius) {
      fill(0, 255, 255, 200);
      circle(p.x, p.y, 4);
    } else {
      fill(150, 100, 255, 100);
      circle(p.x, p.y, 2);
    }

    // 6. 连接右边与下边的邻居，线条使用同一个蓝色色相。
    const neighborAlpha = 30;
    stroke(100, 100, 255, neighborAlpha);
    strokeWeight(1);

    if (p.col < Math.ceil(width / spacing) - 1) {
      const right = particles[i + p.rows];
      if (right) line(p.x, p.y, right.x, right.y);
    }

    if (p.row < p.rows - 1) {
      const below = particles[i + 1];
      if (below) line(p.x, p.y, below.x, below.y);
    }
  }
}

// 鼠标点击 / 触屏点按：把节点拽回初始网格，让流场重新“归位”。
function mousePressed() {
  for (let i = 0; i < particles.length; i++) {
    particles[i].x = particles[i].originX;
    particles[i].y = particles[i].originY;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  buildGrid();
}
