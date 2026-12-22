// ================================================================== 리더보드 · 이모티콘 소통 · 알림 (글자 채팅은 없다)
const cid = (() => { let c = store.get('cid', ''); if (!/^[a-z0-9]{12}$/.test(c)) { c = ''; while (c.length < 12) c += Math.floor(Math.random() * 36).toString(36); store.set('cid', c); } return c; })();
if (study.score == null) { study.score = (study.total || 0) * 10; saveStudy(); }   // 문제를 맞혀 모은 점수 (물건을 사도 줄지 않는다)
const BAD = /씨발|시발|씨팔|ㅅㅂ|병신|ㅂㅅ|개새|새끼|ㅅㄲ|지랄|ㅈㄹ|좆|존나|졸라|닥쳐|꺼져|죽어|미친|변태|섹스|자지|보지|fuck|shit|sex/i;
const niceName = (n) => { n = String(n || '').trim().slice(0, 12); return !n || BAD.test(n.replace(/[\s.\-_*~!0-9]/g, '')) ? '여행자' : n; };
const board = { sv: [], open: store.get('lbOpen', false), key: '' };
function setBoard(L) { if (Array.isArray(L)) { board.sv = L.slice(0, 10).filter(e => e && typeof e.i === 'string' && Number.isFinite(e.s)).map(e => ({ i: e.i, n: niceName(e.n), s: e.s })); drawBoard(); } }
function boardList() {
  const m = new Map(board.sv.map(e => [e.i, { ...e }])), up = (i, n, s, me2) => { if (!(s > 0)) return; const o = m.get(i); m.set(i, { i, n, s: Math.max(s, o?.s || 0), me: me2 }); };
  for (const r of remotes.values()) if (r.cid) up(r.cid, r.name, r.q); up(cid, niceName(myName || '나'), study.score, true); return [...m.values()].sort((a, b) => b.s - a.s);
}
const MEDAL = ['🥇', '🥈', '🥉'];
function drawBoard() {
  const box = $('#lbBar'), L = boardList(), top = L.slice(0, 10), mi = L.findIndex(e => e.me), k = JSON.stringify([top, mi, study.score, board.open]); if (k === board.key) return; board.key = k; box.innerHTML = ''; box.classList.toggle('open', board.open);
  const h = mkEl('button', 'lbh'); h.append(mkEl('b', '', '🏆 리더보드'), mkEl('span', '', mi >= 0 && mi < 10 ? `나 ${mi + 1}위` : `나 ${study.score}점`), mkEl('i', '', board.open ? '▲' : '▼')); h.title = '1등부터 10등까지 보기'; h.onclick = () => { board.open = !board.open; store.set('lbOpen', board.open); drawBoard(); tone(620, 0.06); }; box.append(h); if (!board.open) return;
  const li = mkEl('div', 'lbl'); if (!top.length) li.append(mkEl('p', '', '아직 순위가 없어요. 문제를 풀어 1등이 되어 보세요!')); top.forEach((e, i) => { const r = mkEl('div', 'lbr' + (e.me ? ' me' : '')); r.append(mkEl('i', '', MEDAL[i] || String(i + 1)), mkEl('b', '', e.n), mkEl('span', '', e.s.toLocaleString() + '점')); li.append(r); }); if (mi < 0 || mi > 9) { const r = mkEl('div', 'lbr me'); r.append(mkEl('i', '', '·'), mkEl('b', '', niceName(myName || '나') + ' (나)'), mkEl('span', '', study.score.toLocaleString() + '점')); li.append(r); } li.append(mkEl('small', '', '문제를 맞히면 점수가 쌓여요 · 어려울수록 많이')); box.append(li);
}
// ---------------------------------------------------------------- 이모티콘 · 말풍선
const TALKS = { move: [['wave', '👋', '인사'], ['jump', '🦘', '깡충'], ['bow', '🙇', '꾸벅'], ['spin', '🌀', '빙글'], ['happy', '😆', '신나'], ['clap', '👏', '박수'], ['dance', '💃', '춤추기'], ['heart', '💗', '하트']],
  icon: ['👍', '❤️', '😆', '🥰', '😮', '😢', '🤔', '🎉', '🔥', '💯', '🙏', '⭐'],
  say: ['안녕하세요! 👋', '고마워요 💛', '신나요! 😆', '즐거워요! 😊', '행복해요 🥰', '같이 갈까요? 🚶', '함께해요! 🤝', '좋아요! 👍', '다음에 같이해요 🙂', '잘했어요! 👏', '축하해요! 🎉', '힘내요! 💪', '미안해요 🙏', '도와주세요! 🆘', '기다려 주세요 ✋', '여기예요! 📍', '같이 문제 풀어요 📚', '열기구 타러 가요 🎈', '모노레일 타러 가요 🚝', '또 만나요! 👋'] };
const talkMood = [0, 0, 'happy', 'happy', 'heart', 'wave', 'happy', 'happy', 'wave', 'clap', 'clap', 'happy', 'bow', 'wave', 'wave', 'jump', 'happy', 'jump', 'jump', 'wave']; talkMood[0] = 'wave'; talkMood[1] = 'bow';
const reacts = []; let talkTab = store.get('talkTab', 'say'), lastTalk = 0;
function popIcon(doll, em) {
  const [c, g] = Fs(160, 180); g.fillStyle = '#fff'; g.beginPath(); g.arc(80, 78, 70, 0, 7); g.fill(); g.beginPath(); g.moveTo(58, 138); g.lineTo(80, 174); g.lineTo(102, 138); g.fill(); g.font = '88px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(em, 80, 84); const t = new CanvasTex(c); t.colorSpace = SRGB; const s = new Sprite(new SpriteMat({ map: t, transparent: true, depthWrite: false, color: new Color(1.3, 1.3, 1.3) })); s.renderOrder = 22;
  for (const r of reacts) if (r.doll === doll) r.t = 0; s.position.set(0, 2.9, 0); s.scale.setScalar(0.01); doll.root.add(s); reacts.push({ s, doll, t: 3.2 });
}
// 받은 신호를 그대로 보여 주지 않고, 정해 둔 목록에 있는 것만 보여 준다
function playTalk(doll, k) {
  k = String(k || ''); const m = /^(say|ico):(\d{1,2})$/.exec(k); if (!m) { if (TALKS.move.some(e => e[0] === k)) { doll.emote(k); if (k === 'heart') popIcon(doll, '💗'); } return; }
  const i = +m[2]; if (m[1] === 'say' && TALKS.say[i]) { doll.say(TALKS.say[i]); doll.emote(talkMood[i]); } else if (m[1] === 'ico' && TALKS.icon[i]) popIcon(doll, TALKS.icon[i]);
}
function drawTalk() {
  const box = $('#emotes'); box.innerHTML = ''; const tb = mkEl('div', 'tkt'); for (const [k, n] of [['say', '💬 말풍선'], ['icon', '😊 이모티콘'], ['move', '🕺 몸짓']]) { const b = mkEl('button', talkTab === k ? 'on' : '', n); b.onclick = () => { talkTab = k; store.set('talkTab', k); drawTalk(); }; tb.append(b); } box.append(tb);
  const g = mkEl('div', 'tkg ' + talkTab), add = (t, k, c) => { const b = mkEl('button', c || '', t); b.onclick = () => doEmote(k); g.append(b); }; if (talkTab === 'say') TALKS.say.forEach((t, i) => add(t, 'say:' + i)); else if (talkTab === 'icon') TALKS.icon.forEach((t, i) => add(t, 'ico:' + i)); else TALKS.move.forEach(([k, i, n]) => add(`${i} ${n}`, k)); box.append(g);
}
function toggleTalk(on) { const b = $('#emotes'), s = on ?? !b.classList.contains('show'); if (s) { document.exitPointerLock?.(); drawTalk(); } b.classList.toggle('show', s); }
XR_EXTRA.emote = (P, g, close) => {
  xrBg(P, '😊 소통하기'); [['say', '말풍선'], ['icon', '이모티콘'], ['move', '몸짓']].forEach(([k, n], i) => xrButton(P, 360 + i * 178, 30, 168, 62, n, () => { talkTab = k; }, { on: talkTab === k, size: 28 })); const L = talkTab === 'say' ? TALKS.say.map((t, i) => [t, 'say:' + i]) : talkTab === 'icon' ? TALKS.icon.map((t, i) => [t, 'ico:' + i]) : TALKS.move.map(([k, i, n]) => [`${i} ${n}`, k]);
  const col = talkTab === 'say' ? 3 : 4, w = (XR_W - 80 - (col - 1) * 12) / col, h = talkTab === 'say' ? 74 : 150; L.forEach(([t, k], i) => xrButton(P, 40 + i % col * (w + 12), 116 + Math.floor(i / col) * (h + 10), w, h, t, () => { doEmote(k); xrClose(); }, { size: talkTab === 'say' ? 26 : talkTab === 'icon' ? 76 : 36 })); close();
};
XR_EXTRA.rank = (P, g, close) => { xrBg(P, '🏆 리더보드'); const L = boardList().slice(0, 10); g.font = '34px Jua, sans-serif'; if (!L.length) { g.fillStyle = '#cfd8f5'; g.fillText('아직 순위가 없어요. 문제를 풀어 보세요!', 42, 130); } L.forEach((e, i) => { const x = i < 5 ? 42 : 530, y = 120 + (i % 5) * 94; g.fillStyle = e.me ? '#7b4fd0' : '#1d2640'; rr(g, x, y, 460, 82, 18); g.fill(); g.fillStyle = '#ffd86b'; g.fillText(MEDAL[i] || String(i + 1), x + 18, y + 22); g.fillStyle = '#fff'; g.fillText(e.n.slice(0, 8), x + 84, y + 22); g.textAlign = 'right'; g.fillText(e.s.toLocaleString() + '점', x + 442, y + 22); g.textAlign = 'left'; }); close(); };
// ---------------------------------------------------------------- 알림은 위쪽에 잠깐만 보여 준다
const noteQ = []; let toastAt = -9e3, lbT = 0;
function sys(t) { noteQ.push([t, performance.now()]); if (noteQ.length > 4) noteQ.shift(); }
function updateSocial(dt) {
  const n = performance.now(); if (noteQ.length && n - toastAt > 3300 && !modalOpen && !talk.open) { const [t, at] = noteQ.shift(); if (n - at < 25000) toast(t); }
  for (let i = reacts.length - 1; i >= 0; i--) { const r = reacts[i]; r.t -= dt; const k = Math.min(1, (3.2 - r.t) * 5), w = 1 + Math.sin(k * Math.PI) * 0.25; r.s.scale.set(0.95 * k * w, 1.07 * k * w, 1); r.s.position.y = 2.75 + Math.sin(n * 0.004) * 0.05; r.s.material.opacity = Math.min(1, Math.max(0, r.t * 2)); if (r.t <= 0) { r.s.removeFromParent(); r.s.material.map.dispose(); r.s.material.dispose(); reacts.splice(i, 1); } }
  lbT -= dt; if (lbT < 0) { lbT = 1; drawBoard(); }
}
