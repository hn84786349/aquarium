// 海龜爺爺的每日訂單（order.js）：每天一張，想看看一種圖鑑還沒有的魚
// 訂單的魚價格不會超過「目前一小時的收入」，所以一定買得起；買了就完成，領獎勵
// state.order = { date, kind, sp, n, done, seen }
//   kind 'new'：買一隻圖鑑還沒有的魚；kind 'have'：圖鑑都有了，改成「同時養 n 隻某種魚」
const orderReward = sp => ({ coins: Math.round(sp.price * 1.3), stars: rewardStars() * 2 });
function newOrder() {
  const hour = incomePerSec() * 3600, lim = shopLimit(), r = mulberry((Date.now() / 864e5 | 0) + 31);
  const fresh = SPECIES.filter(sp => sp.tier <= lim && !state.dex.seen[sp.id] && sp.price <= hour);
  let o;
  if (fresh.length) { o = { kind: 'new', sp: fresh[Math.floor(r() * fresh.length)].id, n: 1 }; }
  else {
    // 買得起的魚都看過了：改成「同時養 3 隻」，挑買得起、最貴的前幾種
    const ok = SPECIES.filter(sp => sp.tier <= lim && sp.price * 3 <= hour), pool = ok.length ? ok.slice(-6) : [SPECIES[0]];
    o = { kind: 'have', sp: pool[Math.floor(r() * pool.length)].id, n: 3 };
  }
  state.order = { date: todayStr(), ...o, done: false, seen: false };
  updateGiftDot();
}
const orderDone = o => o.kind === 'new' ? !!state.dex.seen[o.sp] : state.fish.filter(f => f.sp === o.sp).length >= o.n;
// 每秒檢查：換日出新訂單、完成了就發獎勵
function orderTick() {
  if (!state.order || state.order.date !== todayStr()) newOrder();
  const o = state.order; if (o.done || !orderDone(o)) return;
  o.done = true; const rw = orderReward(SP[o.sp]);
  state.mapPieces = (state.mapPieces || 0) + 2; // 藏寶圖碎片（藏寶圖功能做好之後會用到）
  grant(rw.coins, rw.stars, '🐢 海龜爺爺的訂單完成了，爺爺很開心！');
  if (menuOpen && tab === 'daily') renderTab();
}
function orderCardHtml() {
  const o = state.order; if (!o) return '';
  if (!o.seen) { o.seen = true; setTimeout(updateGiftDot, 0); }
  const sp = SP[o.sp], rw = orderReward(sp);
  const text = o.kind === 'new' ? `爺爺想看看「<b>${sp.name}</b>」，聽說你的水族箱裡還沒有。買一隻讓牠看看吧！` : `爺爺想看你同時養 <b>${o.n}</b> 隻「<b>${sp.name}</b>」，一定很熱鬧！`;
  const prog = o.kind === 'have' ? `　目前 ${Math.min(o.n, state.fish.filter(f => f.sp === o.sp).length)} / ${o.n} 隻` : '';
  return `<div class="card ${o.done ? 'sel' : ''}"><img src="${PREV[sp.id]}" alt=""><div class="info"><b>🐢 海龜爺爺的訂單</b><small>${text}</small>
    <small>價格 💰${fmt(sp.price)}${prog}・獎勵 💰${fmt(rw.coins)} ⭐${fmt(rw.stars)}</small>${o.done ? '<small style="color:var(--good)">✅ 完成了！明天爺爺還會再來</small>' : ''}</div>
    ${o.done ? '<button disabled>已完成</button>' : '<button class="on" data-act="orderGo">去商店</button>'}</div>`;
}
Object.assign(ACTIONS, { orderGo() { if (state.order) ACTIONS.seriesGo(state.order.sp); } });
