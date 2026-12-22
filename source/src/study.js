// ================================================================== 공부: 기록 · 오답 노트 · 오늘의 목표 · 수학 도전 탑 · 기간제 보상
const DAY = 864e5, SUBJECTS = ['국어', '수학', '사회', '과학'], SUBJ_ICON = { 국어: '📖', 수학: '🧮', 사회: '🗺', 과학: '🔬' };
const study = Object.assign({ stat: {}, mlv: 1, mUp: 0, mDown: 0, wrong: [], total: 0, day: '', today: 0, goals: 0, tower: 0, towerN: 0, towerMax: 0, place: {}, stars: [], lessons: [] }, store.get('study', {}));
const saveStudy = () => store.set('study', study);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function rollDay() { if (study.day !== today()) { study.day = today(); study.today = 0; study.goals = 0; saveStudy(); } }

// ---------------------------------------------------------------- 기간제: 능력·탈것·코스튬·효과에는 끝나는 시각이 있다
const FX = {
  speed: { icon: '⚡', name: '번개 발', text: '걷고 달리는 속도가 빨라져요.' },
  jump: { icon: '🌙', name: '달 점프', text: '점프가 훨씬 높아져요.' },
  coin2: { icon: '💰', name: '코인 두 배', text: '받는 🪙이 두 배가 돼요.' },
  float: { icon: '🎈', name: '둥실 낙하', text: '높은 데서 천천히 내려와요.' },
  trail: { icon: '🌈', name: '무지개 발자국', text: '지나간 자리에 무지갯빛이 남아요.' },
  spark: { icon: '✨', name: '반짝이 별가루', text: '몸 둘레에 별가루가 반짝여요.' },
  big: { icon: '🍄', name: '거인 변신', text: '몸이 커져요.' },
  tiny: { icon: '🐭', name: '꼬마 변신', text: '몸이 아주 작아져요.' },
};
bag.exp = bag.exp || {}; bag.fx = bag.fx || {}; bag.pass = bag.pass || 0;
const KINDS = ['neck', 'balloon', 'abilities', 'rides'];
{ // 전에 얻어 둔 물건도 오늘부터 3일 동안 쓸 수 있게 바꾼다
  let n = 0; for (const k of KINDS) for (const id of bag[k]) if (!bag.exp[k + ':' + id]) { bag.exp[k + ':' + id] = Date.now() + 3 * DAY; n++; }
  if (n) { study.moved = n; saveBag(); }
}
const itemInfo = (kind, id) => (kind === 'rides' ? RIDE_INFO[id] : kind === 'abilities' ? ABILITIES[id] : COSTUMES[kind][id]);
const fxOn = (id) => (bag.fx[id] || 0) > Date.now();
function leftText(ms) {
  const s = Math.max(0, ms - Date.now()) / 1000, d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
  return d ? `${d}일 ${h}시간` : h ? `${h}시간 ${m}분` : `${Math.max(1, m)}분`;
}
const leftOf = (kind, id) => leftText(bag.exp[kind + ':' + id] || 0);
function grantTimed(kind, id, days) {
  const key = kind + ':' + id;
  if (!bag[kind].includes(id)) bag[kind].push(id);
  bag.exp[key] = Math.max(Date.now(), bag.exp[key] || 0) + days * DAY;
  if (kind === 'neck' || kind === 'balloon') bag.equip[kind] = id; else if (TOGGLES[id]) bag.equip[id] = true;
  if (kind === 'rides') bag.lastMount = id;
  saveBag(); if (kind === 'neck' || kind === 'balloon') applyCostume();
  const it = itemInfo(kind, id); return `${it.icon} ${it.name} ${days}일`;
}
function grantFx(id, days) { bag.fx[id] = Math.max(Date.now(), bag.fx[id] || 0) + days * DAY; if (id === 'big') delete bag.fx.tiny; if (id === 'tiny') delete bag.fx.big; saveBag(); sendLook(); return `${FX[id].icon} ${FX[id].name} 효과 ${days}일`; }
function purgeExpired() {
  const now = Date.now(); let ch = false;
  for (const k of KINDS) for (const id of [...bag[k]]) if ((bag.exp[k + ':' + id] || 0) <= now) {
    bag[k] = bag[k].filter(x => x !== id); delete bag.exp[k + ':' + id]; ch = true;
    if (bag.equip[k] === id) bag.equip[k] = null; if (TOGGLES[id]) bag.equip[id] = false;
    if (k === 'rides' && riding && riding.summoned && riding.kind === id) dismount();
    const it = itemInfo(k, id); if (it) sys(`⌛ ${it.icon} ${it.name}의 사용 기간이 끝났어요 · 공부하면 다시 얻을 수 있어요`);
  }
  for (const id of Object.keys(bag.fx)) if (bag.fx[id] <= now) { delete bag.fx[id]; ch = true; if (FX[id]) sys(`⌛ ${FX[id].icon} ${FX[id].name} 효과가 끝났어요`); }
  if (bag.pass && bag.pass <= now) { bag.pass = 0; ch = true; sys('⌛ 🚀 우주선 탑승권 기간이 끝났어요 · 수학 도전 탑 5단계를 다시 풀면 또 탈 수 있어요'); }
  // 보물 상자와 동굴 보물은 시간이 지나면 다시 채워진다
  let cc = false;
  for (const c of extras.chests) if (c.open && c.id && (chestT[c.id] || 0) <= now) { c.open = false; c.lid.rotation.x = 0; c.coins.visible = false; if (c.beam) c.beam.visible = true; delete chestT[c.id]; const i = chestsOpen.indexOf(c.id); if (i >= 0) chestsOpen.splice(i, 1); cc = true; }
  if (cc) { store.set('chests', chestsOpen); store.set('chestT', chestT); }
  for (const c of extras.caves) { const p = caveProg[c.id]; if (p?.done && (p.until || 0) <= now) { p.done = false; p.n = 0; c.chest.open = false; c.chest.lid.rotation.x = 0; c.chest.coins.visible = false; store.set('caveProg', caveProg); } }
  if (ch) { saveBag(); applyCostume(); sendLook(); }
  drawFxBar();
}
const chestT = store.get('chestT', {});
for (const id of chestsOpen) if (!chestT[id]) chestT[id] = Date.now() + DAY;
for (const p of Object.values(caveProg)) if (p.done && !p.until) p.until = Date.now() + 3 * DAY;

// 친구들 화면에도 크기·발자국 효과가 보이게
const lookFx = () => ['trail', 'spark', 'big', 'tiny'].filter(fxOn).join(',');
function sendLook() { net.send({ a: { n: bag.equip.neck, b: bag.equip.balloon, x: lookFx() } }); }
const fxScale = (x) => (x.includes('big') ? 1.7 : x.includes('tiny') ? 0.5 : 1);

// ---------------------------------------------------------------- 발자국·별가루 알갱이
const puffs = { list: [], geo: null };
function puff(x, y, z, hue, up) {
  if (puffs.list.length > (XR_LITE ? 60 : 160)) return;
  puffs.geo = puffs.geo || new THREE.IcosahedronGeometry(0.1, 0);
  const m = new THREE.Mesh(puffs.geo, new THREE.MeshBasicMaterial({ color: new THREE.Color().setHSL(hue, 0.9, 0.62), transparent: true })); m.position.set(x, y, z); scene.add(m); puffs.list.push({ m, t: 1.3, up });
}
let puffT = 0, purgeT = 0, fxHue = 0;
function updateStudy(dt) {
  if (study.moved && started && !modalOpen) { sys(`⏳ 이제 물건과 탈것에는 사용 기간이 있어요. 원래 갖고 있던 ${study.moved}개는 3일 동안 쓸 수 있고, 공부하면 다시 얻어요!`); study.moved = 0; saveStudy(); }
  document.body.classList.toggle('onmoon', !!extras.room?.moon);
  purgeT -= dt; if (purgeT < 0) { purgeT = 15; rollDay(); purgeExpired(); drawStudyBar(); }
  const want = fxScale(lookFx()), sc = me.doll.root.scale.x; if (Math.abs(sc - want) > 0.005) me.doll.root.scale.setScalar(sc + (want - sc) * Math.min(1, dt * 5));
  puffT -= dt;
  if (puffT < 0) {
    puffT = 0.09; fxHue = (fxHue + 0.045) % 1;
    const emit = (p, x, sp) => { if (x.includes('trail') && sp > 0.6) puff(p.x + (Math.random() - 0.5) * 0.3, p.y + 0.12, p.z + (Math.random() - 0.5) * 0.3, fxHue, 0.15); if (x.includes('spark') && Math.random() < 0.5) puff(p.x + (Math.random() - 0.5) * 1.1, p.y + 0.3 + Math.random() * 1.5, p.z + (Math.random() - 0.5) * 1.1, 0.12 + Math.random() * 0.06, 0.6); };
    emit(me.pos, lookFx(), me.speed);
    for (const r of remotes.values()) if (r.fx && Math.abs(r.pos.x - me.pos.x) < 40 && Math.abs(r.pos.z - me.pos.z) < 40) emit(r.pos, r.fx, r.speed);
  }
  for (let i = puffs.list.length - 1; i >= 0; i--) { const p = puffs.list[i]; p.t -= dt; p.m.position.y += p.up * dt; p.m.rotation.y += dt * 3; p.m.scale.setScalar(Math.max(0.01, p.t)); p.m.material.opacity = Math.min(1, p.t); if (p.t <= 0) { scene.remove(p.m); p.m.material.dispose(); puffs.list.splice(i, 1); } }
}
const gravityK = (p) => (p !== me ? 1 : extras?.room?.moon ? 1 / 6 : fxOn('float') && p.vy < 0 && !p.riding ? 0.22 : 1);

// ---------------------------------------------------------------- 문제 고르기 · 기록
const LV_COIN = [0, 10, 15, 25, 40], LV_NAME = ['', '기초', '생각', '어려움', '최고 난도'];
function pickQuestion(ctx) {
  if (ctx.make) { const q = ctx.make(); if (q) return q; }
  // 전에 틀린 문제를 가끔 다시 낸다 (복습)
  if (!ctx.single && quiz.n > 0 && Math.random() < 0.25) { const c = study.wrong.filter(w => ctx.subjects.includes(w.q.s) && Date.now() - w.at > 45e3); if (c.length) return { ...mPick(c).q, again: true }; }
  const s = mPick(ctx.subjects);
  if (s === '수학') return genMath(ctx.level || study.mlv);
  const st0 = study.stat[s] || { r: 0, n: 0 }, hard = st0.r >= 12 && st0.r / st0.n > 0.7;
  const pool = QUIZ.filter(q => q.s === s && (!ctx.level || q.lv <= ctx.level + 1) && (hard ? q.lv >= 2 || Math.random() < 0.4 : q.lv <= 2));
  let q = mPick(pool); for (let k = 0; k < 60 && quiz.recent.includes(q.q.slice(0, 26) + q.a[0].slice(0, 6)); k++) q = mPick(pool);
  return q;
}
function recordAnswer(q, ok) {
  rollDay();
  const s = study.stat[q.s] = study.stat[q.s] || { r: 0, n: 0 }; s.n++; if (ok) s.r++;
  const wi = study.wrong.findIndex(w => w.q.q === q.q);
  let extra = '';
  if (ok) {
    if (wi >= 0) { study.wrong.splice(wi, 1); extra += ` · 📕 오답 노트에서 지웠어요! 🪙 +${addCoins(5)}`; }
    study.total++; study.today++; study.score = (study.score || 0) + coinFor(q);
    if (q.s === '수학' && q.lv >= study.mlv) { study.mDown = 0; if (++study.mUp >= 4 && study.mlv < 4) { study.mlv++; study.mUp = 0; extra += ` · 📈 수학 난이도가 「${LV_NAME[study.mlv]}」 단계로 올라갔어요`; } }
    const g = Math.floor(study.today / 10); if (g > study.goals) { study.goals = g; extra += ' · ' + dailyGift(g); }
    if (study.total % 5 === 0) extra += ' · 🎁 공부 선물: ' + studyGift();
  } else {
    const c = { s: q.s, t: q.t, q: q.q, a: q.a, why: q.why, lv: q.lv, h: q.h };
    if (wi >= 0) study.wrong[wi].at = Date.now(); else { study.wrong.push({ q: c, at: Date.now() }); while (study.wrong.length > 40) study.wrong.shift(); }
    if (q.s === '수학') { study.mUp = 0; if (++study.mDown >= 3 && study.mlv > 1) { study.mlv--; study.mDown = 0; } }
  }
  saveStudy(); drawStudyBar();
  return extra;
}
// 5문제를 맞힐 때마다: 효과나 물건을 하루 동안
function studyGift() {
  const r = Math.random();
  if (r < 0.55) return grantFx(mPick(Object.keys(FX)), 1);
  if (r < 0.75) return grantTimed('abilities', mPick(['shoes', 'spring', 'snorkel', 'waterwalk', 'flipper', 'magnet', 'wings', 'glider']), 1);
  if (r < 0.9) return grantTimed('rides', 'cloud', 1);
  const k = mPick(['neck', 'balloon']); return grantTimed(k, mPick(Object.keys(COSTUMES[k])), 3);
}
// 하루 10문제마다 큰 선물
function dailyGift(g) {
  const list = [['rides', 'cloud', 1], ['abilities', 'clover', 1], ['rides', 'plane', 1], ['rides', 'jetpack', 1], ['abilities', 'cape', 3]], [k, id, d] = list[(g - 1) % list.length];
  fanfare(); confetti(); const c = addCoins(50); return `🏅 오늘의 공부 ${g * 10}문제 달성! ${grantTimed(k, id, d)} + 🪙${c}`;
}
const coinFor = (q) => LV_COIN[q.lv || 1];

// ---------------------------------------------------------------- 사람들이 내는 문제
function npcQuiz(e) {
  const id = e.spot.id, list = e.qs || PLACEQ[id] || [], done = study.place[id] = study.place[id] || [], D = e.doll;
  D.emote('wave');
  startQuiz({
    face: $faceOf(e), title: `${e.spot.npc.name}의 퀴즈`, sub: e.qs ? '달과 우주 문제 · 맞히면 🪙' : `${e.spot.name} 이야기 문제 다음에는 국어·수학·사회·과학 문제가 섞여 나와요`, subjects: SUBJECTS,
    make: () => { const left = list.filter(q => !done.includes(q.q) && q !== quiz.q); return left.length ? left[0] : e.qs && Math.random() < 0.5 ? mPick(e.qs) : null; },
    onRight: () => {
      const q = quiz.q; let c = coinFor(q), m = '';
      if (list.includes(q) && !done.includes(q.q)) { done.push(q.q); saveStudy(); if (done.length === list.length) { c += 30; m = ` · 🎓 ${e.spot.name} 이야기 문제를 모두 맞혔어요! ${grantTimed('balloon', mPick(['heart', 'star', 'cloud', 'fish', 'gyul', 'dolphin']), 3)}`; } }
      D.emote('happy'); D.say('정답이에요! 👏'); return `⭕ 정답이에요!  🪙 +${addCoins(c)}${m}`;
    },
    onWrong: () => { D.say('괜찮아요, 설명을 읽어 봐요'); return null; },
    story: () => { closeQuiz(); openTalk(e); },
  });
}
const $faceOf = (e) => e.icon || { guide: '🧢', ranger: '🌿', local: '🙂', granny: '👵', haenyeo: '🤿', rancher: '🐴', farmer: '🍊', lifeguard: '🛟' }[e.spot.npc.look] || '🙂';
function practice(s) {
  startQuiz({ face: SUBJ_ICON[s], title: `${s} 공부`, sub: s === '수학' ? `지금 난이도: ${LV_NAME[study.mlv]} · 연속으로 맞히면 더 어려운 문제가 나와요` : '맞히면 🪙, 5문제마다 🎁 공부 선물!', subjects: [s], onRight: () => `⭕ 정답이에요!  🪙 +${addCoins(coinFor(quiz.q))}`, onClose: () => openStudy() });
}
function reviewWrong() {
  if (!study.wrong.length) return toast('📕 오답 노트가 비어 있어요. 훌륭해요!');
  const list = [...study.wrong]; let i = 0;
  startQuiz({ face: '📕', title: '오답 다시 풀기', sub: '맞히면 오답 노트에서 지워지고 🪙을 받아요', subjects: SUBJECTS, limit: list.length, make: () => list[i++]?.q, onRight: () => `⭕ 이제 알겠지요?  🪙 +${addCoins(coinFor(quiz.q))}`, onClose: () => openStudy('wrong') });
}

// ---------------------------------------------------------------- 수학 도전 탑
const TOWER = [
  { name: '기초 셈', lv: 1, need: 5, icon: '🛹', prize: () => grantTimed('rides', 'hoverboard', 1), show: '호버보드 1일' },
  { name: '생활 문장제', lv: 2, need: 5, icon: '✈️', prize: () => grantTimed('rides', 'plane', 1), show: '비행기 1일' },
  { name: '어려운 응용', lv: 3, need: 5, icon: '🎒', prize: () => grantTimed('rides', 'jetpack', 3), show: '제트팩 3일' },
  { name: '수학 박사', lv: 4, need: 5, icon: '🛸', prize: () => grantTimed('rides', 'ufo', 3), show: '비행접시 3일' },
  { name: '우주 도전', lv: 4, need: 8, icon: '🚀', prize: () => { bag.pass = Math.max(Date.now(), bag.pass) + 3 * DAY; saveBag(); return '🚀 우주선 탑승권 3일'; }, show: '우주선 탑승권 3일' },
];
function startTower(i) {
  const T = TOWER[i]; if (i > study.towerMax) return toast('🔒 앞 단계를 먼저 통과해요');
  if (study.tower !== i) { study.tower = i; study.towerN = 0; saveStudy(); }
  const sub = () => `${study.towerN} / ${T.need} 문제` + (T.lv >= 3 ? ' · 틀리면 한 칸 내려가요. 종이에 풀어 보세요!' : '') + ` · 보상 ${T.icon} ${T.show}`;
  startQuiz({
    face: '🤖', title: `수학 도전 탑 ${i + 1}단계 · ${T.name}`, sub: sub(), subjects: ['수학'], level: T.lv, make: () => genMath(T.lv),
    onRight: () => {
      const c = addCoins(coinFor(quiz.q)); study.towerN++;
      if (study.towerN < T.need) { saveStudy(); $('#quiz .qhead small').textContent = sub(); return `⭕ 정답!  🪙 +${c} · ${T.need - study.towerN}문제 남았어요`; }
      study.towerN = 0; study.towerMax = Math.max(study.towerMax, Math.min(i + 1, TOWER.length - 1)); saveStudy(); quiz.ctx.finished = true;
      const p = T.prize(); fanfare(); confetti(); me.doll.emote('happy');
      sys(`🏆 수학 도전 탑 ${i + 1}단계 통과! 보상: ${p}` + (i === 4 ? ' · 공항 옆 발사장에서 우주선을 타요!' : ' · R 키로 타요'));
      return `🏆 ${i + 1}단계 통과!  ${p} + 🪙${c}`;
    },
    onWrong: () => { if (T.lv >= 3 && study.towerN > 0) { study.towerN--; saveStudy(); } $('#quiz .qhead small').textContent = sub(); return null; },
    onClose: () => openStudy('tower'),
  });
}

// ---------------------------------------------------------------- 공부방 창
const studyUI = { tab: 'home' };
function openStudy(tab) {
  if (tab) studyUI.tab = tab; else if (studyUI.tab === 'wrong') studyUI.tab = 'home';
  if (XR_ON && renderer.xr.isPresenting) { xrOpen('study'); return; }
  closeModals(); modalOpen = true; document.exitPointerLock?.(); keys.clear(); rollDay(); drawStudy(); $('#study').classList.add('show');
}
function mkEl(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function drawStudy() {
  document.querySelectorAll('#study .stabs button').forEach(b => b.classList.toggle('on', b.dataset.s === studyUI.tab));
  const box = $('#studyBody'); box.innerHTML = '';
  if (studyUI.tab === 'home') {
    const g = mkEl('div', 'sgoal'); const n = study.today % 10; g.append(mkEl('b', '', `🏅 오늘의 공부 ${study.today}문제`), mkEl('span', '', `${10 - n}문제 더 맞히면 큰 선물!`)); const bar = mkEl('div', 'sbar'), fill = mkEl('i'); fill.style.width = n * 10 + '%'; bar.append(fill); g.append(bar); box.append(g);
    const grid = mkEl('div', 'sgrid');
    for (const s of SUBJECTS) { const st0 = study.stat[s] || { r: 0, n: 0 }, b = mkEl('button', 'scard'); b.append(mkEl('i', '', SUBJ_ICON[s]), mkEl('b', '', s), mkEl('small', '', st0.n ? `맞힌 문제 ${st0.r} · 정답률 ${Math.round(st0.r / st0.n * 100)}%` : '아직 안 풀었어요')); if (s === '수학') b.append(mkEl('small', 'lv', `난이도 ${LV_NAME[study.mlv]}`)); b.onclick = () => { closeModals(); practice(s); }; grid.append(b); }
    box.append(grid, mkEl('p', 'snote', '🎁 5문제를 맞힐 때마다 효과·물건 선물을 받아요. 효과와 물건은 1일·3일이 지나면 사라지니, 공부해서 다시 얻어요!'));
  } else if (studyUI.tab === 'tower') {
    box.append(mkEl('p', 'snote', '🤖 어려운 단계일수록 멋진 탈것을 줘요. 5단계를 통과하면 우주선을 탈 수 있어요! 통과한 단계는 다시 풀어 기간을 늘릴 수 있어요.'));
    TOWER.map((T, i) => [T, i]).reverse().forEach(([T, i]) => { const lock = i > study.towerMax, b = mkEl('button', 'tstep' + (lock ? ' lock' : '') + (i === study.tower ? ' cur' : '')); b.append(mkEl('i', '', lock ? '🔒' : T.icon)); const m = mkEl('div'); m.append(mkEl('b', '', `${i + 1}단계 · ${T.name}`), mkEl('small', '', `${'★'.repeat(Math.min(5, i + 1))}  ${T.need}문제 · 보상 ${T.show}`)); b.append(m, mkEl('span', '', lock ? '' : i === study.tower && study.towerN ? `${study.towerN}/${T.need}` : '도전 ▶')); b.onclick = () => { if (lock) return toast('🔒 앞 단계를 먼저 통과해요'); closeModals(); startTower(i); }; box.append(b); });
    if (bag.pass > Date.now()) box.append(mkEl('p', 'snote', `🚀 우주선 탑승권: ${leftText(bag.pass)} 남음 · 공항 옆 발사장으로 가요!`));
  } else {
    if (!study.wrong.length) { box.append(mkEl('p', 'snote', '📕 틀린 문제가 없어요. 틀린 문제는 여기에 모여서 다시 풀 수 있어요.')); return; }
    const b = mkEl('button', 'btn', `✏️ ${study.wrong.length}문제 다시 풀기`); b.onclick = () => { closeModals(); reviewWrong(); }; box.append(b);
    for (const w of [...study.wrong].reverse()) { const d = mkEl('div', 'wq'); d.append(mkEl('small', '', `${SUBJ_ICON[w.q.s]} ${w.q.s} · ${w.q.t}`), mkEl('b', '', w.q.q), mkEl('p', '', `💡 ${w.q.why}`)); box.append(d); }
  }
}
document.querySelectorAll('#study .stabs button').forEach(b => b.addEventListener('click', () => { studyUI.tab = b.dataset.s; tone(600, 0.05); drawStudy(); }));
$('#btnStudy').addEventListener('click', () => openStudy('home'));
$('#studyBar').addEventListener('click', () => openStudy('home'));
$('#quizHint').addEventListener('click', () => { quiz.hint = true; drawQuiz(); });
$('#quizStory').addEventListener('click', () => quiz.ctx?.story?.());
function drawStudyBar() { const n = study.today % 10; $('#studyBar b').textContent = `📚 오늘 ${study.today}문제`; $('#studyBar i').style.width = n * 10 + '%'; $('#studyBar small').textContent = `${10 - n}문제 뒤 🏅 선물`; }
function drawFxBar() {
  const box = $('#fxBar'); box.innerHTML = '';
  const add = (icon, name, until) => { const e = mkEl('span', '', `${icon} ${leftText(until)}`); e.title = `${name} · ${leftText(until)} 남음`; box.append(e); };
  for (const [id, t] of Object.entries(bag.fx)) if (FX[id]) add(FX[id].icon, FX[id].name, t);
  for (const id of bag.rides) add(RIDE_INFO[id].icon, RIDE_INFO[id].name, bag.exp['rides:' + id]);
  if (bag.pass > Date.now()) add('🚀', '우주선 탑승권', bag.pass);
}
// ---- VR 공부 창
const XR_EXTRA = {
  study(P, g, close) {
    xrBg(P, `📚 공부방 · 오늘 ${study.today}문제 · 🪙 ${bag.points}`);
    g.fillStyle = '#9fe0ff'; g.font = '30px Jua, sans-serif'; g.fillText('과목별 공부', 42, 104);
    SUBJECTS.forEach((s, i) => xrButton(P, 40 + i * 236, 148, 222, 92, `${SUBJ_ICON[s]} ${s}`, () => { xrClose(); practice(s); }, { size: 36 }));
    g.fillStyle = '#ffd86b'; g.font = '30px Jua, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText('🧮 수학 도전 탑', 42, 268);
    TOWER.forEach((T, i) => { const lock = i > study.towerMax; xrButton(P, 40, 310 + i * 62, 640, 56, `${lock ? '🔒' : T.icon} ${i + 1}단계 ${T.name} → ${T.show}` + (i === study.tower && study.towerN ? ` (${study.towerN}/${T.need})` : ''), () => { if (lock) return toast('🔒 앞 단계를 먼저 통과해요'); xrClose(); startTower(i); }, { dim: lock, size: 27 }); });
    xrButton(P, 700, 310, 284, 92, `📕 오답 ${study.wrong.length}개`, () => { if (study.wrong.length) xrClose(); reviewWrong(); }, { dim: !study.wrong.length, size: 32 });
    close();
  },
};
const xrExtraKey = () => [talkTab, study.score, remotes.size, me?.trip?.k, me?.trip?.k === "bal" ? BAL.list[me.trip.id].mode + "" + BAL.list[me.trip.id].n : "", study.today, study.tower, study.towerN, study.towerMax, study.wrong.length, quiz.hint, xr?.shopDays, typeof space !== 'undefined' && space.on ? space.key() : ''].join(',');
XR_EXTRA.quiz = (P, g, close) => {
  const q = quiz.q, c = quiz.ctx, done = quiz.picked >= 0, big = q.q.length <= 58;
  xrBg(P, ''); g.fillStyle = '#ffd86b'; g.font = '36px Jua, sans-serif'; g.fillText(`${c.face} ${c.title}`, 40, 26); g.fillStyle = '#c9b6ff'; g.font = '25px Jua, sans-serif';
  g.fillText((c.single ? '' : `${quiz.n}번째 · `) + `${SUBJ_ICON[q.s]} ${q.s} · ${q.t} ${'★'.repeat((q.lv || 1) - 1)}  |  맞힌 문제 ${quiz.right} · 🪙 ${bag.points}`, 42, 78);
  g.fillStyle = '#fff'; g.font = `${big ? 34 : 27}px Jua, sans-serif`; xrWrap(g, q.q, 42, 116, XR_W - 84, big ? 44 : 35, big ? 3 : 5);
  quiz.opts.forEach((o, k) => xrButton(P, 40, 298 + k * 53, XR_W - 80, 47, `${'①②③④'[k]}  ${o.t}`, () => answerQuiz(k), { on: done && o.ok, danger: done && k === quiz.picked && !o.ok, dim: done && !o.ok && k !== quiz.picked, size: 26 }));
  if (done) { const L = quizFeed().split('\n'); g.fillStyle = quiz.opts[quiz.picked].ok ? '#7ee2a0' : '#ffb0a0'; g.font = '24px Jua, sans-serif'; xrWrap(g, L[0], 42, 514, XR_W - 84, 28, 2); g.fillStyle = '#fff'; g.font = '21px Jua, sans-serif'; xrWrap(g, L[1] || '', 42, 572, XR_W - 84, 26, 2); if (!c.single) xrButton(P, XR_W - 340, XR_H - 86, 300, 66, c.finished ? '끝내기 ✔' : '다음 문제 ▶', () => { if (performance.now() >= quiz.lock) nextQuiz(); }, { size: 30 }); }
  else if (quiz.hint && q.h) { g.fillStyle = '#ffe9a8'; g.font = '25px Jua, sans-serif'; xrWrap(g, '🔎 ' + q.h, 42, 520, XR_W - 84, 32, 3); } else if (q.h) xrButton(P, XR_W - 340, XR_H - 86, 300, 66, '🔎 힌트 보기', () => { quiz.hint = true; }, { size: 28 });
  xrButton(P, 40, XR_H - 86, 230, 66, c.single ? '닫기' : '그만하기', () => { xrClose(); closeQuiz(); }, { danger: true, size: 28 }); if (c.story) xrButton(P, 290, XR_H - 86, 250, 66, '🗣 이야기 듣기', () => { xrClose(); c.story(); }, { size: 26 }); close();
};
XR_EXTRA.shop = (P, g, close) => {
  const days = xr.shopDays || 1, per = 9, n = Math.ceil(SHOP.length / per), pg = Math.min(xr.shopPage || 0, n - 1); xrBg(P, `🛍 상점 · 🪙 ${bag.points}`);
  for (const [i, d] of [[0, 1], [1, 3]]) xrButton(P, 560 + i * 150, 30, 138, 62, `${d}일 쓰기`, () => { xr.shopDays = d; }, { on: days === d, size: 28 });
  SHOP.slice(pg * per, pg * per + per).forEach((it, i) => { const d = itemInfo(it.kind, it.id), own = bag[it.kind].includes(it.id), pr = dayPrice(it, days), x = 40 + i % 3 * 320, y = 110 + Math.floor(i / 3) * 150; xrButton(P, x, y, 304, 134, '', () => buyItem(it, days), { on: own, dim: bag.points < pr }); g.textAlign = 'center'; g.textBaseline = 'top'; g.fillStyle = P.hover === P.buttons.length - 1 && !own ? '#2a1d08' : '#fff'; g.font = '44px sans-serif'; g.fillText(d.icon, x + 152, y + 8); g.font = '26px Jua, sans-serif'; g.fillText(d.name.slice(0, 10), x + 152, y + 62); g.fillText(`🪙 ${pr}` + (own ? ` ⏳${leftOf(it.kind, it.id).split(' ')[0]}` : ''), x + 152, y + 96); g.textAlign = 'left'; });
  xrButton(P, 40, XR_H - 100, 200, 74, '◀ 이전', () => { xr.shopPage = Math.max(0, pg - 1); }, { dim: pg === 0, size: 30 }); g.fillStyle = '#cfd8f5'; g.font = '28px Jua, sans-serif'; g.fillText(`${pg + 1} / ${n}`, 270, XR_H - 80); xrButton(P, 360, XR_H - 100, 200, 74, '다음 ▶', () => { xr.shopPage = Math.min(n - 1, pg + 1); }, { dim: pg >= n - 1, size: 30 }); xrButton(P, XR_W - 300, XR_H - 100, 260, 74, '🎒 가방으로', () => xrOpen('bag'), { size: 30 }); close();
};

function josa(w, a, b) { const c = w.trim().charCodeAt(w.trim().length - 1) - 0xAC00; return w + (c >= 0 && c < 11172 && c % 28 ? a : b); }
