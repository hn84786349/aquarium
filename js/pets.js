// 寵物夥伴（pets.js）：撿寶蝸牛的能力、小貝殼（珍珠）、小海星（祝福）
// 寵物畫在所有魚的最前面，點擊判定也排在最前面，所以餵食模式、查看模式下都點得到，不會被魚擋住。
// 時間用「現在的時間」記錄（毫秒），離開遊戲也會繼續算；珍珠不會消失，點了才收，所以不用一直盯著。
const PET_MAX = 5;
// 小貝殼：每隔幾分鐘吐一顆珍珠，珍珠價值 ＝ 目前每秒收入 × 秒數
const SHELL_MIN = [10, 6, 3, 2, 1], SHELL_SEC = [30, 45, 60, 80, 100];
// 小海星：點一下，寶物價值暫時提高，然後冷卻
const STAR_PCT = [.2, .3, .38, .45, .5], STAR_MIN = [5, 6, 7, 8, 10], STAR_CD_MIN = 20;
const SNAIL_SKILLS = [
  ['撿寶', '自動去撿沉在沙上的寶物'],
  ['遠視', '優先撿快要消失的寶物（寶物落地 2 分鐘後會消失）'],
  ['黏液網', '撿寶物時，附近的寶物一起收走'],
  ['幸運黏液', '撿到的寶物有 15% 機會價值 ×2'],
  ['離線幫手', '離線收益 +15%（離開遊戲時蝸牛也在工作）'],
];
// 價格跟著進度變：Lv1 約 15 分鐘收入，之後每級 ×4（最少 2,000）
const petCost = lv => Math.max(2000, nice(rewardCoins(900 * Math.pow(4, lv))));
const P = () => state.pets || (state.pets = { shellLv: 0, starLv: 0, shellAt: 0, starCd: 0, buffEnd: 0, skin: { shell: 'normal', star: 'normal' }, own: { shell: [], star: [] } });
const shellInterval = () => SHELL_MIN[P().shellLv - 1] * 60000 * (P().skin.shell === 'royal' ? .75 : 1), shellValue = () => Math.round(rewardCoins(SHELL_SEC[P().shellLv - 1]) * (P().skin.shell === 'twin' ? 1.5 : 1));
const starPct = () => STAR_PCT[P().starLv - 1] + (P().skin.star === 'comet' ? .08 : 0), starDur = () => STAR_MIN[P().starLv - 1] * 60000 * (P().skin.star === 'sun' ? 1.5 : 1), starCool = () => STAR_CD_MIN * 60000 * (P().skin.star === 'moon' ? .7 : 1);
const buffOn = () => P().starLv > 0 && Date.now() < P().buffEnd;
const buffPct = () => buffOn() ? P().buffPct || STAR_PCT[P().starLv - 1] : 0;
// calcBonus 會呼叫（離線收益不算祝福）
function applyPets(B) { if (!potionPause && buffOn()) B.value *= 1 + buffPct(); }

// ====== 造型 ======
const PET_SKINS = {
  shell: {
    normal:  { name: '白貝殼',   cost: 0,    a: '#f6eee2', b: '#e6d8c4', rim: '#cdb89a', in: '#f0b8c0', pearl: '#ffffff', glow: '#fff4e0' },
    sakura:  { name: '櫻粉貝',   cost: 300,  a: '#ffd8e6', b: '#f6a8c4', rim: '#e07a9e', in: '#ffe8f0', pearl: '#fff4f8', glow: '#ffc8dc' },
    sea:     { name: '海藍貝',   cost: 600,  a: '#b0e0fa', b: '#6ab4ea', rim: '#3a82c4', in: '#d8f4ff', pearl: '#f0fcff', glow: '#a8e4ff' },
    gold:    { name: '金珍珠貝', cost: 1500, a: '#ffe680', b: '#f0b830', rim: '#b8820c', in: '#fff4c0', pearl: '#fff8d8', glow: '#ffe070', sparkle: true },
    rainbow: { name: '彩虹貝',   cost: 3000, a: '#ffffff', b: '#ffffff', rim: '#c8b8e8', in: '#fff0fa', pearl: '#ffffff', glow: '#ffe0f8', rainbow: true, sparkle: true },
    galaxy:  { name: '星河貝',   cost: 6000, a: '#4a38a8', b: '#2a1c78', rim: '#8a70e8', in: '#7a60d0', pearl: '#e8e0ff', glow: '#a890ff', stars: true, sparkle: true },
    // 藏寶圖寶箱的隱藏造型：除了更華麗，還有小本領
    twin:    { name: '雙子珍珠貝', hidden: true, desc: '一次吐出兩顆珍珠，珍珠價值 ×1.5', a: '#d8f0ff', b: '#a8d0f0', rim: '#6a98c8', in: '#f0f8ff', pearl: '#ffffff', glow: '#c8e8ff', sparkle: true, twin: true },
    royal:   { name: '龍宮御貝',   hidden: true, desc: '吐珍珠的間隔縮短 25%', a: '#7affd8', b: '#2ab898', rim: '#e8b830', in: '#d8fff0', pearl: '#fff4c0', glow: '#80ffe0', sparkle: true },
    prism:   { name: '稜光貝',     hidden: true, desc: '有 15% 機會吐出 3 倍價值的珍珠', a: '#fff0d8', b: '#ffd0f0', rim: '#c8a0ff', in: '#fff8ff', pearl: '#ffffff', glow: '#ffe8ff', rainbow: true, sparkle: true },
  },
  star: {
    normal:  { name: '橘紅海星', cost: 0,    a: '#ff9a68', b: '#e8663c', dot: '#ffd0a8', glow: '#ffc890' },
    pastel:  { name: '粉彩海星', cost: 300,  a: '#ffd0e4', b: '#ff9ec8', dot: '#ffffff', glow: '#ffc8e0' },
    gold:    { name: '金黃海星', cost: 600,  a: '#ffe880', b: '#f2b832', dot: '#fff8d0', glow: '#ffe070', sparkle: true },
    crystal: { name: '水晶海星', cost: 1500, a: '#d8f4ff', b: '#88cdf2', dot: '#ffffff', glow: '#bce8ff', sparkle: true },
    rainbow: { name: '彩虹海星', cost: 3000, a: '#ffffff', b: '#ffffff', dot: '#ffffff', glow: '#ffe0f8', rainbow: true, sparkle: true },
    galaxy:  { name: '星空海星', cost: 6000, a: '#6a52d0', b: '#3a2a90', dot: '#ffe8a0', glow: '#a890ff', stars: true, sparkle: true },
    sun:     { name: '太陽海星', hidden: true, desc: '祝福的持續時間 ×1.5', a: '#fff070', b: '#ffa020', dot: '#fff8c8', glow: '#ffd860', sparkle: true },
    moon:    { name: '月亮海星', hidden: true, desc: '祝福的冷卻時間縮短 30%', a: '#e8e8ff', b: '#a8b0e8', dot: '#ffffff', glow: '#c8d0ff', stars: true, sparkle: true },
    comet:   { name: '彗星海星', hidden: true, desc: '祝福的加成再多 +8%', a: '#a0f0ff', b: '#4a90ff', dot: '#ffffff', glow: '#80d0ff', stars: true, sparkle: true },
  },
};
const petSkin = kind => PET_SKINS[kind][P().skin[kind]] || PET_SKINS[kind].normal;

// ====== 畫小貝殼 ======
const RAINBOW7 = ['#ff9ab8', '#ffc890', '#fff0a0', '#a8f0b8', '#a0d8ff', '#c8a8ff', '#ffb0e0'];
function petShellFan(c, hy, R, sy, sk, k0) {
  for (let k = 0; k < 7; k++) {
    const a0 = -Math.PI * .94 + k * Math.PI * .88 / 7, a1 = a0 + Math.PI * .88 / 7;
    polyFill(c, [[0, hy], [Math.cos(a0) * R, hy + Math.sin(a0) * R * sy], [Math.cos(a1) * R, hy + Math.sin(a1) * R * sy]], sk.rainbow ? RAINBOW7[(k + k0) % 7] : (k + k0) % 2 ? sk.a : sk.b);
  }
  c.strokeStyle = sk.rim; c.lineWidth = Math.max(1.5, R * .06); c.lineJoin = 'round'; c.beginPath(); c.ellipse(0, hy, R, R * sy, 0, -Math.PI * .94, -Math.PI * .06); c.stroke(); // 外框，在沙地上才看得清楚
}
function drawShellPet(c, x, y, s, sk, ready, tm) {
  const R = s * .52, hy = s * .26, bob = ready ? Math.sin(tm * 4) * 1.5 : 0;
  c.save(); c.translate(x, y);
  if (ready) halo(c, 0, -s * .12, s * (1.05 + .1 * Math.sin(tm * 4)), sk.glow, .75);
  if (ready) {
    petShellFan(c, hy, R, 1.05, sk, 1);   // 後面的殼蓋（顏色錯開一格，和前面的下殼分得出來）
    c.fillStyle = sk.in; c.beginPath(); c.ellipse(0, hy - s * .1, R * .78, s * .2, 0, Math.PI, 0); c.fill();
    for (const px of sk.twin ? [-s * .14, s * .14] : [0]) {
      const py = hy - s * .26 + bob; halo(c, px, py, s * .34, sk.glow, .9);
      const g = c.createRadialGradient(px - s * .04, py - s * .04, 1, px, py, s * .15); g.addColorStop(0, '#ffffff'); g.addColorStop(1, sk.pearl); c.fillStyle = g; circle(c, px, py, s * (sk.twin ? .1 : .13)); c.fill();
    }
    petShellFan(c, hy, R, .5, sk, 0);                                                      // 前面的下殼
  } else petShellFan(c, hy, R, .95, sk, 0);
  c.strokeStyle = sk.rim; c.lineWidth = Math.max(1, s * .03); c.lineCap = 'round'; c.beginPath(); c.moveTo(-R * .94, hy); c.lineTo(R * .94, hy); c.stroke();
  polyFill(c, [[-s * .1, hy + s * .08], [s * .1, hy + s * .08], [0, hy - s * .04]], sk.rim);
  if (sk.stars) for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(255,255,230,${.4 + .6 * Math.abs(Math.sin(tm * 2 + i * 1.7))})`; circle(c, (i - 2) * R * .38, hy - R * (.35 + (i % 2) * .22), 1.6); c.fill(); }
  if (sk.sparkle) for (let i = 0; i < 2; i++) { const q = Math.abs(Math.sin(tm * 2.2 + i * 2)); c.fillStyle = `rgba(255,255,255,${q})`; star4(c, (i ? .5 : -.45) * R, -R * (.5 + i * .25), 2.5 + 3 * q); }
  c.restore();
}
// ====== 畫小海星 ======
function drawStarPet(c, x, y, s, sk, mode, tm) { // mode：'ready' 可以點、'buff' 祝福中、'cool' 冷卻中
  const R = s * .5, r = R * .46, wob = mode === 'ready' ? Math.sin(tm * 3) * .12 : Math.sin(tm * 1.1) * .04;
  c.save(); c.translate(x, y); c.rotate(wob);
  if (mode !== 'cool') halo(c, 0, 0, s * (mode === 'ready' ? 1.2 : 1.05) + 4 * Math.sin(tm * 4), mode === 'buff' ? '#ffe070' : sk.glow, mode === 'ready' ? .85 : .6);
  if (mode === 'cool') c.globalAlpha = .62;
  const P2 = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; P2.push([Math.cos(a) * q, Math.sin(a) * q]); }
  for (let i = 0; i < 10; i += 2) {
    const col = sk.rainbow ? RAINBOW7[(i / 2 * 1.4 | 0) % 7] : sk.a, col2 = sk.rainbow ? RAINBOW7[((i / 2 * 1.4 | 0) + 3) % 7] : sk.b;
    polyFill(c, [[0, 0], P2[i], P2[(i + 1) % 10]], col); polyFill(c, [[0, 0], P2[i], P2[(i + 9) % 10]], col2);
    c.fillStyle = sk.dot; circle(c, Math.cos(-Math.PI / 2 + i * Math.PI / 5) * R * .62, Math.sin(-Math.PI / 2 + i * Math.PI / 5) * R * .62, s * .035); c.fill();
  }
  c.fillStyle = '#3a2430'; circle(c, -s * .09, -s * .04, s * .045); c.fill(); circle(c, s * .09, -s * .04, s * .045); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.9)'; circle(c, -s * .1, -s * .055, s * .016); c.fill(); circle(c, s * .08, -s * .055, s * .016); c.fill();
  c.fillStyle = 'rgba(255,120,150,0.55)'; circle(c, -s * .16, s * .04, s * .035); c.fill(); circle(c, s * .16, s * .04, s * .035); c.fill();
  c.strokeStyle = '#3a2430'; c.lineWidth = Math.max(1, s * .02); c.beginPath(); c.arc(0, s * .02, s * .05, .2, Math.PI - .2); c.stroke();
  if (sk.stars) for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(255,250,210,${.4 + .6 * Math.abs(Math.sin(tm * 2 + i * 1.9))})`; circle(c, Math.cos(i * 1.256) * R * .75, Math.sin(i * 1.256) * R * .75, 1.6); c.fill(); }
  c.globalAlpha = 1;
  if (sk.sparkle && mode !== 'cool') for (let i = 0; i < 2; i++) { const q = Math.abs(Math.sin(tm * 2.4 + i * 2.2)); c.fillStyle = `rgba(255,255,255,${q})`; star4(c, (i ? .6 : -.55) * R, (i ? -.4 : .3) * R, 2.5 + 3 * q); }
  c.restore();
}

// ====== 畫面上的位置、畫法與點擊 ======
const SHELL_SIZE = 84, STAR_SIZE = 60;
const shellPos = () => ({ x: clamp(W * .08, 56, 96), y: H - 54 });   // 左下角的沙地
const starPos = () => ({ x: 36, y: H * .46 });                        // 左邊的玻璃上（右邊有按鈕）
const shellReady = () => P().shellLv > 0 && Date.now() >= P().shellAt;
const starReady = () => P().starLv > 0 && Date.now() >= P().starCd;
function drawPets() {
  if (POP.on || octoBusy()) return;
  const p = P();
  if (p.shellLv) { const q = shellPos(), rd = shellReady(); drawShellPet(ctx, q.x, q.y - (rd ? Math.abs(Math.sin(T * 3)) * 6 : 0), SHELL_SIZE, petSkin('shell'), rd, T); if (rd) bangMark(q.x + 34, q.y - 58); }
  if (p.starLv) { const q = starPos(), rd = starReady(); drawStarPet(ctx, q.x, q.y - (rd ? Math.abs(Math.sin(T * 3)) * 6 : 0), STAR_SIZE, petSkin('star'), rd ? 'ready' : buffOn() ? 'buff' : 'cool', T); if (rd) bangMark(q.x + 22, q.y - 36); }
}
// 可以領的時候，旁邊冒一個小小的驚嘆號
function bangMark(x, y) {
  const c = ctx, b = Math.sin(T * 6) * 2; c.fillStyle = '#ff5a5a'; circle(c, x, y + b, 9); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = 1.5; circle(c, x, y + b, 9); c.stroke();
  c.fillStyle = '#fff'; c.fillRect(x - 1.3, y + b - 5, 2.6, 6); c.fillRect(x - 1.3, y + b + 2.5, 2.6, 2.6);
}
// 點到寵物就處理，回傳 true 代表這一下被寵物接走了（不會再投飼料）
function petTap(p) {
  const pt = P();
  if (pt.shellLv && !octoBusy()) {
    const q = shellPos();
    if (Math.abs(p.x - q.x) < 52 && Math.abs(p.y - q.y) < 52) {
      if (!shellReady()) { toast(`🦪 小貝殼還在準備珍珠，約 ${fmtDur(Math.ceil((pt.shellAt - Date.now()) / 1000))} 後`); return true; }
      let v = shellValue(); if (P().skin.shell === 'prism' && Math.random() < .15) { v *= 3; floatText(q.x, q.y - 70, '✨ 3 倍珍珠！', '#ffe8ff'); }
      state.coins += v; state.earned += v; bumpPill(); pt.shellAt = Date.now() + shellInterval();
      floatText(q.x + 30, q.y - 40, `🦪 +${fmt(v)}`, '#fff6c8');
      for (let i = 0; i < 8; i++) particles.push({ x: q.x + rand(-26, 26), y: q.y - rand(10, 40), vy: -rand(30, 70), life: 1.2, icon: i % 2 ? '✨' : '🤍' });
      return true;
    }
  }
  if (pt.starLv && !octoBusy()) {
    const q = starPos();
    if (Math.hypot(p.x - q.x, p.y - q.y) < 44) {
      if (!starReady()) { toast(buffOn() ? `🌟 祝福進行中：寶物價值 +${Math.round(buffPct() * 100)}%，還剩 ${fmtDur(Math.ceil((pt.buffEnd - Date.now()) / 1000))}` : `⭐ 小海星還在休息，約 ${fmtDur(Math.ceil((pt.starCd - Date.now()) / 1000))} 後`); return true; }
      pt.buffPct = starPct(); pt.buffEnd = Date.now() + starDur(); pt.starCd = Date.now() + starCool(); calcBonus(); petTick();
      toast(`🌟 小海星的祝福！寶物價值 +${Math.round(starPct() * 100)}%，持續 ${Math.round(starDur() / 60000 * 10) / 10} 分鐘`);
      for (let i = 0; i < 12; i++) particles.push({ x: q.x + rand(-30, 40), y: q.y + rand(-40, 30), vy: -rand(20, 60), life: 1.4, icon: i % 2 ? '⭐' : '✨' });
      return true;
    }
  }
  return false;
}
// 每秒：更新左上角的祝福倒數；祝福開始或結束時重算加成
let buffWas = false;
function petTick() {
  const on = buffOn(), pill = $('#blessPill');
  if (on !== buffWas) { buffWas = on; calcBonus(); if (!on && P().starLv) toast('⭐ 小海星的祝福結束了，冷卻好了再點牠一次'); }
  pill.hidden = !on; if (on) pill.textContent = `⭐祝福 +${Math.round(buffPct() * 100)}% ${mmss(P().buffEnd - Date.now())}`;
  if (menuOpen && tab === 'pets' && (T | 0) % 2 === 0) renderTab();
}

// ====== 寵物頁 ======
const skinPrevs = {};
function petPrev(kind, id) {
  const key = kind + id; if (skinPrevs[key]) return skinPrevs[key];
  const cv = document.createElement('canvas'); cv.width = 132; cv.height = 88; const c = cv.getContext('2d'), sk = PET_SKINS[kind][id];
  if (kind === 'shell') drawShellPet(c, 66, 52, 70, sk, true, 1); else drawStarPet(c, 66, 46, 66, sk, 'ready', 1);
  return skinPrevs[key] = cv.toDataURL();
}
function snailCardHtml() {
  const lv = state.snailLv;
  return `<div class="card" style="flex-direction:column;align-items:stretch"><div class="row"><div class="ico">🐌</div><div class="info"><b>撿寶蝸牛 Lv.${lv}</b><small>${lv ? '自動撿沙地上的寶物，等級越高越厲害' : '幫你自動撿沙地上的寶物，升級還會學會新本領'}</small></div>
    ${lv < SNAIL_MAX ? costBtn('buySnail', '', snailCost(lv), lv ? '升級' : '購買') : '<button disabled>MAX</button>'}</div>
    <div style="font-size:14px;line-height:1.7;margin-top:4px">${SNAIL_SKILLS.map(([n, d], i) => `<div style="${i < lv ? '' : 'color:var(--muted)'}">${i < lv ? '✅' : '🔒'} Lv.${i + 1} <b>${n}</b>：${d}</div>`).join('')}</div></div>`;
}
function petCardHtml(kind) {
  const p = P(), lv = p[kind + 'Lv'], isShell = kind === 'shell', icon = isShell ? '🦪' : '⭐', name = isShell ? '小貝殼' : '小海星';
  const desc = l => isShell ? `每 ${SHELL_MIN[l - 1]} 分鐘吐一顆珍珠，價值 ${SHELL_SEC[l - 1]} 秒收入` : `點一下：寶物價值 +${Math.round(STAR_PCT[l - 1] * 100)}%，持續 ${STAR_MIN[l - 1]} 分鐘（冷卻 ${STAR_CD_MIN} 分鐘）`;
  let status = '';
  if (lv) status = isShell ? (shellReady() ? '<small style="color:var(--good)">🦪 珍珠準備好了！到水族箱點牠</small>' : `<small>下一顆珍珠：約 ${fmtDur(Math.ceil((p.shellAt - Date.now()) / 1000))} 後</small>`)
    : (starReady() ? '<small style="color:var(--good)">⭐ 可以點了！到水族箱點牠，獲得祝福</small>' : buffOn() ? `<small style="color:var(--good)">祝福中，還剩 ${fmtDur(Math.ceil((p.buffEnd - Date.now()) / 1000))}</small>` : `<small>休息中，約 ${fmtDur(Math.ceil((p.starCd - Date.now()) / 1000))} 後可以再點</small>`);
  return `<div class="card"><div class="ico">${icon}</div><div class="info"><b>${name} Lv.${lv}</b><small>${lv ? desc(lv) : desc(1)}</small>${lv && lv < PET_MAX ? `<small>下一級：${desc(lv + 1)}</small>` : ''}${status}
    <small style="color:var(--muted)">${isShell ? '住在畫面左下角的沙地，珍珠放著不會消失' : '貼在畫面左邊的玻璃上，會在所有魚的前面'}</small></div>
    ${lv < PET_MAX ? costBtn('buyPet', kind, petCost(lv), lv ? '升級' : '購買') : '<button disabled>MAX</button>'}</div>`;
}
function renderPets() {
  let h = snailCardHtml() + petCardHtml('shell') + petCardHtml('star');
  h += sortRow();
  h += `<h4>🐌 蝸牛造型</h4>${state.snailLv ? '' : '<p class="hint">先買撿寶蝸牛，才看得到造型喔。</p>'}${renderSnailSkins()}`;
  for (const kind of ['shell', 'star']) {
    h += `<h4>${kind === 'shell' ? '🦪 小貝殼造型' : '⭐ 小海星造型'}</h4>`;
    const items = [], p = P();
    for (const id in PET_SKINS[kind]) {
      const k = PET_SKINS[kind][id], own = id === 'normal' || p.own[kind].includes(id), on = p.skin[kind] === id;
      if (k.hidden && !own) continue; // 藏寶圖寶箱的隱藏造型，還沒拿到就先不顯示
      items.push({ k: k.cost, html: `<div class="card ${on ? 'sel' : ''}"><img src="${petPrev(kind, id)}" alt="" style="width:66px;height:44px;object-fit:contain"><div class="info"><b>${k.name}</b><small>${k.hidden ? `🗺️ 藏寶圖專屬・${k.desc}` : id === 'normal' ? '預設造型' : '只換外觀'}</small></div>
        ${on ? '<button class="on" disabled>使用中</button>' : own ? `<button data-act="usePetSkin" data-arg="${kind}:${id}">使用</button>` : costBtn('buyPetSkin', `${kind}:${id}`, k.cost, '兌換', '', true)}</div>` });
    }
    h += sortItems(items);
  }
  return h;
}
Object.assign(ACTIONS, {
  buyPet(kind) {
    const p = P(), key = kind + 'Lv', lv = p[key]; if (lv >= PET_MAX || !pay(petCost(lv))) return;
    p[key] = lv + 1;
    if (kind === 'shell') { p.shellAt = lv ? Math.min(p.shellAt, Date.now() + shellInterval()) : Date.now() + shellInterval(); toast(lv ? `🦪 小貝殼 Lv.${lv + 1}：每 ${SHELL_MIN[lv]} 分鐘一顆珍珠` : '🦪 小貝殼住進來了！牠在畫面左下角，珍珠好了會張開殼'); }
    else { if (!lv) p.starCd = Date.now() + 60000; toast(lv ? `⭐ 小海星 Lv.${lv + 1}：祝福 +${Math.round(STAR_PCT[lv] * 100)}%` : '⭐ 小海星來了！牠貼在畫面左邊的玻璃上，一分鐘後可以點牠祈福'); }
    calcBonus();
  },
  buyPetSkin(arg) {
    const [kind, id] = arg.split(':'), p = P(), sk = PET_SKINS[kind] && PET_SKINS[kind][id]; if (!sk || p.own[kind].includes(id) || !pay(sk.cost, true)) return;
    p.own[kind].push(id); ACTIONS.usePetSkin(arg);
  },
  usePetSkin(arg) { const [kind, id] = arg.split(':'); P().skin[kind] = id; toast(`${kind === 'shell' ? '🦪' : '⭐'} 換成「${PET_SKINS[kind][id].name}」`); },
});
