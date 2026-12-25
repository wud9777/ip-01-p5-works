/*
 * 《回声潮 / ECHO TIDE》
 * 作业一 · 交互动态作品
 * 技术：p5.js 2.3.4
 * 交互：鼠标移动/拖拽牵引潮汐，点击释放脉冲，空格暂停，数字键 1/2/3 调速，R 重置。
 * 颜色：全画面只使用 PALETTE 中的 5 个颜色。
 */

const PALETTE = {
  night: '#081326',
  deep: '#17324f',
  teal: '#59bfb2',
  cream: '#f2e4c7',
  coral: '#e85d4a'
};

const PARTICLE_COUNT = 320;
const MAX_PULSES = 5;
const PULSE_LIFE = 1.15;

let particles = [];
let pulses = [];
let flow = {
  time: 0,
  paused: false,
  speed: 1,
  pointerActive: false,
  shiftX: 0,
  shiftY: 0
};
let stateEls = null;

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  strokeCap(ROUND);

  stateEls = {
    pause: document.getElementById('state-pause'),
    speed: document.getElementById('state-speed')
  };

  const canvasEl = document.querySelector('canvas');
  if (canvasEl) {
    canvasEl.setAttribute('aria-label', '《回声潮》交互画布：移动鼠标牵引潮汐，点击释放脉冲。');
  }

  resetField(true);
}

/* 每帧调用：画布铺满浏览器窗口。使用 deltaTime，避免不同帧率下速度不一致。 */
function draw() {
  background(PALETTE.night);

  const dt = Math.min(deltaTime || 16, 50) / 1000;
  const minSide = Math.min(width, height);
  const fieldR = minSide * 0.44;

  updateFlow(dt);

  const cx = width / 2 + flow.shiftX;
  const cy = height / 2 + flow.shiftY;

  drawBasin(cx, cy, fieldR);
  drawTideArcs(cx, cy, fieldR);
  drawTickRing(cx, cy, fieldR);
  drawParticles(cx, cy, fieldR);
  drawPulses();
  drawEchoCore(cx, cy, fieldR);
}

/* 状态更新：粒子角速度、鼠标牵引的平滑位移、脉冲生命周期。 */
function updateFlow(dt) {
  if (!flow.paused) {
    flow.time += dt * flow.speed;

    for (const p of particles) {
      p.angle += p.spin * flow.speed * dt;
    }

    for (const pulse of pulses) {
      pulse.age += dt;
    }

    // 脉冲结束后从数组里移除
    while (pulses.length && pulses[0].age >= PULSE_LIFE) {
      pulses.shift();
    }
  }

  // 鼠标（或按住拖动）把整个潮汐场轻轻拉向指针。
  const pull = mouseIsPressed ? 0.17 : 0.075;
  const targetX = flow.pointerActive ? (mouseX - width / 2) * pull : 0;
  const targetY = flow.pointerActive ? (mouseY - height / 2) * pull : 0;
  const ease = 1 - Math.exp(-5 * dt);
  flow.shiftX += (targetX - flow.shiftX) * ease;
  flow.shiftY += (targetY - flow.shiftY) * ease;
}

/* 深蓝色的“潮池”：用两个同心圆留出一圈颜色更深的边缘。 */
function drawBasin(cx, cy, fieldR) {
  push();
  noStroke();
  fill(PALETTE.deep);
  circle(cx, cy, fieldR * 2.08);
  fill(PALETTE.night);
  circle(cx, cy, fieldR * 1.72);
  pop();
}

/* 缓慢转动的潮汐弧线：同一条弧线的起止角随时间变化，形成“回波”。 */
function drawTideArcs(cx, cy, fieldR) {
  const colors = [PALETTE.teal, PALETTE.deep, PALETTE.coral, PALETTE.cream, PALETTE.deep];

  push();
  noFill();
  for (let i = 0; i < 10; i++) {
    const radius = fieldR * (0.24 + i * 0.071);
    const start = flow.time * (0.11 + i * 0.012) + i * 0.73;
    const length = 0.9 + 0.5 * Math.sin(flow.time * 0.28 + i * 0.8);
    const weight = i % 4 === 0 ? 4 : 1.6;

    stroke(colors[i % colors.length]);
    strokeWeight(weight);
    arc(cx, cy, radius * 2, radius * 2, start, start + length, OPEN);
  }
  pop();
}

/* 最外圈的刻度：用 for 循环生成，像一台记录潮汐的仪器。 */
function drawTickRing(cx, cy, fieldR) {
  push();
  noFill();

  stroke(PALETTE.teal);
  strokeWeight(1.5);
  circle(cx, cy, fieldR * 2.09);

  for (let i = 0; i < 72; i++) {
    const a = TWO_PI * i / 72 + flow.time * 0.025;
    const isMajor = i % 6 === 0;
    const inner = fieldR * (isMajor ? 1.03 : 1.058);
    const outer = fieldR * 1.095;

    stroke(isMajor ? PALETTE.coral : PALETTE.cream);
    strokeWeight(isMajor ? 2.4 : 1);
    line(
      cx + Math.cos(a) * inner,
      cy + Math.sin(a) * inner,
      cx + Math.cos(a) * outer,
      cy + Math.sin(a) * outer
    );
  }
  pop();
}

/* 粒子潮汐：粒子沿圆轨道转动，每帧连接“上一刻/此刻”，形成短促的流光。
   点击脉冲经过时会把附近粒子向外推一下。 */
function drawParticles(cx, cy, fieldR) {
  push();
  const pulseInfo = pulses.map(pulse => ({
    x: pulse.x,
    y: pulse.y,
    age: pulse.age,
    radius: (pulse.age / PULSE_LIFE) * fieldR * 1.55
  }));

  for (const p of particles) {
    const base = fieldR * p.radius;
    const wobble = 1 + 0.035 * Math.sin(p.phase + flow.time * 0.65);
    const r = base * wobble;
    const x = cx + Math.cos(p.angle) * r;
    const y = cy + Math.sin(p.angle) * r;

    // 尾迹：用当前角速度反推一小段时间之前的位置。
    const trailAngle = p.angle - p.spin * flow.speed * 0.24;
    const trailRadius = base * wobble;
    const prevX = cx + Math.cos(trailAngle) * trailRadius;
    const prevY = cy + Math.sin(trailAngle) * trailRadius;

    stroke(p.color);
    strokeWeight(p.weight);
    line(prevX, prevY, x, y);
  }

  // 脉冲经过粒子时的径向推挤：让点击在潮汐中留下可见的波。
  if (pulseInfo.length) {
    strokeCap(ROUND);
    for (const p of particles) {
      const base = fieldR * p.radius;
      let x = cx + Math.cos(p.angle) * base;
      let y = cy + Math.sin(p.angle) * base;
      let pushed = false;

      for (const pulse of pulseInfo) {
        const d = Math.hypot(x - pulse.x, y - pulse.y);
        const band = fieldR * 0.085;
        const wave = Math.exp(-Math.pow((d - pulse.radius) / band, 2));

        if (wave > 0.02 && d > 1) {
          x += ((x - pulse.x) / d) * wave * fieldR * 0.035;
          y += ((y - pulse.y) / d) * wave * fieldR * 0.035;
          pushed = true;
        }
      }

      if (pushed) {
        noStroke();
        fill(p.color);
        circle(x, y, p.weight);
      }
    }
  }
  pop();
}

/* 点击波：用逐渐扩大的圆环表示，不改变整体配色。 */
function drawPulses() {
  push();
  noFill();

  for (const pulse of pulses) {
    const progress = pulse.age / PULSE_LIFE;
    const radius = progress * Math.min(width, height) * 0.44 * 1.55;
    const ringColor = progress < 0.45 ? PALETTE.coral : PALETTE.cream;

    stroke(ringColor);
    strokeWeight(progress < 0.6 ? 3.2 : 1.4);
    circle(pulse.x, pulse.y, radius * 2);

    stroke(PALETTE.teal);
    strokeWeight(1);
    circle(pulse.x, pulse.y, Math.max(0, radius - 12) * 2);

    noStroke();
    fill(ringColor);
    circle(pulse.x, pulse.y, 4);
  }
  pop();
}

/* 中心的“回声核”：与静态作品呼应，但使用呼吸式缩放和旋转弧线。 */
function drawEchoCore(cx, cy, fieldR) {
  let beat = 0;
  for (const pulse of pulses) {
    beat += Math.exp(-pulse.age * 3.4);
  }

  const radius = fieldR * 0.085 * (1 + 0.08 * Math.sin(flow.time * 1.6) + 0.24 * beat);

  push();
  noStroke();
  fill(PALETTE.deep);
  circle(cx, cy, radius * 3.0);

  fill(PALETTE.coral);
  circle(cx, cy, radius * 1.25);

  noFill();
  stroke(PALETTE.cream);
  strokeWeight(2.4);
  circle(cx, cy, radius * 2.2);

  stroke(PALETTE.teal);
  strokeWeight(2);
  for (let i = 0; i < 4; i++) {
    const start = flow.time * 0.35 + i * HALF_PI;
    arc(cx, cy, radius * 3.6, radius * 3.6, start, start + 0.7, OPEN);
  }
  pop();
}

/* 重新建立粒子与状态。initial=true 时把速度和暂停状态也归位。 */
function resetField(initial) {
  particles = [];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const spread = Math.pow(random(), 0.78);
    const radius = 0.14 + spread * 0.82;
    const pick = random();

    let color = PALETTE.cream;
    if (pick < 0.1) color = PALETTE.deep;
    else if (pick < 0.18) color = PALETTE.coral;
    else if (pick < 0.48) color = PALETTE.teal;

    particles.push({
      radius,
      angle: random(TWO_PI),
      spin: (0.035 + random() * 0.15) * (random() < 0.14 ? -1 : 1),
      weight: 0.9 + random() * 2.2,
      color,
      phase: random(TWO_PI)
    });
  }

  pulses = [];
  flow.time = 0;
  flow.pointerActive = false;
  flow.shiftX = 0;
  flow.shiftY = 0;

  if (initial) {
    flow.speed = 1;
    flow.paused = false;
  } else {
    flow.speed = 1;
    flow.paused = false;
  }

  updateHud();
}

function updateHud() {
  if (!stateEls) return;
  stateEls.pause.textContent = flow.paused ? 'PAUSED' : 'FLOWING';
  stateEls.pause.classList.toggle('is-paused', flow.paused);
  stateEls.speed.textContent = 'SPEED ×' + flow.speed.toFixed(1);
}

function setPaused(next) {
  flow.paused = next;
  updateHud();
}

/* p5 的全局事件 ---------------------------------------------------------- */

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function mouseMoved() {
  flow.pointerActive = true;
}

function mouseDragged() {
  flow.pointerActive = true;
}

function mousePressed() {
  flow.pointerActive = true;

  if (pulses.length >= MAX_PULSES) {
    pulses.shift();
  }

  pulses.push({
    x: mouseX,
    y: mouseY,
    age: 0
  });
}

function keyPressed() {
  if (key === ' ') {
    setPaused(!flow.paused);
    return false;
  }

  if (key === 'r' || key === 'R') {
    resetField(false);
    return false;
  }

  if (key === '1' || key === '2' || key === '3') {
    flow.speed = key === '1' ? 0.6 : key === '2' ? 1 : 1.6;
    updateHud();
    return false;
  }

  return true;
}
