// 第 47～53 隻夢幻魚的繪製（dream-fish-6.js）
// 用 dream-fish-5.js 的 whaleModel、phoenixModel、unicornHorn、fallingFlakes 等工具

// ---- 47 金絲水母：金白色的傘蓋，垂下一條條金絲，身邊飄著金粉 ----
const GOLDJELLY = { line: 'rgba(255,240,190,0.7)', rib: ['#fff0b0', '#ffd060'], glow: '#ffe890', bell: ['#ffd060', '#ffe080', '#fff0a8', '#fffbd8', '#ffffff', '#fffbd8', '#fff0a8', '#ffe080'],
  rim: 'rgba(255,250,220,0.9)', petals: ['#fff0b0', '#ffffff', '#ffd878'], core: 'rgba(255,255,230,0.95)' };
function drawGoldJelly(c, s, w, e, f) {
  const ph = f ? f.phase : 0;
  halo(c, 0, -s * .1, s * 2, '#ffe890', .5);
  for (let i = 0; i < 8; i++) { const q = (T * .25 + i / 8 + ph) % 1; c.globalAlpha = Math.sin(q * Math.PI) * .9; c.fillStyle = '#fff0a0'; circle(c, Math.sin(i * 2.3 + T * .6) * s * .7, s * (-.6 + q * 1.8), s * .03); c.fill(); }
  c.globalAlpha = 1;
  drawJelly(c, s, w, e, f, GOLDJELLY);
  sparkles(c, s, f, '#fffbe0', 8);
}
// ---- 48 紫晶神龍：紫水晶色的龍，鱗片像切割過的寶石，捧著紫色龍珠 ----
const AMETHYSTDRAGON = { body: ['#6a3ab0', '#a878e8', '#e8d8ff'], gold: '#fff0ff', tail: ['#f0e0ff', '#c8a0ff'], whisker: 'rgba(245,235,255,0.95)', belly: 'rgba(255,245,255,0.85)',
  head: ['#d8c0ff', '#f4ecff', '#b890f0', '#9a68e0', '#7a48c8', '#a070e8', '#c8a8ff'], eye: '#2a1050', spike: 2.6, mane: ['#ffc8f0', '#d0c0ff', '#a8d8ff', '#fff0f8'], aura: '#d0b0ff', pearl: '#f4e8ff' };
function drawAmethystDragon(c, s, w, e, f) {
  halo(c, 0, 0, s * 2.2, '#d0b0ff', .45);
  drawDragon(c, s, w, e, f, AMETHYSTDRAGON);
  for (let i = 0; i < 4; i++) twinkle(c, s * (1 - i * .6), -s * .15 + Math.sin(i * 2) * s * .15, s * .08, i + (f ? f.phase : 0), '#ffffff');
  sparkles(c, s, f, '#f4ecff', 8);
}
// ---- 49 月光獨角獸：銀藍色的身體、月光翅膀，頭上一支銀色獨角，身邊飄著月光 ----
const MOONUNICORN = { body: '#d8e0f8', line: 'rgba(160,180,240,0.5)', belly: 'rgba(255,255,255,0.9)', fin: ['#e0e8ff', '#b8c8f8'], crown: '#e8eeff', eye: '#202858',
  head: ['#e0e8ff', '#f4f6ff', '#d0d8f4', '#eef2ff', '#e0e8ff', '#d0d8f4', '#b8c4e8', '#e0e8ff', '#d0d8f4'], wings: ['#ffffff', '#e8eeff', '#d8e4ff', '#f4f6ff', '#c8d8ff'], aura: '#d0dcff' };
function drawMoonUnicorn(c, s, w, e, f) {
  const ph = f ? f.phase : 0;
  halo(c, 0, 0, s * 1.9, '#d8e4ff', .5);
  drawSeahorse(c, s, w, e, f, MOONUNICORN);
  unicornHorn(c, s, f, '#f4f6ff', 'rgba(150,170,230,0.8)');
  const a = T * 1.1 + ph; c.fillStyle = '#fff4c8'; c.beginPath(); c.arc(Math.cos(a) * s * 1.1, Math.sin(a) * s * .6, s * .1, -Math.PI * .7, Math.PI * .7); c.arc(Math.cos(a) * s * 1.1 + s * .04, Math.sin(a) * s * .6 - s * .01, s * .08, Math.PI * .7, -Math.PI * .7, true); c.fill();
  sparkles(c, s, f, '#f4f6ff', 8);
}
// ---- 50 極光魟：深青色的翅膀，翼尖拖著綠、藍、紫的極光彩帶 ----
const AURORAMANTA = { tail: '#80ffd8', c: ['#0a4858', '#126a7a', '#1a8a90', '#0e5a6e', '#2a7aa8', '#0e5a6e', '#126a7a', '#0a4858'], belly: ['rgba(140,255,220,0.5)', 'rgba(180,160,255,0.5)'], eye: '#f0fffa', glow: '#6affd0', stars: true };
function drawAuroraManta(c, s, w, e, f) {
  const ph = f ? f.phase : 0, fl = Math.sin(T * 2 + ph) * s * .22;
  halo(c, -s * .2, 0, s * 2.2, '#5affc8', .4);
  for (const d of [-1, 1]) ['#8affd0', '#7ac8ff', '#c0a0ff', '#ff9ad8'].forEach((col, k) => ribbon(c, [0, 1, 2, 3, 4, 5].map(j => [-s * .3 - s * .32 * j, d * (s * 1.2 - fl) * (1 - j * .13) + (k - 1.5) * s * .08 + Math.sin(T * 2 + j * .9 + d + k + ph) * s * .2 * j / 5]), s * .075, col, .6));
  drawManta(c, s, w, e, f, AURORAMANTA);
  sparkles(c, s, f, '#e0fff8', 8);
}
// ---- 51 紅蓮鳳凰：緋紅色的鳳凰，尾羽尾端像一朵朵盛開的紅蓮，頭上三根火焰冠羽 ----
MODELS.lotusphoenix = phoenixModel({ seed: 693, c: ['#b8142a', '#f0506a', '#ffe0e4'], eye: '#3a0010', sheen: ['rgba(255,230,200,0.55)', 'rgba(255,100,120,0.1)', 'rgba(255,60,110,0.45)'], band: 'rgba(255,230,225,0.45)',
  glow: '#ff8a9a', feathers: ['#ff4a6a', '#ff8aa0', '#ffc0c8', '#ff6a80', '#ffb0b8'], tip: '#ffe8ec', tipGlow: '#ffc0cc', tail: ['#ffe0e4', '#ff8a9a', '#d02a48'], fin: ['#ffb0bc', '#ff5a74', '#ffe0a0'], crest: 'rgba(255,215,200,0.95)', spark: '#fff0f0' });
// ---- 52 晚霞鯨：橘紅到紫色漸層的鯨魚，像整片晚霞游過去，身邊飄著金色光點 ----
MODELS.duskwhale = whaleModel({ seed: 695, c: ['#9a3a7a', '#ff8a6a', '#ffe0b8'], eye: '#401020', sheen: ['rgba(255,220,150,0.5)', 'rgba(255,120,100,0.1)', 'rgba(160,80,200,0.45)'], band: 'rgba(255,230,180,0.35)',
  glow: '#ffb080', rib: ['#ffd070', '#ff9a8a', '#d0a0ff'], tail: ['#ff9a70', '#ffd890', '#fff0c8'], fin: ['#ffb890', '#ff8a70', '#ffe8c0'], spark: '#ffe8b0',
  extra: (c, s, w, f, L, Hh) => { for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(255,240,180,${.4 + .5 * Math.sin(T * 2 + i * 1.7)})`; circle(c, (i - 2.5) * L * .32, Math.sin(i * 2.1) * Hh * .5, Hh * .1 + .8); c.fill(); } } });
// ---- 53 夢境神鯨：虹彩色的鯨魚，滿身星點，身後拖著彩虹緞帶；最後一隻也是最耀眼的一隻 ----
MODELS.dreamwhale = whaleModel({ seed: 697, c: ['#b8a0ff', '#ffc8e8', '#fff8e0'], eye: '#301050', sheen: ['rgba(160,220,255,0.5)', 'rgba(255,180,230,0.15)', 'rgba(255,240,160,0.5)'], band: 'rgba(255,255,255,0.4)',
  glow: '#ffd8f4', rib: ['#ff9ac0', '#ffd890', '#fff0a0', '#a8f0c0', '#a0d0ff', '#d0a8ff'], tail: ['#ffc8e8', '#c8e0ff', '#fff0c8'], fin: ['#ffd0ec', '#c8e4ff', '#fff4d0'], spark: '#ffffff',
  extra: (c, s, w, f, L, Hh) => { GALAXY_DOTS.forEach(([x, y, r], i) => { c.fillStyle = `rgba(255,255,240,${.4 + .6 * Math.sin(T * 2.5 + i)})`; circle(c, x * L * .9, y * Hh * .8 - Hh * .1, r * Hh * .6 + .6); c.fill(); }); } });
for (const id of ['lotusphoenix', 'duskwhale', 'dreamwhale']) MODELS[id].id = id;
function drawLotusPhoenix(c, s, w, e, f) { drawModel(c, s, w, e, f, MODELS.lotusphoenix); }
function drawDuskWhale(c, s, w, e, f) { drawModel(c, s, w, e, f, MODELS.duskwhale); }
function drawDreamWhale(c, s, w, e, f) { halo(c, 0, 0, s * 2.2, '#ffe0f4', .4); drawModel(c, s, w, e, f, MODELS.dreamwhale); }
