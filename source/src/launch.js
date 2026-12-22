// ================================================================== 제주 우주 발사장 · 셈봇 · 발사 장면
const LAUNCH = { x: -116, z: -36, y: 0, rocket: null, bot: null };
let cine = null;
function makeMathBot() {
  const root = new THREE.Group(), wht = stdM(0xf4f6fb, 0.3), blu = stdM(0x2f7fc1, 0.4), dk = stdM(0x1c2436, 0.3), eye = glowM(0x7ff5ff), G = new THREE.Group(); root.add(G);
  put(G, new THREE.SphereGeometry(0.5, 20, 14), wht, 0, 0.75, 0, 1, 1.05, 0.92); put(G, new THREE.TorusGeometry(0.5, 0.05, 8, 28), blu, 0, 0.72, 0).rotation.x = Math.PI / 2; put(G, new THREE.CylinderGeometry(0.34, 0.2, 0.16, 18), blu, 0, 0.18, 0); const H = new THREE.Group(); H.position.y = 1.55; G.add(H);
  put(H, new THREE.BoxGeometry(0.86, 0.62, 0.6), wht); put(H, new THREE.BoxGeometry(0.72, 0.46, 0.04), dk, 0, 0, 0.3); for (const s of [-1, 1]) { put(H, new THREE.SphereGeometry(0.085, 12, 8), eye, s * 0.17, 0.05, 0.33, 1, 1.2, 0.4); put(H, new THREE.CylinderGeometry(0.1, 0.1, 0.1, 14), blu, s * 0.47, 0, 0).rotation.z = Math.PI / 2; } put(H, new THREE.TorusGeometry(0.1, 0.018, 6, 14, Math.PI), eye, 0, -0.07, 0.33).rotation.z = Math.PI; put(H, new THREE.CylinderGeometry(0.02, 0.02, 0.26, 6), dk, 0, 0.42, 0); put(H, new THREE.SphereGeometry(0.07, 10, 8), glowM(0xff7a1a), 0, 0.57, 0);
  const pl = signBoard(['1+2', '×÷'], 0.42, 0.34, '#2b8a56'); pl.position.set(0, 0.8, 0.475); G.add(pl); const arms = []; for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(s * 0.52, 0.95, 0); G.add(a); put(a, new THREE.CapsuleGeometry(0.07, 0.3, 4, 8), blu, s * 0.06, -0.2, 0); put(a, new THREE.SphereGeometry(0.1, 10, 8), wht, s * 0.08, -0.42, 0); arms.push(a); }
  const tag = nameTag('🧮 수학 로봇 셈봇', '#ffe27a'); tag.material.depthTest = true; tag.scale.set(2.5, 0.7, 1); tag.position.y = 2.75; root.add(tag); return { root, G, H, arms };
}
function buildLaunch() {
  const { x, z } = LAUNCH, y = LAUNCH.y = heightAt(x, z) + 0.36, g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); const con = stdM(0x9aa0aa, 0.9), org = stdM(0xff7a1a, 0.5), wht = stdM(0xf2efe8, 0.6), red = stdM(0xd9463a, 0.5);
  const pad = put(g, new THREE.CylinderGeometry(7, 7.4, 0.9, 40), con, 0, -0.45, 0); pad.receiveShadow = true; const c = document.createElement('canvas'); c.width = c.height = 512; const q = c.getContext('2d'); q.fillStyle = '#8a9099'; q.fillRect(0, 0, 512, 512); q.strokeStyle = '#ffd23a'; q.lineWidth = 16; q.beginPath(); q.arc(256, 256, 232, 0, 7); q.stroke(); q.strokeStyle = '#fff'; q.lineWidth = 8; q.beginPath(); q.arc(256, 256, 120, 0, 7); q.stroke(); q.fillStyle = '#fff'; q.font = '46px Jua, sans-serif'; q.textAlign = 'center'; q.fillText('제주 우주 발사장', 256, 440);
  const ct = new THREE.CanvasTexture(c); ct.colorSpace = THREE.SRGBColorSpace; const top = put(g, new THREE.CircleGeometry(6.98, 48), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.9 }), 0, 0.012, 0); top.rotation.x = -Math.PI / 2; top.rotation.z = Math.PI / 4; top.castShadow = false; top.receiveShadow = true;
  const r = makeRocket(); g.add(r.root); r.root.rotation.y = Math.PI / 4; LAUNCH.rocket = r; st.solids.push({ x, z, r: 1.9 });
  for (const [a, b] of [[-3.6, -3.6]]) { for (const [i, j] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) put(g, new THREE.BoxGeometry(0.16, 11, 0.16), red, a + i, 5.5, b + j); for (let k = 0; k < 8; k++) { put(g, new THREE.BoxGeometry(1.36, 0.1, 1.36), k % 2 ? wht : red, a, k * 1.45 + 0.4, b); } const arm = put(g, new THREE.BoxGeometry(2.6, 0.2, 0.5), org, a + 1.4, 6.2, b + 1.4); arm.rotation.y = -Math.PI / 4; put(g, new THREE.SphereGeometry(0.2, 10, 8), glowM(0xff3b3b), a, 11.2, b); st.solids.push({ x: x + a, z: z + b, r: 0.95 }); }
  const s = signBoard(['🚀 제주 우주 발사장', '수학 도전 탑을 통과하면', '태양계 여행을 떠나요!'], 4.4, 2.0, '#26324f'); s.position.set(6.4, 2.3, -2.2); s.rotation.y = 0.5; g.add(s); const s2 = signBoard(['🚀 제주 우주 발사장', '수학 도전 탑을 통과하면', '태양계 여행을 떠나요!'], 4.4, 2.0, '#26324f'); s2.position.set(6.4 - Math.sin(0.5) * 0.135, 2.3, -2.2 - Math.cos(0.5) * 0.135); s2.rotation.y = 0.5 + Math.PI; g.add(s2); const bk = put(g, new THREE.BoxGeometry(4.6, 2.2, 0.1), stdM(0xd9b45a, 0.6), 6.4 - Math.sin(0.5) * 0.07, 2.3, -2.2 - Math.cos(0.5) * 0.07); bk.rotation.y = 0.5; for (const k of [-1, 1]) put(g, new THREE.CylinderGeometry(0.1, 0.1, 4.0, 10), stdM(0x6b3f22, 0.8), 6.4 + Math.cos(0.5) * k * 2.38 - 0.03, 1.5, -2.2 - Math.sin(0.5) * k * 2.38 - 0.06);
  st.floors.push({ x, z, r: 7, y }); const b = LAUNCH.bot = makeMathBot(); b.x = x + 3.4; b.z = z + 4.4; b.root.position.set(3.4, 0, 4.4); b.root.rotation.y = 0.6; g.add(b.root); st.solids.push({ x: b.x, z: b.z, r: 0.5 });
  const beam = put(g, new THREE.CylinderGeometry(0.5, 0.5, 40, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), 0, 30, 0); LAUNCH.beam = beam; LAUNCH.group = g;
}
function updateLaunch(dt) {
  const b = LAUNCH.bot, t = performance.now() * 0.001; b.G.position.y = 0.1 + Math.sin(t * 2) * 0.06; b.H.rotation.y = Math.sin(t * 0.8) * 0.2; b.arms[1].rotation.z = Math.sin(t * 5) > 0.2 ? 2.2 + Math.sin(t * 9) * 0.3 : 0.2; if (Math.hypot(me.pos.x - b.x, me.pos.z - b.z) < 9) b.root.rotation.y = Math.atan2(me.pos.x - b.x, me.pos.z - b.z);
  if (cine) stepLaunch(dt); else { const rk = LAUNCH.rocket.root; rk.visible = Math.hypot(camera.position.x - LAUNCH.x, camera.position.z - LAUNCH.z) > 2.6 || camera.position.y > LAUNCH.y + 12; }
}
// 가까이에서 할 수 있는 일들 (발사장 · 달)
function extraThings(list) {
  const room = extras?.room;
  if (room?.moon) { const e = list.find(o => o.label.includes('밖으로')); if (e) { e.label = '🚀 우주선 타고 떠나기'; e.r = 4; e.use = () => { if (riding) dismount(); fadeDo(() => enterSpace('moon')); }; } for (const n of MOON.npcs) list.push({ x: n.x, z: n.z, r: 3.2, label: (study.moonTalk || []).includes(n.spot.id.slice(5)) ? `${n.icon} ${josa(n.spot.npc.name, '과', '와')} 문제 풀기` : `${n.icon} ${n.spot.npc.name}의 이야기 듣기`, use: () => ((study.moonTalk || []).includes(n.spot.id.slice(5)) ? npcQuiz(n) : openTalk(n)) }); return; }
  if (room || cine) return;
  const b = LAUNCH.bot; list.push({ x: b.x, z: b.z, r: 3.2, label: '🤖 셈봇의 수학 도전 탑', use: () => openStudy('tower') });
  if (Math.hypot(me.pos.x - LAUNCH.x, me.pos.z - LAUNCH.z) < 5) list.push({ x: LAUNCH.x, z: LAUNCH.z, r: 4.6, label: bag.pass > Date.now() ? '🚀 우주선 타기 (우주로 출발!)' : '🔒 우주선 (탑승권이 필요해요)', use: boardRocket });
}
function boardRocket() {
  if (!(bag.pass > Date.now())) { toast('🎫 수학 도전 탑 5단계를 통과하면 우주선 탑승권을 받아요!'); openStudy('tower'); return; }
  if (riding) dismount(); if (me.seat) standUp();
  if (renderer.xr.isPresenting) { tone(110, 1.2, 'sawtooth', 0.05); fadeDo(() => enterSpace('earth')); return; }
  cine = { t: 0, n: 4 }; LAUNCH.rocket.root.visible = true; keys.clear(); document.exitPointerLock?.(); me.doll.root.visible = false; $('#hud').classList.remove('show');
}
function stepLaunch(dt) {
  const c = cine, r = LAUNCH.rocket; c.t += dt; const n = Math.ceil(3 - c.t); if (n !== c.n && n > 0) { c.n = n; toast(`🚀 ${n}`, true); tone(520, 0.2, 'square', 0.05); } if (c.t > 3 && !c.go) { c.go = true; toast('발사!', true); r.flame.visible = true; tone(80, 3.5, 'sawtooth', 0.09); tone(55, 4, 'sawtooth', 0.09); }
  const u = Math.max(0, c.t - 3), h = u * u * 4.2; r.root.position.y = h; r.root.position.x = c.t > 2.4 && u < 1.2 ? (Math.random() - 0.5) * 0.06 : 0; if (c.go) { r.flame.scale.set(1, 1 + Math.random() * 0.4 + Math.min(1.5, u * 0.4), 1); if (Math.random() < 0.7) puff(LAUNCH.x + (Math.random() - 0.5) * 5, LAUNCH.y + 0.3 + Math.random(), LAUNCH.z + (Math.random() - 0.5) * 5, 0.09, 1.2); }
  me.pos.set(LAUNCH.x + 6, LAUNCH.y, LAUNCH.z + 6); if (c.t > 7.4 && !c.end) { c.end = true; fadeDo(() => { cine = null; r.root.position.set(0, 0, 0); r.flame.visible = false; me.doll.root.visible = true; enterSpace('earth'); }); }
}
function cineCam() { const c = cine, h = LAUNCH.rocket.root.position.y; me.doll.root.visible = false; camera.position.set(LAUNCH.x + 16 - Math.min(5, c.t), LAUNCH.y + 3 + h * 0.35, LAUNCH.z + 19 - Math.min(5, c.t)); camera.lookAt(LAUNCH.x, LAUNCH.y + 5 + h, LAUNCH.z); }
