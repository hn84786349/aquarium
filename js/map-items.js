// 藏寶圖的獎勵物品（map-items.js）：魚的小帽子、拍照相框的畫法
// 帽子畫在魚身上（跟著魚的方向、傾斜一起動），相框在拍照時蓋在照片外圍

// ====== 小帽子（10 種）======
const HATS = {
  crown:    { name: '小皇冠',   icon: '👑' },
  bow:      { name: '蝴蝶結',   icon: '🎀' },
  tophat:   { name: '紳士帽',   icon: '🎩' },
  party:    { name: '派對帽',   icon: '🎉' },
  santa:    { name: '聖誕帽',   icon: '🎅' },
  flower:   { name: '花環',     icon: '🌸' },
  wizard:   { name: '巫師帽',   icon: '🧙' },
  chef:     { name: '廚師帽',   icon: '👨‍🍳' },
  halo:     { name: '天使光環', icon: '😇' },
  catears:  { name: '貓耳朵',   icon: '🐱' },
};
// 帽子的位置：模型魚在頭頂（眼睛上方一點），其他夢幻生物用預設位置
function hatAnchor(sp, s) { const m = typeof MODELS !== 'undefined' && MODELS[sp.id]; return m && m.L ? [m.L * s * .55, -m.H * s * .86] : [s * .42, -s * .5]; }
function drawHat(c, id, sp, s, anchor) {
  const [ax, ay] = anchor || hatAnchor(sp, s), u = Math.max(7, s * .34);
  c.save(); c.translate(ax, ay); c.rotate(.14);
  const tri = (pts, col) => polyFill(c, pts.map(([x, y]) => [x * u, y * u]), col), dot = (x, y, r, col) => { c.fillStyle = col; circle(c, x * u, y * u, r * u); c.fill(); };
  if (id === 'crown') { tri([[-.6, 0], [-.6, -.55], [-.3, -.3], [0, -.7], [.3, -.3], [.6, -.55], [.6, 0]], '#ffd23a'); tri([[-.6, 0], [.6, 0], [.6, -.12], [-.6, -.12]], '#e8a010'); dot(0, -.62, .07, '#ff4a6a'); dot(-.5, -.5, .05, '#4ac8ff'); dot(.5, -.5, .05, '#4ac8ff'); }
  else if (id === 'bow') { tri([[0, 0], [-.7, -.4], [-.7, .35]], '#ff7aa8'); tri([[0, 0], [.7, -.4], [.7, .35]], '#ff7aa8'); tri([[0, 0], [-.7, -.4], [-.45, 0]], '#ff9ac0'); dot(0, 0, .17, '#e8507e'); }
  else if (id === 'tophat') { tri([[-.4, 0], [-.35, -.95], [.35, -.95], [.4, 0]], '#2a2a36'); tri([[-.75, 0], [.75, 0], [.7, .15], [-.7, .15]], '#1c1c26'); tri([[-.4, -.1], [.4, -.1], [.38, -.32], [-.38, -.32]], '#c83a4a'); }
  else if (id === 'party') { tri([[-.45, 0], [0, -1.1], [.45, 0]], '#ff8ad0'); tri([[-.3, -.3], [.3, -.3], [.2, -.5], [-.2, -.5]], '#ffe060'); tri([[-.38, -.12], [.38, -.12], [.4, 0], [-.4, 0]], '#6ac8ff'); dot(0, -1.1, .13, '#fff'); }
  else if (id === 'santa') { tri([[-.5, 0], [-.1, -.85], [.55, -.45], [.5, 0]], '#e83a3a'); tri([[-.55, 0], [.55, 0], [.55, .2], [-.55, .2]], '#ffffff'); dot(.55, -.45, .15, '#ffffff'); }
  else if (id === 'flower') { for (let i = -2; i <= 2; i++) { const x = i * .26, y = -Math.abs(i) * .05 - .05; for (let k = 0; k < 5; k++) { const a = k * 1.2566; dot(x + Math.cos(a) * .1, y + Math.sin(a) * .1, .08, i % 2 ? '#ffb0cc' : '#fff'); } dot(x, y, .06, '#ffd23a'); } c.strokeStyle = '#5ab05a'; c.lineWidth = Math.max(1, u * .06); c.beginPath(); c.moveTo(-.55 * u, 0); c.quadraticCurveTo(0, .15 * u, .55 * u, 0); c.stroke(); }
  else if (id === 'wizard') { tri([[-.4, 0], [.05, -1.2], [.4, 0]], '#6a48c8'); tri([[-.75, 0], [.75, 0], [.65, .14], [-.65, .14]], '#4a30a0'); tri([[-.38, -.15], [.38, -.15], [.33, -.3], [-.33, -.3]], '#ffd23a'); dot(-.05, -.6, .06, '#fff4a0'); dot(.12, -.85, .045, '#fff4a0'); }
  else if (id === 'chef') { dot(-.25, -.5, .3, '#fff'); dot(.25, -.5, .3, '#fff'); dot(0, -.7, .34, '#fff'); tri([[-.45, 0], [.45, 0], [.45, -.28], [-.45, -.28]], '#f4f4f4'); }
  else if (id === 'halo') { halo(c, 0, -.45 * u, u * 1.1, '#fff4a0', .6); c.strokeStyle = '#ffd23a'; c.lineWidth = Math.max(1.5, u * .12); c.beginPath(); c.ellipse(0, -.45 * u, .55 * u, .17 * u, 0, 0, Math.PI * 2); c.stroke(); }
  else if (id === 'catears') { tri([[-.55, 0], [-.45, -.75], [-.1, -.1]], '#6a5a68'); tri([[.1, -.1], [.45, -.75], [.55, 0]], '#6a5a68'); tri([[-.45, -.1], [-.42, -.55], [-.2, -.12]], '#ffaac0'); tri([[.2, -.12], [.42, -.55], [.45, -.1]], '#ffaac0'); }
  c.restore();
}
function hatPreview(id) {
  const key = 'hat' + id; if (HAT_PREV[key]) return HAT_PREV[key];
  const cv = document.createElement('canvas'); cv.width = 96; cv.height = 72; const c = cv.getContext('2d'); c.translate(48, 56);
  drawHat(c, id, null, 112, [0, 0]);
  return HAT_PREV[key] = cv.toDataURL();
}
const HAT_PREV = {};

// ====== 拍照相框（8 種）======
const FRAMES = {
  gold:    { name: '黃金相框', icon: '🖼️' },
  sakura:  { name: '櫻花相框', icon: '🌸' },
  star:    { name: '星空相框', icon: '🌌' },
  rainbow: { name: '彩虹相框', icon: '🌈' },
  shell:   { name: '貝殼相框', icon: '🐚' },
  bubble:  { name: '泡泡相框', icon: '🫧' },
  heart:   { name: '愛心相框', icon: '💗' },
  crystal: { name: '水晶相框', icon: '💎' },
};
function drawPhotoFrame(c, id, w, h, k) {
  const b = 16 * k;                                   // 邊框厚度
  const ring = (col, t, inset) => { c.strokeStyle = col; c.lineWidth = t; c.strokeRect(inset + t / 2, inset + t / 2, w - 2 * inset - t, h - 2 * inset - t); };
  const rnd = mulberry(id.length * 31 + id.charCodeAt(0));
  const edge = (fn, n) => { for (let i = 0; i < n; i++) { const t = i / n; fn(t * w, b * .5, i); fn(t * w, h - b * .5, i + 7); } for (let i = 0; i < n * h / w; i++) { const t = i / (n * h / w); fn(b * .5, t * h, i + 3); fn(w - b * .5, t * h, i + 11); } };
  c.save();
  if (id === 'gold') { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#fff0a0'); g.addColorStop(.5, '#d8a020'); g.addColorStop(1, '#fff0a0'); ring(g, b, 0); ring('#8a5a10', 2 * k, b); for (const [x, y] of [[0, 0], [w, 0], [0, h], [w, h]]) { c.fillStyle = '#ffe070'; c.beginPath(); c.arc(x, y, b * 1.6, 0, 7); c.fill(); c.fillStyle = '#c88a10'; c.beginPath(); c.arc(x, y, b * .9, 0, 7); c.fill(); } }
  else if (id === 'sakura') { ring('rgba(255,200,222,0.9)', b, 0); ring('#fff', 2 * k, b); edge((x, y, i) => { c.fillStyle = i % 3 ? '#ffb0cc' : '#ffffff'; c.beginPath(); c.ellipse(x, y, 7 * k, 4 * k, rnd() * 3, 0, 7); c.fill(); }, 26); }
  else if (id === 'star') { ring('rgba(18,22,70,0.95)', b, 0); ring('#8a90ff', 2 * k, b); edge((x, y, i) => { c.fillStyle = `rgba(255,248,200,${.5 + .5 * rnd()})`; c.beginPath(); const r = (2 + 3 * rnd()) * k; c.moveTo(x, y - r * 2); c.lineTo(x + r * .6, y - r * .6); c.lineTo(x + r * 2, y); c.lineTo(x + r * .6, y + r * .6); c.lineTo(x, y + r * 2); c.lineTo(x - r * .6, y + r * .6); c.lineTo(x - r * 2, y); c.lineTo(x - r * .6, y - r * .6); c.fill(); }, 30); }
  else if (id === 'rainbow') { ['#ff8aa8', '#ffc070', '#fff080', '#8ae8a0', '#80c8ff', '#c0a0ff'].forEach((col, i) => ring(col, b / 6, i * b / 6)); }
  else if (id === 'shell') { ring('#f0dcb0', b, 0); ring('#c89a60', 2 * k, b); edge((x, y, i) => { if (i % 4) return; c.save(); c.translate(x, y); c.rotate(rnd() * 6); for (let q = 0; q < 5; q++) { c.fillStyle = q % 2 ? '#ffd8e0' : '#fff4e8'; c.beginPath(); c.moveTo(0, 5 * k); c.arc(0, 5 * k, 9 * k, Math.PI * (1.15 + q * .14), Math.PI * (1.29 + q * .14)); c.fill(); } c.restore(); }, 22); }
  else if (id === 'bubble') { ring('rgba(120,200,255,0.75)', b, 0); edge((x, y) => { c.strokeStyle = 'rgba(255,255,255,0.9)'; c.fillStyle = 'rgba(180,230,255,0.35)'; c.lineWidth = 1.5 * k; const r = (4 + 7 * rnd()) * k; c.beginPath(); c.arc(x + (rnd() - .5) * 8 * k, y + (rnd() - .5) * 8 * k, r, 0, 7); c.fill(); c.stroke(); }, 28); }
  else if (id === 'heart') { ring('rgba(255,170,200,0.9)', b, 0); ring('#fff', 2 * k, b); edge((x, y, i) => { c.fillStyle = i % 2 ? '#ff6a96' : '#ffffff'; const r = 5 * k; c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 2, y - r * .2, x - r, y - r * 1.8, x, y - r * .6); c.bezierCurveTo(x + r, y - r * 1.8, x + r * 2, y - r * .2, x, y + r); c.fill(); }, 20); }
  else if (id === 'crystal') { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#e8f6ff'); g.addColorStop(.5, '#a8d4f8'); g.addColorStop(1, '#f0e8ff'); ring(g, b, 0); ring('#fff', 2 * k, b); edge((x, y, i) => { c.fillStyle = i % 2 ? 'rgba(255,255,255,0.9)' : 'rgba(170,215,255,0.9)'; const r = (4 + 3 * rnd()) * k; c.beginPath(); c.moveTo(x, y - r * 1.5); c.lineTo(x + r, y); c.lineTo(x, y + r * 1.5); c.lineTo(x - r, y); c.fill(); }, 24); }
  c.restore();
}
function framePreview(id) {
  const key = 'fr' + id; if (HAT_PREV[key]) return HAT_PREV[key];
  const cv = document.createElement('canvas'); cv.width = 120; cv.height = 80; const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, 80); g.addColorStop(0, '#7ad0f0'); g.addColorStop(1, '#1a5a8a'); c.fillStyle = g; c.fillRect(0, 0, 120, 80);
  c.fillStyle = 'rgba(255,200,120,0.9)'; c.beginPath(); c.ellipse(60, 44, 14, 8, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(46, 44); c.lineTo(36, 36); c.lineTo(36, 52); c.fill();
  drawPhotoFrame(c, id, 120, 80, .55);
  return HAT_PREV[key] = cv.toDataURL();
}
