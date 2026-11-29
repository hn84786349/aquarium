// 藏寶圖專屬造景（scene-extra.js）：每件造景多 2 個只能從藏寶圖寶箱得到的外觀（第 6、7 級）
// 樣子是第 5 級再加上華麗的變化：第 6 級金色光輝，第 7 級彩虹星彩；功能比第 5 級再高一點（×1.12、×1.25）
// 抽到的造景直接解鎖，之後可以像一般外觀一樣自由切換；功能只算最高的那一個
const SCENE_EX_NAMES = {
  castle: ['黃金城堡', '星辰城堡'], arch: ['黃金拱門', '星辰拱門'], ship: ['黃金沉船', '幽靈星船'], coral: ['黃金珊瑚', '彩虹珊瑚'], starfish: ['黃金海星灘', '星砂海灘'],
  clam: ['黃金硨磲', '星光硨磲'], anemone: ['黃金海葵', '彩虹海葵'], crystal: ['黃金晶簇', '虹光晶簇'], moonshell: ['黃金月貝', '星月貝'], fountain: ['黃金噴泉', '星河噴泉'],
};
const SCENE_EX_MUL = [1.12, 1.25];
for (const p of SCENE) {
  const [hw, h] = p.box[4];
  p.lv.push(...SCENE_EX_NAMES[p.id]);
  p.box.push([hw * 1.05, h * 1.05], [hw * 1.1, h * 1.1]);
  p.per.push(...SCENE_EX_MUL.map(m => Math.round(p.per[4] * m * 100) / 100));
  const base = SCENE_DRAW[p.id];
  SCENE_DRAW[p.id] = (c, lv) => { base(c, Math.min(lv, 5)); if (lv > 5) sceneGlitz(c, p, lv - 5); };
}
// 第 6 級：金色的光暈和閃光；第 7 級：彩虹色的光暈、更多閃光和旋轉的小星星
function sceneGlitz(c, p, tier) {
  const [hw, h] = p.box[4], r = Math.max(hw, h * .6) * 1.05, rnd = mulberry(p.id.length * 17 + tier);
  c.save(); c.globalCompositeOperation = 'lighter';
  const col = tier === 1 ? '#ffd860' : hexOf(hsl(Math.round(T * 4) * 10 % 360, .85, .7));
  halo(c, 0, -h * .5, r * (1.05 + .08 * Math.sin(T * 2)), col, tier === 1 ? .38 : .45);
  c.restore();
  const n = tier === 1 ? 5 : 9;
  for (let i = 0; i < n; i++) {
    const x = (rnd() - .5) * hw * 1.9, y = -rnd() * h, q = Math.abs(Math.sin(T * 2.2 + i * 1.7));
    c.fillStyle = tier === 1 ? `rgba(255,236,150,${.4 + .6 * q})` : `rgba(255,255,255,${.4 + .6 * q})`; star4(c, x, y, (3 + 4 * q) * (tier === 1 ? 1 : 1.2));
  }
  if (tier === 2) { c.save(); c.translate(0, -h - 12); c.rotate(T); c.fillStyle = 'rgba(255,248,200,0.95)'; star4(c, 0, 0, 10); c.rotate(Math.PI / 4); c.fillStyle = 'rgba(255,170,230,0.9)'; star4(c, 0, 0, 7); c.restore(); }
  else { c.fillStyle = 'rgba(255,230,120,0.95)'; star4(c, 0, -h - 8, 7 + 2 * Math.sin(T * 3)); }
}
