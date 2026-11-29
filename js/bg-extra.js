// 第二批星星背景的畫法（bg-extra.js）：寶物價值 +65% ～ +100%，一共 8 種
// 每一種有 sky（天空，畫在遠景岩壁之前）、far（遠景，畫在遠景岩壁之後）、dyn（會動的部分，每一幀畫）
// 靜態的部分只在切換背景時畫一次，會動的部分盡量用快取好的小光點圖，才不會讓畫面變卡
const EXTRA_BG = {};

// ---- 共用的小工具 ----
function bgStars(c, r, n, maxY, col = '255,255,255') { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${col},${.2 + r() * .7})`; const s = r() < .08 ? 2 : 1; c.fillRect(r() * W, r() * maxY, s, s); } }
// 雪花：三條交叉的線加上小分岔
function flake(c, x, y, R, rot, a) {
  c.save(); c.translate(x, y); c.rotate(rot); c.strokeStyle = `rgba(255,255,255,${a})`; c.lineWidth = Math.max(1, R * .12); c.lineCap = 'round'; c.beginPath();
  for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3, cx = Math.cos(an), cy = Math.sin(an); c.moveTo(-cx * R, -cy * R); c.lineTo(cx * R, cy * R); for (const s of [-1, 1]) for (const q of [.5, -.5]) { const bx = cx * R * q * s, by = cy * R * q * s; c.moveTo(bx, by); c.lineTo(bx + Math.cos(an + 1) * R * .25, by + Math.sin(an + 1) * R * .25); } }
  c.stroke(); c.restore();
}
function auroraBand(c, y0, col, a, ph) {
  c.fillStyle = `rgba(${col},${a})`; c.beginPath(); c.moveTo(0, y0);
  for (let x = 0; x <= W; x += W / 14) c.lineTo(x, y0 + Math.sin(x * .007 + y0 + ph) * 28);
  for (let x = W; x >= 0; x -= W / 14) c.lineTo(x, y0 + 50 + Math.sin(x * .01 + y0 + ph * 1.3) * 20);
  c.closePath(); c.fill();
}
const cloudAt = (c, r, x, y, s, a = .85) => { for (let k = 0; k < 6; k++) blob(c, 1, 1, x + (k - 2.5) * s * .45, y + (r() - .5) * s * .2, s * (.5 + r() * .3), s * .4, `rgba(255,255,255,${a})`, 7, r()); };

// 65%：極光星灣——黑藍色的夜空，天上有三條會飄動的極光
EXTRA_BG.aurorabay = {
  sky: (c, r) => bgStars(c, r, 200, FLOOR - 160),
  dyn: c => {
    c.save(); c.globalCompositeOperation = 'lighter';
    [[60, '90,255,190', .17], [100, '140,150,255', .14], [40, '230,130,255', .1]].forEach(([y, col, a], i) => auroraBand(c, y + Math.sin(T * .3 + i) * 12, col, a * (.7 + .3 * Math.sin(T * .8 + i * 2)), T * .35 + i));
    c.restore();
    for (let i = 0; i < 6; i++) twinkle(c, (i * 197 + 60) % W, 40 + (i * 61) % 180, 6, i + T * .2);
  },
};
// 70%：螢火仙境——深綠的夜裡有發光的大蘑菇和飛來飛去的螢火蟲
EXTRA_BG.firefly = {
  sky: (c, r) => { for (let i = 0; i < 6; i++) glowDot(c, r() * W, 60 + r() * 220, 80 + r() * 90, ['#6aff9a', '#d8ff7a', '#7affd8'][i % 3], .16); },
  far: (c, r) => {
    for (let i = 0; i < 6; i++) {
      const x = W * (.07 + i * .17) + (r() - .5) * 40, h = 90 + r() * 90, w = 46 + r() * 30;
      c.fillStyle = 'rgba(30,70,50,0.7)'; c.fillRect(x - 7, FLOOR - h, 14, h + 10);
      glowDot(c, x, FLOOR - h, w * 1.5, i % 2 ? '#c8ff7a' : '#7affc8', .35);
      polyFill(c, [[x - w, FLOOR - h + 6], [x - w * .7, FLOOR - h - w * .55], [x, FLOOR - h - w * .8], [x + w * .7, FLOOR - h - w * .55], [x + w, FLOOR - h + 6]], i % 2 ? '#8ae860' : '#40d8a8');
      for (let k = 0; k < 4; k++) { c.fillStyle = 'rgba(255,255,220,0.8)'; circle(c, x + (r() - .5) * w * 1.1, FLOOR - h - r() * w * .5, 2.5 + r() * 2); c.fill(); }
    }
  },
  dyn: c => {
    const sp = glowSpr('#d8ff7a');
    for (let i = 0; i < 28; i++) {
      const x = ((i * 139 + Math.sin(T * .4 + i * 1.3) * 60) % W + W) % W, y = 100 + (i * 71) % (FLOOR - 190) + Math.sin(T * .6 + i) * 30;
      c.globalAlpha = .25 + .75 * Math.max(0, Math.sin(T * 2 + i * 1.7)); c.drawImage(sp, x - 10, y - 10, 20, 20);
    }
    c.globalAlpha = 1;
  },
};
// 75%：珍珠貝宮——粉白色的大貝殼裡藏著發光的珍珠，水裡冒出珍珠泡泡
EXTRA_BG.pearlpalace = {
  sky: (c, r) => { for (let i = 0; i < 14; i++) glowDot(c, r() * W, 30 + r() * 260, 30 + r() * 60, ['#fff0f8', '#e8f0ff', '#fff4d8'][i % 3], .4); },
  far: (c, r) => {
    for (const [fx, s] of [[W * .2, 120], [W * .52, 150], [W * .82, 110]]) {
      for (let k = 0; k < 9; k++) { const a0 = Math.PI + k * Math.PI / 9, a1 = a0 + Math.PI / 9; polyFill(c, [[fx, FLOOR + 8], [fx + Math.cos(a0) * s, FLOOR + 8 + Math.sin(a0) * s * .9], [fx + Math.cos(a1) * s, FLOOR + 8 + Math.sin(a1) * s * .9]], k % 2 ? 'rgba(255,214,232,0.75)' : 'rgba(255,238,246,0.75)'); }
      glowDot(c, fx, FLOOR - s * .15, s * .45, '#ffffff', .8);
      const g = c.createRadialGradient(fx - 5, FLOOR - s * .2, 2, fx, FLOOR - s * .15, s * .2); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e8d0f0'); c.fillStyle = g; circle(c, fx, FLOOR - s * .15, s * .2); c.fill();
    }
  },
  dyn: c => {
    const sp = bubbleSpr();
    for (let i = 0; i < 14; i++) { const rr = 5 + (i % 3) * 3, x = ((i * 211 + Math.sin(T * .7 + i) * 18) % W + W) % W, y = FLOOR - ((T * (16 + i % 4 * 6) + i * 83) % (FLOOR - 20)); c.drawImage(sp, x - rr, y - rr, rr * 2, rr * 2); }
    for (let i = 0; i < 5; i++) twinkle(c, W * (.1 + i * .2), FLOOR - 40 - (i % 2) * 60, 7, i + T * .3, '#ffffff');
  },
};
// 80%：雪晶幻海——像冰晶做成的海，天空飄著大大的雪花
EXTRA_BG.snowcrystal = {
  sky: (c, r) => { for (let i = 0; i < 9; i++) flake(c, r() * W, 20 + r() * 260, 36 + r() * 40, r() * 3, .18); },
  far: (c, r) => { for (let i = 0; i < 8; i++) { const x = W * (.05 + i * .13) + (r() - .5) * 40, h = 90 + r() * 120, w = 14 + r() * 14; lpTri(c, [x - w, FLOOR + 4], [x, FLOOR - h], [x + w * .2, FLOOR + 4], 'rgba(255,255,255,0.7)'); lpTri(c, [x + w * .2, FLOOR + 4], [x, FLOOR - h], [x + w * 1.1, FLOOR + 4], 'rgba(190,225,250,0.75)'); } },
  dyn: c => {
    for (let i = 0; i < 22; i++) { const R = 4 + (i % 4) * 2, x = ((i * 91 + Math.sin(T * .6 + i) * 20) % W + W) % W, y = (T * (12 + i % 5 * 5) + i * 73) % (FLOOR - 10); flake(c, x, y, R, T * .5 + i, .8); }
  },
};
// 85%：晨曦聖海——金色的太陽剛從水面升起，一道道光芒慢慢轉動
EXTRA_BG.dawn = {
  sky: (c, r) => { glowDot(c, W * .5, 40, 380, '#fff0b0', .85); glowDot(c, W * .5, 40, 140, '#ffffff', .95); for (let i = 0; i < 6; i++) cloudAt(c, r, r() * W, 70 + r() * 150, 50 + r() * 40, .5); },
  dyn: c => {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 9; k++) { const a = T * .05 + k * Math.PI * 2 / 9, w = .09; c.fillStyle = `rgba(255,236,170,${.09 + .05 * Math.sin(T * .8 + k * 1.7)})`; c.beginPath(); c.moveTo(W * .5, 40); c.lineTo(W * .5 + Math.cos(a - w) * 760, 40 + Math.sin(a - w) * 760); c.lineTo(W * .5 + Math.cos(a + w) * 760, 40 + Math.sin(a + w) * 760); c.fill(); }
    c.restore();
    const sp = glowSpr('#ffe890');
    for (let i = 0; i < 18; i++) { const x = ((i * 163 + Math.sin(T * .5 + i) * 25) % W + W) % W, y = FLOOR - ((T * (8 + i % 4 * 3) + i * 97) % (FLOOR - 30)); c.globalAlpha = .4 + .5 * Math.sin(T * 2 + i); c.drawImage(sp, x - 7, y - 7, 14, 14); }
    c.globalAlpha = 1;
  },
};
// 90%：星雲花海——紫色的星雲裡開著會發光的巨大花朵
const nebFlower = i => [W * (.08 + i * .14), FLOOR - 130 - (i * 53) % 80];
EXTRA_BG.nebulabloom = {
  sky: (c, r) => { for (const [x, y, rr, col] of [[W * .2, 150, 280, '#ff6ad8'], [W * .7, 120, 320, '#6a8aff'], [W * .5, 260, 260, '#b06aff'], [W * .9, 280, 200, '#ff9ae8']]) glowDot(c, x, y, rr, col, .34); bgStars(c, r, 160, FLOOR - 160); },
  far: (c, r) => {
    for (let i = 0; i < 7; i++) {
      const [x, y] = nebFlower(i); c.strokeStyle = 'rgba(120,60,170,0.7)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, FLOOR + 5); c.quadraticCurveTo(x + (i % 2 ? 20 : -20), (y + FLOOR) / 2, x, y); c.stroke();
      glowDot(c, x, y, 60, i % 2 ? '#ff9ae8' : '#9ab0ff', .45);
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; c.fillStyle = k % 2 ? 'rgba(255,160,235,0.9)' : 'rgba(190,150,255,0.9)'; ell(c, x + Math.cos(a) * 18, y + Math.sin(a) * 18, 20, 9, a); c.fill(); }
      c.fillStyle = '#fff4b0'; circle(c, x, y, 7); c.fill();
    }
  },
  dyn: c => {
    for (let i = 0; i < 7; i++) { const [x, y] = nebFlower(i); halo(c, x, y, 50 + 14 * Math.sin(T * 1.6 + i), i % 2 ? '#ff9ae8' : '#9ab0ff', .4); }
    for (let i = 0; i < 14; i++) twinkle(c, (i * 143 + 30) % W, 30 + (i * 59) % (FLOOR - 200), 5, i + T * .25);
    for (let i = 0; i < 10; i++) { const x = ((i * 197 + Math.sin(T * .6 + i) * 30) % W + W) % W, y = (T * (14 + i % 3 * 5) + i * 101) % (FLOOR - 20); c.save(); c.translate(x, y); c.rotate(T + i); c.fillStyle = 'rgba(255,170,240,0.8)'; ell(c, 0, 0, 6, 3); c.fill(); c.restore(); }
  },
};
// 95%：鳳凰天宮——金紅色的晚霞中有一座金頂的宮殿，飄下一根根金色的羽毛
EXTRA_BG.phoenixsky = {
  sky: (c, r) => { glowDot(c, W * .5, 60, 420, '#ffd060', .6); for (const [y, col] of [[110, '255,120,80'], [170, '255,170,90'], [230, '255,90,120']]) { const g = c.createLinearGradient(0, y - 22, 0, y + 22); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.5, `rgba(${col},0.3)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(0, y - 22, W, 44); } for (let i = 0; i < 5; i++) cloudAt(c, r, r() * W, 60 + r() * 150, 50 + r() * 40, .45); },
  far: c => {
    c.fillStyle = 'rgba(120,40,40,0.4)'; const px = W / 2;
    for (let k = 0; k < 4; k++) { const y = FLOOR - 70 - k * 66, w = 220 - k * 42; c.beginPath(); c.moveTo(px - w, y + 18); c.lineTo(px - w * .55, y); c.lineTo(px, y - 22); c.lineTo(px + w * .55, y); c.lineTo(px + w, y + 18); c.lineTo(px + w * .8, y + 24); c.lineTo(px - w * .8, y + 24); c.fill(); c.fillRect(px - w * .6, y + 24, w * 1.2, 46); }
    for (const sx of [W * .14, W * .86]) { c.fillRect(sx - 12, FLOOR - 210, 24, 220); c.fillStyle = 'rgba(255,200,90,0.55)'; c.fillRect(sx - 56, FLOOR - 222, 112, 14); c.fillStyle = 'rgba(120,40,40,0.4)'; }
    glowDot(c, px, FLOOR - 275, 70, '#ffd870', .7);
  },
  dyn: c => {
    for (let i = 0; i < 6; i++) {
      const x = ((i * 241 + T * 10) % (W + 60) + W + 60) % (W + 60) - 30, y = (i * 107 + T * 15) % (FLOOR + 20) - 10;
      c.save(); c.translate(x, y); c.rotate(Math.sin(T * 1.4 + i) * .8); c.fillStyle = 'rgba(255,215,100,0.9)'; ell(c, 0, 0, 10, 3.4); c.fill(); c.strokeStyle = 'rgba(255,120,60,0.8)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-11, 0); c.lineTo(10, 0); c.stroke(); c.restore();
    }
    const sp = glowSpr('#ffb050');
    for (let i = 0; i < 14; i++) { const x = ((i * 173 + Math.sin(T + i) * 20) % W + W) % W, y = FLOOR - ((T * (20 + i % 4 * 8) + i * 61) % (FLOOR - 20)); c.globalAlpha = .6 + .4 * Math.sin(T * 3 + i); c.drawImage(sp, x - 6, y - 6, 12, 12); }
    c.globalAlpha = 1;
  },
};
// 100%：夢境永恆——粉彩的雙彩虹、棉花糖雲和滿天星星，水裡不停浮起愛心和星星
EXTRA_BG.eternaldream = {
  sky: (c, r) => {
    glowDot(c, W * .5, 150, 480, '#ffd8f4', .55); glowDot(c, W * .2, 90, 260, '#c8e8ff', .5); glowDot(c, W * .85, 120, 260, '#fff0c0', .5);
    c.lineWidth = 12; for (const [cx, R, a] of [[W * .5, 400, .38], [W * .5, 520, .22]]) ['#ff9ab8', '#ffc890', '#fff0a0', '#a8f0b8', '#a0d8ff', '#c8a8ff'].forEach((col, k) => { c.strokeStyle = col; c.globalAlpha = a; c.beginPath(); c.arc(cx, FLOOR + 110, R - k * 12, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); });
    c.globalAlpha = 1; for (let i = 0; i < 6; i++) cloudAt(c, r, r() * W, 60 + r() * 170, 46 + r() * 40, .75); bgStars(c, r, 60, FLOOR - 200, '255,250,230');
  },
  far: (c, r) => { for (let i = 0; i < 5; i++) cloudAt(c, r, W * (.1 + i * .2), FLOOR - 40 + r() * 20, 70 + r() * 30, .6); },
  dyn: c => {
    const pal = ['#ff9ab8', '#ffc890', '#fff0a0', '#a8f0b8', '#a0d8ff', '#c8a8ff'], sh = Math.floor(T * .6);
    for (let i = 0; i < 12; i++) {
      const x = ((i * 157 + Math.sin(T * .7 + i) * 24) % W + W) % W, y = FLOOR - ((T * (16 + i % 4 * 6) + i * 79) % (FLOOR - 20)), s = 9 + (i % 3) * 3;
      c.globalAlpha = .85; c.fillStyle = pal[(i + sh) % 6]; if (i % 3) heartShape(c, x, y, s); else star4(c, x, y, s);
    }
    c.globalAlpha = 1; for (let i = 0; i < 10; i++) twinkle(c, (i * 131 + 40) % W, 30 + (i * 53) % (FLOOR - 200), 5, i + T * .3, '#fff4c8');
  },
};

// ====== 藏寶圖寶箱專屬的背景（+105%、+110%）======
// 黃金寶藏灣：碧綠的海水，海底散落著寶箱、金幣和寶石，金色的氣泡不斷浮起
function treasureChest(c, x, y, s, open) {
  polyFill(c, [[x - s, y], [x - s, y - s * .6], [x + s, y - s * .6], [x + s, y]], '#8a5a2a'); polyFill(c, [[x - s, y - s * .6], [x + s, y - s * .6], [x + s, y - s * .72], [x - s, y - s * .72]], '#6a4018');
  c.fillStyle = '#ffd23a'; c.fillRect(x - s * .12, y - s * .6, s * .24, s * .5); c.fillRect(x - s, y - s * .3, s * 2, s * .1);
  c.beginPath(); c.moveTo(x - s, y - s * .72); c.quadraticCurveTo(x, y - s * (open ? 1.9 : 1.45), x + s, y - s * .72); c.fillStyle = '#a06a30'; c.fill();
  if (open) { glowDot(c, x, y - s * .9, s * 1.3, '#ffe070', .8); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#ffd23a' : '#fff0a0'; circle(c, x + (i - 2.5) * s * .28, y - s * (.75 + (i % 3) * .1), s * .14); c.fill(); } }
}
EXTRA_BG.treasurecove = {
  sky: c => { glowDot(c, W * .5, 20, 420, '#fff4b0', .75); glowDot(c, W * .2, 120, 220, '#90fff0', .4); },
  far: (c, r) => {
    for (const [fx, s, open] of [[W * .16, 34, true], [W * .5, 44, false], [W * .82, 36, true]]) { treasureChest(c, fx, FLOOR + 4, s, open); }
    for (let i = 0; i < 26; i++) { const x = r() * W, y = FLOOR - r() * 12; c.fillStyle = r() < .3 ? '#ff6a8a' : '#ffd23a'; circle(c, x, y, 3 + r() * 4); c.fill(); }
  },
  dyn: c => {
    const sp = glowSpr('#ffe070');
    for (let i = 0; i < 18; i++) { const x = ((i * 157 + Math.sin(T * .7 + i) * 24) % W + W) % W, y = FLOOR - ((T * (16 + i % 4 * 6) + i * 83) % (FLOOR - 20)), s = 8 + (i % 3) * 4; c.globalAlpha = .75; c.drawImage(sp, x - s, y - s, s * 2, s * 2); }
    c.globalAlpha = 1; for (let i = 0; i < 8; i++) twinkle(c, W * (.08 + i * .12), FLOOR - 16 - (i % 3) * 14, 6, i + T * .3, '#fff4b0');
  },
};
// 星辰龍宮：深藍紫色的夜空，一座發光的金色龍宮浮在海底，流星劃過
EXTRA_BG.starpalace = {
  sky: (c, r) => { for (const [x, y, rr, col] of [[W * .2, 150, 260, '#7a60ff'], [W * .75, 110, 300, '#ff80d8'], [W * .5, 240, 240, '#60b0ff']]) glowDot(c, x, y, rr, col, .3); bgStars(c, r, 220, FLOOR - 170, '255,248,220'); },
  far: c => {
    const px = W / 2; c.fillStyle = 'rgba(30,20,80,0.75)';
    for (let k = 0; k < 4; k++) { const y = FLOOR - 66 - k * 66, w = 240 - k * 46; c.beginPath(); c.moveTo(px - w, y + 18); c.lineTo(px - w * .55, y); c.lineTo(px, y - 24); c.lineTo(px + w * .55, y); c.lineTo(px + w, y + 18); c.lineTo(px + w * .8, y + 24); c.lineTo(px - w * .8, y + 24); c.fill(); c.fillRect(px - w * .6, y + 24, w * 1.2, 44);
      c.strokeStyle = '#ffd860'; c.lineWidth = 3; c.beginPath(); c.moveTo(px - w, y + 18); c.lineTo(px - w * .55, y); c.lineTo(px, y - 24); c.lineTo(px + w * .55, y); c.lineTo(px + w, y + 18); c.stroke(); }
    for (const sx of [W * .13, W * .87]) { c.fillStyle = 'rgba(30,20,80,0.75)'; c.fillRect(sx - 12, FLOOR - 220, 24, 230); c.fillStyle = '#ffd860'; c.fillRect(sx - 56, FLOOR - 232, 112, 14); }
    glowDot(c, px, FLOOR - 290, 90, '#fff0a0', .8);
  },
  dyn: c => {
    for (let i = 0; i < 22; i++) { const x = ((i * 137 + 40) % (W - 80)) + 40, y = FLOOR - 40 - ((i * 53) % 220); if (Math.sin(T * 1.6 + i * 2.3) > -.2) { c.fillStyle = `rgba(255,224,120,${.4 + .5 * Math.abs(Math.sin(T * 1.6 + i * 2.3))})`; c.fillRect(x, y, 5, 7); } }
    const t = (T * .16) % 1.6; if (t < 1) { const x0 = W * 1.0 - t * W * 1.1, y0 = 40 + t * 150; const g = c.createLinearGradient(x0, y0, x0 + 150, y0 - 60); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = g; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + 150, y0 - 60); c.stroke(); }
    for (let i = 0; i < 10; i++) twinkle(c, (i * 131 + 30) % W, 30 + (i * 59) % (FLOOR - 200), 5, i + T * .25, '#fff4c8');
  },
};
