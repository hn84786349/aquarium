// 藏寶圖（map.js）：撿藏寶圖碎片 → 集滿 15 片開寶箱 → 得到隱藏造型、專屬背景與造景、小帽子、相框、稀有色券
// 碎片掉在水族箱裡（又大又亮、一定要自己點才撿得到，蝸牛不會撿，掉了不會消失，最多同時 3 片）；
// 另外每日任務、漂流瓶、海龜訂單、猜杯子、每日禮物也會送碎片。
const MAP_NEED = 15;
const M = () => state.map || (state.map = { pieces: 0, chests: 0, pity: 0, tickets: 0, shinyNext: {}, snailN: 0, frame: '', hats: [], frames: [] });
const mapDrops = () => state.mapDrops || (state.mapDrops = []);
let mapT = rand(240, 420);   // 開著遊戲大約 4～7 分鐘掉第一片，之後每 8～14 分鐘一片

// ====== 碎片 ======
function addPieces(n, why, x, y) {
  const m = M(); m.pieces += n; mapPill();
  toast(`🗺️ 藏寶圖碎片 +${n}${why ? `（${why}）` : ''}　${Math.min(m.pieces, MAP_NEED)}/${MAP_NEED}${m.pieces >= MAP_NEED ? '　寶箱可以開了！' : ''}`);
  if (x != null) { floatText(x, y - 34, `🗺️ +${n}`, '#ffe28a'); for (let i = 0; i < 10; i++) particles.push({ x: x + rand(-30, 30), y: y - rand(0, 40), vy: -rand(30, 80), life: 1.4, icon: i % 2 ? '🗺️' : '✨' }); }
  const el = $('#mapPill'); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
}
function mapPill() {
  const m = M(), el = $('#mapPill'); el.hidden = !(m.pieces > 0 || m.chests > 0);
  el.textContent = m.pieces >= MAP_NEED ? '🗺️ 開寶箱！' : `🗺️ ${m.pieces}/${MAP_NEED}`;
  el.classList.toggle('full', m.pieces >= MAP_NEED);
}
function spawnMapDrop() {
  mapDrops().push({ x: rand(W * .18, W * .82), y: TOP - 10, vy: 0, fy: rand(FLOOR + 14, FLOOR + 36), landed: false, seed: rand(0, 6) });
  toast('🗺️ 掉下一片藏寶圖碎片了！它在發光，快去點一下撿起來');
}
function updateMap(dt) {
  if (hideAll()) return;
  const D = mapDrops();
  for (const d of D) if (!d.landed) { d.vy = Math.min(120, d.vy + 90 * dt); d.y += d.vy * dt; if (d.y >= d.fy) { d.y = d.fy; d.landed = true; for (let k = 0; k < 8; k++) particles.push({ x: d.x + rand(-24, 24), y: d.y - rand(0, 20), vy: -rand(25, 60), life: 1.1, icon: '✨' }); } }
  mapT -= dt; if (mapT <= 0 && !document.hidden) { mapT = rand(480, 840); if (D.length < 3) spawnMapDrop(); }
}
function mapTick() { mapPill(); if ((state.mapDrops || []).length) for (const d of state.mapDrops) { d.x = clamp(d.x, 30, W - 30); } }
// 點到碎片就撿起來
function mapTap(p) {
  const D = mapDrops();
  for (let i = 0; i < D.length; i++) { const d = D[i]; if (Math.hypot(d.x - p.x, d.y - 8 - p.y) < 54) { D.splice(i, 1); addPieces(1, '', d.x, d.y); return true; } }
  return false;
}
// 又大又亮的碎片：一小張泛黃的藏寶圖、紅色的 X、往上的金色光柱、閃爍的光圈和旋轉的小星星
function drawMapPiece(c, x, y, s, tm, seed) {
  const bob = Math.sin(tm * 2.4 + seed) * 3, pulse = .5 + .5 * Math.sin(tm * 4 + seed);
  const g = c.createLinearGradient(x, y - 190, x, y); g.addColorStop(0, 'rgba(255,224,120,0)'); g.addColorStop(1, `rgba(255,224,120,${.45 + .2 * pulse})`); c.fillStyle = g; c.fillRect(x - 17, y - 190, 34, 190);
  halo(c, x, y - 8 + bob, s * (1.15 + .15 * pulse), '#ffd860', .85);
  c.save(); c.translate(x, y - 10 + bob); c.rotate(Math.sin(tm * 1.6 + seed) * .14);
  const h = s * .5, pts = [[-h, -h * .9], [-h * .2, -h * 1.0], [0, -h * 1.15], [h * .25, -h], [h, -h * .85], [h * .92, -h * .1], [h * 1.1, h * .1], [h * .95, h * .85], [h * .1, h], [-h * .3, h * .9], [-h, h * .8], [-h * .9, 0]];
  polyFill(c, pts.map(([a, b]) => [a + 2, b + 3]), 'rgba(90,50,10,0.35)');
  polyFill(c, pts, '#f3dca0'); polyFill(c, [[-h, -h * .9], [h, -h * .85], [h * .92, -h * .1], [-h * .9, 0]], '#f9e8b8');
  c.strokeStyle = '#a8742a'; c.lineWidth = 2.5; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.stroke();
  c.strokeStyle = 'rgba(160,110,40,0.55)'; c.lineWidth = 1.4; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(-h * .7, h * .5); c.quadraticCurveTo(-h * .1, -h * .1, h * .3, h * .15); c.quadraticCurveTo(h * .5, h * .3, h * .55, -h * .3); c.stroke(); c.setLineDash([]);
  c.strokeStyle = '#e03a3a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(h * .32, -h * .5); c.lineTo(h * .78, -h * .05); c.moveTo(h * .78, -h * .5); c.lineTo(h * .32, -h * .05); c.stroke();
  c.restore();
  for (let i = 0; i < 4; i++) { const a = tm * 1.6 + i * 1.57 + seed, q = Math.abs(Math.sin(tm * 3 + i * 1.9)); c.fillStyle = `rgba(255,252,220,${.5 + .5 * q})`; star4(c, x + Math.cos(a) * s * .75, y - 10 + Math.sin(a) * s * .5, 4 + 4 * q); }
}
function drawMapDrops() {
  if (hideAll() || !state.mapDrops) return;
  for (const d of state.mapDrops) drawMapPiece(ctx, d.x, d.y, 62, T, d.seed);
}

// ====== 寶箱 ======
const CHEST_BONUS = () => ({ coins: rewardCoins(900), stars: rewardStars() * 3 });
// 把目前還沒拿到的獎勵整理成一份份清單
function chestItems() {
  const items = { pskin: [], scene: [], bg: [], hat: [], frame: [] };
  for (const kind of ['shell', 'star']) for (const id in PET_SKINS[kind]) { const s = PET_SKINS[kind][id]; if (s.hidden && !P().own[kind].includes(id)) items.pskin.push({ cat: 'pskin', pet: kind, id, name: s.name, icon: kind === 'shell' ? '🦪' : '⭐', desc: s.desc, img: petPrev(kind, id), give() { P().own[kind].push(id); ACTIONS.usePetSkin(kind + ':' + id); } }); }
  for (const id in SNAIL_SKINS) { const s = SNAIL_SKINS[id]; if (s.hidden && !(state.ownedSkins || []).includes(id)) items.pskin.push({ cat: 'pskin', pet: 'snail', id, name: s.name.split(' ')[1], icon: '🐌', desc: s.desc, img: snailPrev(id), give() { (state.ownedSkins || (state.ownedSkins = [])).push(id); ACTIONS.useSkin(id); } }); }
  for (const p of SCENE) { const st = state.scene[p.id]; if (st.lv >= 5 && (st.x || 0) < 2) { const nx = (st.x || 0) + 1, lv = 5 + nx; items.scene.push({ cat: 'scene', id: p.id, name: p.lv[lv - 1], icon: p.icon, desc: `${p.name}的第 ${lv} 級外觀，${sceneEff(p, lv)}`, img: sceneThumb(p, lv), give() { st.x = nx; st.look = lv; sceneT = -1; calcBonus(); } }); } }
  for (const b of BGS) if (b.map && !state.ownedBg.includes(b.id)) items.bg.push({ cat: 'bg', id: b.id, name: b.name, icon: '🌊', desc: `寶物價值 +${Math.round(b.bonus * 100)}%（比商店最高的背景還高）`, swatch: b, give() { state.ownedBg.push(b.id); ACTIONS.useBg(b.id); } });
  for (const id in HATS) if (!M().hats.includes(id)) items.hat.push({ cat: 'hat', id, name: HATS[id].name, icon: HATS[id].icon, desc: '在「查看」點一隻魚，就能替牠戴上', img: hatPreview(id), give() { M().hats.push(id); } });
  for (const id in FRAMES) if (!M().frames.includes(id)) items.frame.push({ cat: 'frame', id, name: FRAMES[id].name, icon: FRAMES[id].icon, desc: '拍照的時候可以選用', img: framePreview(id), give() { M().frames.push(id); M().frame = id; } });
  return items;
}
const CHEST_W = { pskin: 20, scene: 24, bg: 7, hat: 22, frame: 12 };
function rollChest() {
  const m = M(), items = chestItems(); m.pity++;
  const tk = m.pity >= 10 || Math.random() < .06;                 // 稀有色券：6% 機率，連續 10 個箱子沒出就保證出一張
  if (tk) { m.pity = 0; return { cat: 'ticket', name: '稀有色券', icon: '🎫', desc: '選一種魚，下一隻出生的就是稀有色', give() { m.tickets++; } }; }
  const cats = Object.keys(CHEST_W).filter(k => items[k].length); let tot = cats.reduce((a, k) => a + CHEST_W[k], 0);
  if (!cats.length) return { cat: 'all', name: '大禮包', icon: '🎁', desc: '所有的專屬獎勵你都拿到了！送你一大筆金幣和星星', give() { const b = CHEST_BONUS(); state.coins += b.coins * 3; state.earned += b.coins * 3; state.stars += b.stars * 3; state.starEarned += b.stars * 3; } };
  let r = Math.random() * tot, cat = cats[0]; for (const k of cats) { if ((r -= CHEST_W[k]) <= 0) { cat = k; break; } }
  const list = items[cat]; return list[Math.floor(Math.random() * list.length)];
}
let chestBusy = false;
async function openChest() {
  const m = M(); if (m.pieces < MAP_NEED || chestBusy) return; chestBusy = true;
  m.pieces -= MAP_NEED; m.chests++; mapPill();
  const r = rollChest(); r.give(); const b = CHEST_BONUS(); state.coins += b.coins; state.earned += b.coins; state.stars += b.stars; state.starEarned += b.stars; save(); calcBonus();
  const box = $('#chestBox'), st = $('#chestStage'); box.hidden = false; $('#chestOk').hidden = true;
  st.innerHTML = '<div class="chestIcon shake">🎁</div><p>寶箱搖啊搖……</p>';
  await new Promise(res => setTimeout(res, 1500));
  const pic = r.img ? `<img class="chestImg" src="${r.img}" alt="">` : r.swatch ? `<div class="swatch chestImg" style="width:130px;height:84px;background:linear-gradient(${r.swatch.top},${r.swatch.bot} 75%,${r.swatch.sand[0]} 76%)"></div>` : `<div class="chestIcon">${r.icon}</div>`;
  st.innerHTML = `<div class="reveal"><div class="newTag">✨ 新獲得 ✨</div>${pic}<h3>${r.icon} ${r.name}</h3><p>${r.desc}</p><p class="small">另外送你 💰${fmt(b.coins)}　⭐${fmt(b.stars)}</p></div>`;
  $('#chestOk').hidden = false; $('#chestOk').onclick = () => { box.hidden = true; chestBusy = false; if (menuOpen && tab === 'map') renderTab(); };
  for (let i = 0; i < 16; i++) particles.push({ x: W / 2 + rand(-200, 200), y: H * .4 + rand(-80, 80), vy: -rand(20, 70), life: 1.8, icon: i % 2 ? '✨' : '⭐' });
}

// ====== 稀有色券 ======
const mapShiny = spId => { const n = M().shinyNext; if (n[spId]) { delete n[spId]; return true; } return false; };
async function useTicket() {
  const m = M(); if (m.tickets < 1) return;
  const have = SPECIES.filter(sp => state.fish.some(f => f.sp === sp.id) && !m.shinyNext[sp.id]);
  if (!have.length) return toast('水族箱裡還沒有魚可以選喔');
  const id = await pickFrom('🎫 選一種魚', have.map(sp => ({ id: sp.id, html: `<img src="${PREV[sp.id]}" alt="" style="width:66px;height:40px"><span>${sp.name}　目前 ${state.fish.filter(f => f.sp === sp.id).length} 隻</span>` })), '下一隻出生的這種魚，一定是稀有色（金色或白色）！');
  if (!id) return; m.tickets--; m.shinyNext[id] = true; save();
  toast(`🎫 已指定「${SP[id].name}」，下一隻出生的就是稀有色！`); if (menuOpen && tab === 'map') renderTab();
}
// 通用的選擇視窗：回傳選到的 id，按關閉回傳 null
function pickFrom(title, rows, note = '') {
  return new Promise(res => {
    const box = $('#pickBox'); $('#pickTitle').textContent = title; $('#pickNote').textContent = note; $('#pickNote').hidden = !note;
    $('#pickList').innerHTML = rows.map(r => `<button class="pickRow ${r.on ? 'on' : ''}" data-pick="${r.id}">${r.html}</button>`).join('');
    box.hidden = false;
    const done = v => { box.hidden = true; $('#pickList').onclick = $('#pickClose').onclick = null; res(v); };
    $('#pickList').onclick = e => { const b = e.target.closest('[data-pick]'); if (b) done(b.dataset.pick); }; $('#pickClose').onclick = () => done(null);
  });
}
// 替魚戴帽子
async function pickHat(fid) {
  const f = state.fish.find(x => x.id === fid); if (!f) return; const own = M().hats;
  if (!own.length) return toast('還沒有帽子喔！集滿藏寶圖碎片、打開寶箱就有機會得到');
  const id = await pickFrom(`🎩 替「${f.name}」選帽子`, [{ id: '', html: `<span style="font-size:26px">🚫</span><span>不戴帽子</span>`, on: !f.hat }, ...own.map(h => ({ id: h, html: `<img src="${hatPreview(h)}" alt="" style="width:60px;height:45px"><span>${HATS[h].name}</span>`, on: f.hat === h }))]);
  if (id === null) return; if (id) f.hat = id; else delete f.hat; save(); toast(id ? `🎩 ${f.name}戴上了「${HATS[id].name}」！` : `${f.name}把帽子拿下來了`);
}
async function pickFrame() {
  const own = M().frames; if (!own.length) return toast('還沒有相框喔！打開藏寶圖寶箱就有機會得到');
  const id = await pickFrom('🖼️ 選相框', [{ id: '', html: '<span style="font-size:26px">🚫</span><span>不用相框</span>', on: !M().frame }, ...own.map(fr => ({ id: fr, html: `<img src="${framePreview(fr)}" alt="" style="width:72px;height:48px"><span>${FRAMES[fr].name}</span>`, on: M().frame === fr }))]);
  if (id === null) return; M().frame = id; save(); composePhoto();
}

// ====== 藏寶圖頁（收藏 → 🗺️ 藏寶圖）======
function renderMap() {
  const m = M(), items = chestItems(), have = m.pieces;
  const total = { pskin: 9, scene: SCENE.length * 2, bg: BGS.filter(b => b.map).length, hat: Object.keys(HATS).length, frame: Object.keys(FRAMES).length };
  const got = { pskin: total.pskin - items.pskin.length, scene: SCENE.reduce((a, p) => a + (state.scene[p.id].x || 0), 0), bg: total.bg - items.bg.length, hat: m.hats.length, frame: m.frames.length };
  let h = `<div class="bonus">🗺️ 撿到藏寶圖碎片，集滿 <b>${MAP_NEED}</b> 片就能打開寶箱！<br>碎片會在水族箱裡發光掉下來（點一下撿起來），每日任務、漂流瓶、海龜訂單、猜杯子、每日禮物也會送。</div>`;
  h += `<div class="card" style="flex-direction:column;align-items:stretch"><div class="row"><b style="flex:1">🗺️ 目前 ${Math.min(have, 99)} 片${have >= MAP_NEED ? '　寶箱可以開了！' : `　還差 ${MAP_NEED - have} 片`}</b><small>已開過 ${m.chests} 個寶箱</small></div>
    <div class="mapGrid">${Array.from({ length: MAP_NEED }, (_, i) => `<span class="${i < have ? 'on' : ''}">${i < have ? '🗺️' : '❔'}</span>`).join('')}</div>
    <button class="${have >= MAP_NEED ? 'on' : ''}" style="margin-top:8px" ${have >= MAP_NEED ? '' : 'disabled'} data-act="openChest">🎁 打開寶箱${have >= MAP_NEED * 2 ? `（還有 ${Math.floor(have / MAP_NEED) - 1} 個）` : ''}</button></div>`;
  h += `<h4>🎫 稀有色券</h4><div class="card"><div class="ico">🎫</div><div class="info"><b>稀有色券 ×${m.tickets}</b><small>選一種魚，下一隻出生的這種魚，一定是稀有色。很少見，但寶箱裡每 10 個一定會出一張。</small>
    ${Object.keys(m.shinyNext).length ? `<small style="color:var(--good)">指定中：${Object.keys(m.shinyNext).map(id => SP[id].name).join('、')}</small>` : ''}</div><button ${m.tickets ? 'class="on"' : 'disabled'} data-act="useTicket">使用</button></div>`;
  const sec = (title, cat, arr) => `<h4>${title}　${got[cat]} / ${total[cat]}</h4><div class="mapCol">${arr}</div>`;
  const cell = (ok, img, name) => `<div class="mapItem ${ok ? '' : 'unk'}" title="${ok ? name : '？？？'}">${img}<small>${ok ? name : '？？？'}</small></div>`;
  h += sec('🎨 隱藏造型（蝸牛、貝殼、海星）', 'pskin', [['shell', PET_SKINS.shell], ['star', PET_SKINS.star]].flatMap(([k, o]) => Object.keys(o).filter(id => o[id].hidden).map(id => cell(P().own[k].includes(id), `<img src="${petPrev(k, id)}" alt="">`, o[id].name))).join('') + Object.keys(SNAIL_SKINS).filter(id => SNAIL_SKINS[id].hidden).map(id => cell((state.ownedSkins || []).includes(id), `<img src="${snailPrev(id)}" alt="">`, SNAIL_SKINS[id].name.split(' ')[1])).join(''));
  h += sec('🌊 專屬背景', 'bg', BGS.filter(b => b.map).map(b => cell(state.ownedBg.includes(b.id), `<div class="swatch" style="width:66px;height:44px;background:linear-gradient(${b.top},${b.bot} 75%,${b.sand[0]} 76%)"></div>`, b.name)).join(''));
  h += sec('🏝️ 專屬造景（要先把那件造景升到 Lv5）', 'scene', SCENE.flatMap(p => [1, 2].map(n => cell((state.scene[p.id].x || 0) >= n, `<img src="${sceneThumb(p, 5 + n)}" alt="">`, p.lv[4 + n]))).join(''));
  h += sec('🎩 小帽子（在「查看」點魚，按「🎩 帽子」）', 'hat', Object.keys(HATS).map(id => cell(m.hats.includes(id), `<img src="${hatPreview(id)}" alt="">`, HATS[id].name)).join(''));
  h += sec('🖼️ 拍照相框（拍照時可以選）', 'frame', Object.keys(FRAMES).map(id => cell(m.frames.includes(id), `<img src="${framePreview(id)}" alt="">`, FRAMES[id].name)).join(''));
  return h;
}
Object.assign(ACTIONS, { openChest() { openChest(); }, useTicket() { useTicket(); } });
