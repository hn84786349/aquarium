// 小章魚猜杯子（octo.js）：每天一次的小遊戲，三個貝殼蓋住一顆珍珠，換來換去之後猜在哪裡
// 玩的時候跟戳泡泡一樣，先把魚、寶物、寵物等東西都隱藏起來（背後照常運作），畫面乾淨一點
// 一共 3 關，越來越快：猜中拿 3 份獎勵，猜錯也有 1 份安慰獎；3 關全中再多送星星
const OCTO = { on: false, phase: '', t: 0, round: 0, slot: [0, 1, 2], pearl: 0, swaps: [], swap: null, lift: [0, 0, 0], pick: -1, correct: 0, coins: 0, hit: false };
const OCTO_ROUNDS = [{ n: 4, d: .62 }, { n: 6, d: .46 }, { n: 8, d: .34 }];
const octoBusy = () => OCTO.on;
const hideAll = () => POP.on || OCTO.on;                 // 戳泡泡或猜杯子的時候，畫面只留遊戲
const octoPlayed = () => state.octoDate === todayStr();
const octoBase = () => rewardCoins(60);                  // 一份獎勵 ＝ 60 秒收入
const octoSlotX = s => W / 2 + (s - 1) * Math.min(200, W * .22), OCTO_Y = () => H * .62;
function startOcto() {
  if (OCTO.on || POP.on) return;
  Object.assign(OCTO, { on: true, phase: 'intro', t: 0, round: 0, slot: [0, 1, 2], lift: [0, 0, 0], pick: -1, correct: 0, coins: 0, swaps: [], swap: null });
  if (menuOpen) closeMenu(); toggleFood(false);
}
function octoNextRound() {
  OCTO.pearl = Math.floor(Math.random() * 3); OCTO.pick = -1; OCTO.phase = 'show'; OCTO.t = 0; OCTO.swap = null;
  const cfg = OCTO_ROUNDS[OCTO.round]; OCTO.swaps = [];
  for (let i = 0; i < cfg.n; i++) { const a = Math.floor(Math.random() * 3); let b = Math.floor(Math.random() * 3); if (b === a) b = (a + 1 + Math.floor(Math.random() * 2)) % 3; OCTO.swaps.push([a, b]); }
}
function updateOcto(dt) {
  if (!OCTO.on) return;
  OCTO.t += dt; const ph = OCTO.phase, L = OCTO.lift;
  const target = [0, 0, 0];
  if (ph === 'intro') { if (OCTO.t > 1.6) octoNextRound(); }
  else if (ph === 'show') { if (OCTO.t > .35 && OCTO.t < 1.8) target[OCTO.pearl] = 1; if (OCTO.t > 2.2) { OCTO.phase = 'shuffle'; OCTO.t = 0; } }
  else if (ph === 'shuffle') {
    const d = OCTO_ROUNDS[OCTO.round].d;
    if (!OCTO.swap) { if (OCTO.t > .3) { const s = OCTO.swaps.shift(); if (!s) { OCTO.phase = 'guess'; OCTO.t = 0; } else OCTO.swap = { a: s[0], b: s[1], t: 0 }; } }
    else { OCTO.swap.t += dt / d; if (OCTO.swap.t >= 1) { const { a, b } = OCTO.swap, S = OCTO.slot; [S[a], S[b]] = [S[b], S[a]]; OCTO.swap = null; OCTO.t = .3; } }
  } else if (ph === 'result') {
    target[OCTO.pick] = 1; if (OCTO.t > .7) target[OCTO.pearl] = 1;
    if (OCTO.t > 2.3) { if (++OCTO.round >= OCTO_ROUNDS.length) { OCTO.phase = 'end'; octoFinish(); } else octoNextRound(); }
  }
  for (let i = 0; i < 3; i++) L[i] += (target[i] - L[i]) * Math.min(1, dt * 9);
}
// 目前每個貝殼的位置（換位置時畫出弧線）
function octoShellPos(i) {
  let x = octoSlotX(OCTO.slot[i]), y = OCTO_Y(); const sw = OCTO.swap;
  if (sw && (i === sw.a || i === sw.b)) {
    const e = sw.t * sw.t * (3 - 2 * sw.t), other = i === sw.a ? sw.b : sw.a;
    x = octoSlotX(OCTO.slot[i]) + (octoSlotX(OCTO.slot[other]) - octoSlotX(OCTO.slot[i])) * e; y += Math.sin(Math.PI * e) * (i === sw.a ? -46 : 30);
  }
  return [x, y];
}
function octoTap(p) {
  if (p.y > H - 56 && Math.abs(p.x - W / 2) < 90) { octoFinish(true); return; } // 「不玩了」
  if (OCTO.phase !== 'guess') return;
  for (let i = 0; i < 3; i++) {
    const [x, y] = octoShellPos(i); if (Math.abs(p.x - x) < 58 && Math.abs(p.y - y) < 58) {
      OCTO.pick = i; OCTO.hit = i === OCTO.pearl; OCTO.phase = 'result'; OCTO.t = 0;
      const v = octoBase() * (OCTO.hit ? 3 : 1); state.coins += v; state.earned += v; OCTO.coins += v; if (OCTO.hit) OCTO.correct++;
      floatText(x, y - 70, OCTO.hit ? `🎉 猜中了！ +${fmt(v)}` : `😅 差一點… +${fmt(v)}`, OCTO.hit ? '#ffe680' : '#bfe0ff');
      if (OCTO.hit) for (let k = 0; k < 12; k++) particles.push({ x: x + rand(-40, 40), y: y - rand(0, 50), vy: -rand(30, 80), life: 1.4, icon: k % 2 ? '⭐' : '✨' });
      return;
    }
  }
}
async function octoFinish(quit) {
  if (!OCTO.on) return;
  const rounds = OCTO.round + (OCTO.phase === 'result' && OCTO.pick >= 0 ? 1 : 0), all = OCTO.correct === OCTO_ROUNDS.length, stars = all ? rewardStars() * 2 : 0;
  OCTO.on = false; OCTO.phase = '';
  if (quit && !rounds) { toast('🐙 小章魚：沒關係，下次再來玩！'); return; } // 一關都沒玩就離開，不算今天玩過
  state.octoDate = todayStr(); if (stars) { state.stars += stars; state.starEarned += stars; }
  updateGiftDot(); save(); if (menuOpen && tab === 'daily') renderTab();
  await ask(`🐙 猜杯子結束！\n\n猜中 ${OCTO.correct} / ${OCTO_ROUNDS.length} 次\n獲得 💰${fmt(OCTO.coins)}${stars ? `　⭐${stars}（全部猜中的獎勵！）` : ''}\n\n明天小章魚還會再來找你玩喔。`, '好', null);
  if (all) addPieces(2, '猜杯子全中');
}
// ====== 畫面 ======
function drawOctopus(c, x, y, s, happy, tm) {
  const bob = Math.sin(tm * 2) * s * .03; c.save(); c.translate(x, y + bob);
  halo(c, 0, 0, s * 1.3, '#ffd0f4', .45);
  for (let k = 0; k < 8; k++) {
    const bx = (k - 3.5) * s * .15; ribbon(c, [0, 1, 2, 3, 4, 5].map(j => [bx * (1 + j * .12) + Math.sin(tm * 2.2 + k * .9 + j * .8) * s * .05 * j, s * .28 + j * s * .13]), s * .075, k % 2 ? '#c778dc' : '#b560d0', .95);
  }
  const g = c.createLinearGradient(0, -s * .6, 0, s * .3); g.addColorStop(0, '#f0b0f4'); g.addColorStop(1, '#b868d8'); c.fillStyle = g; c.beginPath(); c.ellipse(0, -s * .12, s * .5, s * .5, 0, Math.PI, 0); c.lineTo(s * .5, s * .22); c.quadraticCurveTo(0, s * .38, -s * .5, s * .22); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(-s * .2, -s * .42, s * .13, s * .07, -.5, 0, Math.PI * 2); c.fill();
  for (const sx of [-1, 1]) {
    if (happy) { c.strokeStyle = '#3a1450'; c.lineWidth = s * .035; c.lineCap = 'round'; c.beginPath(); c.arc(sx * s * .2, -s * .02, s * .08, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    else { c.fillStyle = '#fff'; circle(c, sx * s * .2, -s * .02, s * .1); c.fill(); c.fillStyle = '#3a1450'; circle(c, sx * s * .2 + Math.sin(tm) * s * .02, -s * .01, s * .055); c.fill(); }
    c.fillStyle = 'rgba(255,120,170,0.5)'; circle(c, sx * s * .3, s * .08, s * .06); c.fill();
  }
  c.strokeStyle = '#3a1450'; c.lineWidth = s * .03; c.lineCap = 'round'; c.beginPath(); c.arc(0, s * .06, s * .07, .2, Math.PI - .2); c.stroke();
  c.restore();
}
function drawOcto() {
  if (!OCTO.on) return;
  const c = ctx, ph = OCTO.phase; c.fillStyle = 'rgba(8,16,48,0.38)'; c.fillRect(0, 0, W, H);
  drawOctopus(c, W / 2, H * .27, 84, ph === 'result' && OCTO.hit || ph === 'end', T);
  // 珍珠（藏在貝殼下面，貝殼掀起來才看得到）
  const pi = OCTO.pearl, [px, py] = octoShellPos(pi);
  if (OCTO.lift[pi] > .05 && ph !== 'intro') { c.globalAlpha = Math.min(1, OCTO.lift[pi] * 2); halo(c, px, py + 14, 46, '#fff4d0', .9); const gr = c.createRadialGradient(px - 4, py + 10, 1, px, py + 14, 15); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#f0e0ff'); c.fillStyle = gr; circle(c, px, py + 14, 15); c.fill(); c.globalAlpha = 1; }
  const sk = PET_SKINS.shell[P().skin.shell] || PET_SKINS.shell.normal, order = [0, 1, 2].sort((a, b) => octoShellPos(a)[1] - octoShellPos(b)[1]);
  for (const i of order) {
    const [x, y] = octoShellPos(i), glow = ph === 'guess' ? .5 + .5 * Math.sin(T * 4 + i) : 0;
    if (glow) halo(c, x, y - 10, 70, '#fff4c0', .25 * glow + .1);
    drawShellPet(c, x, y - OCTO.lift[i] * 58 + 10, 112, sk, false, T);
  }
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 24px "Noto Sans TC","PingFang TC",sans-serif';
  const say = { intro: '🐙 小章魚想跟你玩「猜杯子」！', show: '看好囉，珍珠在這裡……', shuffle: '換來換去……', guess: '珍珠在哪一個殼裡面？點點看！', result: OCTO.hit ? '🎉 猜中了！好厲害！' : '😅 差一點！珍珠在這裡', end: '' }[ph] || '';
  const title = `🐙 猜杯子　第 ${Math.min(OCTO.round + 1, 3)} / 3 關　猜中 ${OCTO.correct} 次　💰${fmt(OCTO.coins)}`;
  for (const [txt, yy] of [[title, 112], [say, H * .455]]) { c.lineWidth = 6; c.strokeStyle = 'rgba(0,0,0,0.6)'; c.strokeText(txt, W / 2, yy); c.fillStyle = '#fff'; c.fillText(txt, W / 2, yy); }
  c.font = '18px "Noto Sans TC","PingFang TC",sans-serif'; c.lineWidth = 5; c.strokeStyle = 'rgba(0,0,0,0.6)'; c.strokeText('✕ 不玩了', W / 2, H - 28); c.fillStyle = '#d8e4ff'; c.fillText('✕ 不玩了', W / 2, H - 28);
}
function octoCardHtml() {
  const done = octoPlayed();
  return `<div class="card ${done ? 'sel' : ''}"><div class="ico">🐙</div><div class="info"><b>小章魚猜杯子</b>
    <small>${done ? '✅ 今天已經玩過了，明天小章魚還會再來！' : '三個貝殼蓋住一顆珍珠，換來換去之後猜在哪裡。3 關，猜中拿 3 份獎勵，猜錯也有 1 份，全部猜中還送星星！'}</small>
    <small>玩的時候其他東西會先收起來，畫面乾乾淨淨。每天一次。</small></div>
    ${done ? '<button disabled>已玩過</button>' : '<button class="on" data-act="octoStart">玩一次</button>'}</div>`;
}
Object.assign(ACTIONS, { octoStart() { if (POP.on) return toast('先把戳泡泡玩完喔'); startOcto(); } });
