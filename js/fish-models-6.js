// 第 131～150 種魚的外觀設定（fish-models-6.js）
// 一樣用 dreamModel 模板；這批補在魚比較少的系列：冰雪精靈、彩虹夢境、小型魚、鬥魚、錦鯉、星月精靈、寶石與鳳凰、神仙魚、花與自然精靈
const NEW_MODELS_6 = {
  // 冰雪精靈
  frosttetra:    dreamModel({ seed: 653, L: .5, H: .22, c: ['#7ab0e8', '#c8e4ff', '#ffffff'], fin: ['#d8ecff', '#a8d0ff', '#ffffff'], glow: '#c8e4ff', tail: 'fork', pattern: 'band', pc: 'rgba(255,255,255,0.8)', acc: ['snow', 'sparkle'], spark: '#f0f8ff' }),
  iceprincess:   dreamModel({ seed: 655, shape: 'angel', c: ['#a8d0f8', '#e8f4ff', '#ffffff'], fin: ['#e0f0ff', '#b8d8ff', '#ffffff', '#f0e0ff'], glow: '#d0e8ff', pattern: 'scales', pc: 'rgba(255,255,255,0.5)', long: true, acc: ['crown', 'snow'], crown: '#e8f8ff' }),
  auroraflake:   dreamModel({ seed: 657, c: ['#6ad8c8', '#b8f0f0', '#ffffff'], fin: ['#8affd0', '#a0b8ff', '#e0b0ff', '#ffffff'], glow: '#a0ffe8', sheen: ['rgba(140,255,220,0.5)', 'rgba(120,180,255,0.2)', 'rgba(220,160,255,0.5)'], long: true, acc: ['ribbons', 'snow'], rib: ['#8affd0', '#a0b8ff', '#e0b0ff'] }),
  // 彩虹夢境
  cloudbunny:    dreamModel({ seed: 659, shape: 'round', c: ['#d8ecff', '#f4faff', '#ffffff'], fin: ['#ffffff', '#e0f0ff', '#ffe8f4'], glow: '#eaf4ff', pattern: 'spots', pc: 'rgba(255,255,255,0.8)', acc: ['wings', 'hearts'], wing: '#ffffff', heart: '#ffc0dc' }),
  macaron:       dreamModel({ seed: 661, shape: 'round', c: ['#ffc0d8', '#ffe8c8', '#d8f4e0'], fin: ['#ffd0e4', '#d0f0ff', '#fff0b8'], glow: '#fff0f4', pattern: 'stripes', pc: 'rgba(255,255,255,0.7)', tail: 'round', acc: ['hearts', 'sparkle'] }),
  lollipop:      dreamModel({ seed: 663, shape: 'round', c: ['#ff9ac8', '#c8a0ff', '#a0e0ff'], fin: ['#ffd0e8', '#c8e0ff', '#fff0a0'], glow: '#ffd8f0', sheen: ['#ffb0d0', '#e0c0ff', '#b0e8ff'], pattern: 'spots', pc: 'rgba(255,255,255,0.65)', acc: ['bubbles', 'twinkle'] }),
  // 小型魚家族
  lemonguppy:    dreamModel({ seed: 665, c: ['#ffe45a', '#fff4a0', '#fffde8'], fin: ['#fff08a', '#ffffff', '#c8f090'], glow: '#fff4a8', pattern: 'scales', pc: 'rgba(255,255,255,0.5)', acc: ['sparkle'], spark: '#fffbd0' }),
  minttetra:     dreamModel({ seed: 667, L: .5, H: .22, c: ['#7ae8c0', '#c8fff0', '#ffffff'], fin: ['#b0f4e0', '#e0fff8', '#a0e0ff'], glow: '#b8fff0', tail: 'fork', pattern: 'band', pc: 'rgba(255,255,255,0.75)', acc: ['bubbles'] }),
  // 鬥魚家族
  emeraldbetta:  dreamModel({ seed: 669, c: ['#0a6a4a', '#2ac890', '#a0f4d0'], fin: ['#20b080', '#6af0b8', '#d0ffe8', '#fff0a0'], glow: '#6af0c0', sheen: ['rgba(255,255,200,0.4)', 'rgba(30,200,140,0.1)', 'rgba(120,255,220,0.5)'], long: true, tl: 1.4, ts: 1.15, acc: ['sparkle'], spark: '#e0fff0' }),
  lavenderbetta: dreamModel({ seed: 671, c: ['#8a6ad0', '#c8b0ff', '#f4ecff'], fin: ['#a888f0', '#e0c8ff', '#ffc8f0', '#b0c8ff'], glow: '#d0b8ff', long: true, tl: 1.4, ts: 1.15, acc: ['petals', 'twinkle'], petal: '#e0c8ff' }),
  // 錦鯉家族
  amberkoi:      dreamModel({ seed: 673, koi: true, L: .62, H: .28, c: ['#e8902a', '#ffc860', '#fff4d8'], fin: ['#ffd890', '#ffb050', '#fff8e8'], glow: '#ffd890', pattern: 'spots', pc: 'rgba(255,250,235,0.8)', acc: ['sparkle'], spark: '#fff4c8', whisker: 'rgba(255,240,190,0.95)' }),
  plumkoi:       dreamModel({ seed: 675, koi: true, L: .62, H: .28, c: ['#fff4f8', '#ffffff', '#fffafc'], fin: ['#ffd0e0', '#ffa8c8', '#ffffff'], glow: '#ffd8e8', pattern: 'spots', pc: 'rgba(210,60,110,0.75)', acc: ['petals'], petal: '#ff90b8', whisker: 'rgba(255,200,220,0.9)' }),
  // 星月精靈
  eclipsefin:    dreamModel({ seed: 677, c: ['#201840', '#4a3a80', '#a898e0'], fin: ['#6a58b0', '#ffd890', '#fff4d0'], glow: '#ffc880', pattern: 'band', pc: 'rgba(255,215,120,0.8)', long: true, acc: ['ring', 'orb'], orb: '#ffe8b0' }),
  stardustfin:   dreamModel({ seed: 679, c: ['#2a2a70', '#5a60b8', '#c0c8ff'], fin: ['#a0a8ff', '#e8ecff', '#ffe8b8'], glow: '#a8b0ff', pattern: 'flecks', pc: 'rgba(255,245,200,0.95)', long: true, acc: ['twinkle', 'sparkle', 'ribbons'], rib: ['#c8d0ff', '#fff0c0'], spark: '#fff8d8' }),
  // 寶石與鳳凰
  rubyfin:       dreamModel({ seed: 681, shape: 'angel', c: ['#a0102a', '#e83a5a', '#ffc0cc'], fin: ['#d82a48', '#ff7a90', '#ffd0d8', '#ffffff'], glow: '#ff7a90', sheen: ['rgba(255,255,255,0.5)', 'rgba(230,50,80,0)', 'rgba(255,200,210,0.55)'], pattern: 'scales', pc: 'rgba(255,230,235,0.4)', long: true, acc: ['twinkle', 'sparkle'], spark: '#fff0f2' }),
  emeraldfin:    dreamModel({ seed: 683, shape: 'angel', c: ['#0a5a3a', '#28b078', '#b0f4d0'], fin: ['#20a068', '#6ae0a8', '#d0ffe8', '#ffffff'], glow: '#6ae0b0', sheen: ['rgba(255,255,255,0.45)', 'rgba(30,170,110,0)', 'rgba(200,255,230,0.5)'], pattern: 'scales', pc: 'rgba(230,255,240,0.4)', long: true, acc: ['twinkle', 'orb'], orb: '#d8ffe8' }),
  // 神仙魚家族
  cloudangel:    dreamModel({ seed: 685, shape: 'angel', c: ['#d0e0f8', '#f4f8ff', '#ffffff'], fin: ['#ffffff', '#dce8ff', '#ffe8f0'], glow: '#eef4ff', pattern: 'flecks', pc: 'rgba(200,220,250,0.8)', long: true, acc: ['wings', 'bubbles'], wing: '#ffffff' }),
  goldangel:     dreamModel({ seed: 687, shape: 'angel', c: ['#e8a828', '#ffd868', '#fff8d8'], fin: ['#ffe080', '#ffc040', '#fff4c0', '#ffffff'], glow: '#ffe080', pattern: 'stripes', pc: 'rgba(255,255,235,0.7)', long: true, acc: ['crown', 'sparkle'], crown: '#fff4b0', spark: '#fffbe0' }),
  // 花與自然精靈
  tulipfin:      dreamModel({ seed: 689, c: ['#ff6a8a', '#ffa0b8', '#fff0f4'], fin: ['#ff90a8', '#ffc8d4', '#a0e0a8', '#ffffff'], glow: '#ffb8c8', long: true, acc: ['petals', 'hearts'], petal: '#ff8aa8', heart: '#ff9ab0' }),
  maplefin:      dreamModel({ seed: 691, c: ['#d84a1a', '#ff9a3a', '#ffe0a0'], fin: ['#ff8a30', '#ffc860', '#e85a20', '#fff0c0'], glow: '#ffb060', pattern: 'flecks', pc: 'rgba(255,230,150,0.7)', long: true, acc: ['petals'], petal: '#ff8a2a' }),
};
for (const id in NEW_MODELS_6) NEW_MODELS_6[id].id = id;
Object.assign(MODELS, NEW_MODELS_6);
