// ================================================================== 우주: 태양계 탐험 (자전 · 공전 · 행성 공부)
// 크기와 거리는 보기 좋게 줄였지만, 자전·공전하는 데 걸리는 시간의 비율은 실제와 같다
const BODIES = {
  sun: { name: '태양', icon: '☀️', r: 9, dist: 0, year: 0, rot: 25, tilt: 7, col: 0xffc24a, size: '지구 지름의 약 109배', rotT: '약 25일', yearT: '— (태양계의 한가운데)', moons: '행성 8개가 둘레를 돌아요', facts: ['스스로 빛과 열을 내는 별이에요.', '표면 온도가 약 6,000℃나 돼요.', '지구의 생물이 살 수 있게 빛과 열을 보내 줘요.', '눈으로 직접 보면 눈을 다쳐요. 절대 안 돼요!'] },
  mercury: { name: '수성', icon: '🪨', r: 0.9, dist: 20, year: 88, rot: 58.6, tilt: 0, col: 0xb8aaa0, size: '지구 지름의 약 0.4배 (가장 작아요)', rotT: '약 59일', yearT: '약 88일', moons: '없어요', facts: ['태양에서 가장 가까운 행성이에요.', '행성 가운데 가장 작아요.', '공기가 거의 없어 낮에는 약 430℃, 밤에는 영하 약 180℃예요.', '달처럼 구덩이가 많아요.'] },
  venus: { name: '금성', icon: '🌕', r: 1.5, dist: 28, year: 224.7, rot: -243, tilt: 3, col: 0xf2d08a, size: '지구와 비슷해요 (약 0.95배)', rotT: '약 243일 (거꾸로 돌아요!)', yearT: '약 225일', moons: '없어요', facts: ['태양계에서 가장 뜨거워요. 약 460℃!', '두꺼운 구름과 공기가 열을 가두어요.', '새벽이나 저녁에 밝게 보여서 「샛별」이라고 불러요.', '다른 행성과 반대 방향으로 돌아 해가 서쪽에서 떠요.'] },
  earth: { name: '지구', icon: '🌏', r: 1.6, dist: 38, year: 365.25, rot: 0.9973, tilt: 23.4, col: 0x4aa8ff, size: '지름 약 12,700 km', rotT: '하루 (약 24시간)', yearT: '1년 (약 365일)', moons: '1개 (달)', facts: ['우리가 사는 파란 행성이에요.', '표면의 약 70%가 바다예요.', '물과 공기, 알맞은 온도가 있어 생물이 살아요.', '스스로 돌아서(자전) 낮과 밤이 생겨요.'] },
  moon: { name: '달', icon: '🌙', r: 0.46, dist: 4.2, year: 27.3, rot: 27.3, tilt: 0, col: 0xdcdce4, size: '지구 지름의 약 4분의 1', rotT: '약 27일', yearT: '약 27일 (지구 둘레를 돌아요)', moons: '지구의 하나뿐인 위성', facts: ['지구 둘레를 도는 위성이에요.', '끌어당기는 힘이 지구의 약 6분의 1이라 높이 뛸 수 있어요.', '공기와 물이 없어 소리가 전달되지 않아요.', '1969년에 사람이 처음 발을 디뎠어요.'] },
  mars: { name: '화성', icon: '🔴', r: 1.15, dist: 50, year: 687, rot: 1.026, tilt: 25, col: 0xe8744a, size: '지구 지름의 약 0.5배', rotT: '약 24시간 37분', yearT: '약 687일', moons: '2개', facts: ['녹슨 철이 섞인 흙 때문에 붉게 보여요.', '태양계에서 가장 높은 화산 「올림푸스 산」이 있어요.', '극지방에 하얀 얼음이 있어요.', '탐사 로봇들이 돌아다니며 조사하고 있어요.'] },
  jupiter: { name: '목성', icon: '🟠', r: 5, dist: 70, year: 4333, rot: 0.4135, tilt: 3, col: 0xe0b080, size: '지구 지름의 약 11배 (가장 커요!)', rotT: '약 10시간 (가장 빨라요!)', yearT: '약 12년', moons: '90개가 넘어요', facts: ['태양계에서 가장 큰 행성이에요.', '대부분 기체로 되어 있어 땅이 없어요.', '붉은 점 「대적점」은 지구보다 큰 소용돌이 폭풍이에요.', '가장 빨리 자전해서 줄무늬가 생겼어요.'] },
  saturn: { name: '토성', icon: '🪐', r: 4.2, dist: 94, year: 10759, rot: 0.444, tilt: 26.7, col: 0xe8d29a, size: '지구 지름의 약 9배', rotT: '약 11시간', yearT: '약 29년', moons: '270개가 넘어요 (가장 많아요)', facts: ['크고 아름다운 고리가 있어요.', '고리는 얼음과 돌 조각으로 이루어졌어요.', '물보다 가벼워서 아주 큰 바다가 있다면 물에 떠요.', '위성 「타이탄」에는 두꺼운 공기가 있어요.'] },
  uranus: { name: '천왕성', icon: '🔵', r: 2.6, dist: 116, year: 30687, rot: 0.718, tilt: 97.8, col: 0x9fe6ea, size: '지구 지름의 약 4배', rotT: '약 17시간', yearT: '약 84년', moons: '20개가 넘어요', facts: ['옆으로 누워서 데굴데굴 굴러가듯 돌아요.', '메테인이라는 기체 때문에 청록색으로 보여요.', '아주 추운 얼음 행성이에요. 영하 200℃보다 더 추워요.', '희미하고 가는 고리가 있어요.'] },
  neptune: { name: '해왕성', icon: '🌀', r: 2.5, dist: 136, year: 60190, rot: 0.671, tilt: 28.3, col: 0x4a78f0, size: '지구 지름의 약 4배', rotT: '약 16시간', yearT: '약 165년', moons: '10개가 넘어요', facts: ['태양에서 가장 먼 행성이에요.', '태양계에서 바람이 가장 세게 불어요.', '태양 빛이 닿는 데 약 4시간이 걸려요.', '1846년에 발견된 뒤 이제 겨우 한 바퀴를 조금 넘게 돌았어요.'] },
};
const BODY_IDS = Object.keys(BODIES);
const SP_SPEEDS = [['⏸ 멈춤', 0], ['1초 = 1시간', 1 / 24], ['1초 = 6시간', 0.25], ['1초 = 1일', 1], ['1초 = 10일', 10], ['1초 = 1달', 30], ['1초 = 1년', 365.25]];

// ---- 행성 무늬 그리기
const LANDS = [[[-168, 66], [-140, 70], [-95, 72], [-80, 63], [-56, 52], [-70, 43], [-81, 30], [-97, 26], [-88, 18], [-80, 8], [-95, 16], [-110, 24], [-124, 40], [-130, 55], [-155, 58]], [[-55, 60], [-20, 70], [-20, 82], [-60, 82]], [[-80, 8], [-60, 10], [-35, -6], [-40, -22], [-58, -38], [-68, -55], [-75, -48], [-71, -18], [-81, -5]], [[-17, 15], [-6, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -5], [35, -22], [20, -35], [12, -17], [9, 4], [-8, 5]],
  [[-9, 37], [-9, 43], [0, 49], [8, 55], [5, 61], [25, 71], [60, 70], [100, 77], [140, 73], [180, 68], [162, 58], [140, 53], [130, 42], [122, 39], [121, 30], [109, 20], [105, 9], [100, 14], [98, 8], [90, 22], [80, 9], [72, 20], [58, 25], [52, 14], [43, 13], [35, 30], [36, 36], [27, 37], [22, 38], [14, 45], [8, 44]], [[125, 39], [128, 39], [129.5, 36], [128, 34.5], [126, 34.5]], [[131, 32], [136, 34], [141, 36], [144, 44], [140, 42], [137, 37]], [[114, -22], [131, -12], [142, -11], [153, -27], [147, -38], [130, -32], [115, -34]], [[95, 5], [105, -5], [118, -8], [118, 4], [109, 2]], [[131, -2], [150, -8], [140, -9]], [[44, -14], [50, -16], [46, -25]], [[-6, 50], [1, 52], [-3, 58]], [[172, -35], [178, -38], [168, -46]]];
function planetTex(id) {
  const W = XR_LITE ? 512 : 1024, H = W / 2, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), R = rng(id.length * 77 + id.charCodeAt(0)), k = W / 1024;
  const fill = (col) => { g.fillStyle = col; g.fillRect(0, 0, W, H); };
  const blot = (n, cols, r0, r1, al = 0.35) => { for (let i = 0; i < n; i++) { const x = R() * W, y = R() * H, r = (r0 + R() * (r1 - r0)) * k; g.globalAlpha = al * (0.4 + R() * 0.6); g.fillStyle = cols[Math.floor(R() * cols.length)]; for (const dx of [-W, 0, W]) { g.beginPath(); g.ellipse(x + dx, y, r * (1.3 + Math.abs(y / H - 0.5) * 2), r, R() * 3, 0, 7); g.fill(); } } g.globalAlpha = 1; };
  const crater = (n) => { for (let i = 0; i < n; i++) { const x = R() * W, y = H * 0.08 + R() * H * 0.84, r = (3 + R() * R() * 30) * k; g.globalAlpha = 0.5; g.fillStyle = 'rgba(40,36,44,.5)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1, r * 0.16); g.beginPath(); g.arc(x, y, r, 2.4, 5.6); g.stroke(); } g.globalAlpha = 1; };
  const bands = (cols, wob) => { let y = 0, i = 0; while (y < H) { const h = H * (0.035 + R() * 0.07); g.fillStyle = cols[i++ % cols.length]; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += 16) g.lineTo(x, y + Math.sin(x / W * Math.PI * 2 * (3 + i % 4)) * wob * k); g.lineTo(W, H); g.lineTo(0, H); g.fill(); y += h; } };
  if (id === 'sun') { fill('#ffb02a'); blot(260, ['#ffe27a', '#ff8a1a', '#fff0b0', '#ff7010'], 8, 46, 0.4); }
  else if (id === 'mercury') { fill('#a89c94'); blot(160, ['#8a7e78', '#c4b8ae', '#76706e'], 10, 50); crater(150); }
  else if (id === 'venus') { bands(['#f0d090', '#e8c078', '#f8e2b0', '#e2b468'], 14); blot(90, ['#fff2cc', '#d8a860'], 20, 70, 0.25); }
  else if (id === 'earth') {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2a6ab8'); gr.addColorStop(0.5, '#1f86d6'); gr.addColorStop(1, '#2a6ab8'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const X = (lo) => (lo + 180) / 360 * W, Y = (la) => (90 - la) / 180 * H;
    for (const p of LANDS) { g.beginPath(); p.forEach(([a, b], i) => (i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b)))); g.closePath(); g.fillStyle = '#4aa84e'; g.strokeStyle = '#4aa84e'; g.lineWidth = 6 * k; g.lineJoin = 'round'; g.stroke(); g.fill(); g.save(); g.clip(); for (let i = 0; i < 40; i++) { const q = p[Math.floor(R() * p.length)]; g.globalAlpha = 0.4; g.fillStyle = Math.abs(q[1]) < 34 && Math.abs(q[1]) > 12 ? '#d8b86a' : '#2f8a3e'; g.beginPath(); g.arc(X(q[0]) + (R() - 0.5) * 90 * k, Y(q[1]) + (R() - 0.5) * 70 * k, (8 + R() * 26) * k, 0, 7); g.fill(); } g.restore(); g.globalAlpha = 1; }
    g.fillStyle = '#f4f9ff'; g.fillRect(0, Y(-71), W, H); g.fillRect(0, 0, W, Y(80)); blot(110, ['#ffffff'], 2, 8, 0.45);
  } else if (id === 'moon') { fill('#c9c9d0'); blot(26, ['#8c8c98', '#7f7f8c'], 30, 90, 0.5); crater(210); }
  else if (id === 'mars') { fill('#d9683c'); blot(150, ['#b84a2a', '#e88a58', '#a04028', '#f0a070'], 12, 70); crater(50); g.fillStyle = '#fff8f2'; g.fillRect(0, 0, W, H * 0.05); g.fillRect(0, H * 0.96, W, H); }
  else if (id === 'jupiter') { bands(['#e8d0a8', '#c89468', '#f2e2c4', '#b87850', '#dcb888'], 5); blot(120, ['#fff2dc', '#a86a48'], 4, 16, 0.35); g.save(); g.translate(W * 0.62, H * 0.63); g.scale(1.7, 1); for (const [r, col] of [[44, '#f6e4cc'], [36, '#d0603c'], [22, '#b84428'], [10, '#e07a50']]) { g.fillStyle = col; g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.fill(); } g.restore(); }
  else if (id === 'saturn') bands(['#ecd8a4', '#dcc288', '#f6e8c0', '#d0b478'], 3);
  else if (id === 'uranus') { fill('#a6e8ea'); bands(['#a6e8ea', '#9ae0e6', '#b2eeee'], 2); }
  else if (id === 'neptune') { fill('#3f6fe8'); bands(['#3f6fe8', '#355fd8', '#5080f2'], 5); blot(20, ['#ffffff', '#cfe0ff'], 6, 26, 0.4); g.fillStyle = '#2a48b0'; g.beginPath(); g.ellipse(W * 0.4, H * 0.6, 50 * k, 24 * k, 0, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
function glowTex(a, b) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, a); r.addColorStop(0.35, b); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
function starField(n, rad, seed) {
  const p = new Float32Array(n * 3), c = new Float32Array(n * 3), R = rng(seed);
  for (let i = 0; i < n; i++) { const u = R() * 2 - 1, a = R() * 6.283, s = Math.sqrt(1 - u * u), band = i % 3 === 0 ? 0.18 : 1; const v = new THREE.Vector3(s * Math.cos(a), u * band, s * Math.sin(a)).normalize().applyAxisAngle(new THREE.Vector3(1, 0, 0.4).normalize(), 0.9).multiplyScalar(rad); p.set([v.x, v.y, v.z], i * 3); const b = 0.35 + R() * R() * 1.3, h = R(); c.set([b * (h < 0.2 ? 1 : 0.9), b * 0.92, b * (h > 0.6 ? 1.1 : 0.85)], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ size: XR_LITE ? 2.4 : 2, sizeAttenuation: false, vertexColors: true, fog: false, depthWrite: false })); m.frustumCulled = false; return m;
}
function nameTag(text, color = '#ffffff') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 72; const g = c.getContext('2d'); g.font = '44px Jua, sans-serif'; for (let z = 44; g.measureText(text).width > 216 && z > 18;) g.font = `${z -= 2}px Jua, sans-serif`; const w = Math.min(248, g.measureText(text).width + 40);
  g.fillStyle = 'rgba(10,14,34,.72)'; g.beginPath(); g.roundRect(128 - w / 2, 4, w, 62, 26); g.fill(); g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 37);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, fog: false, transparent: true })); s.renderOrder = 40; s.scale.set(3.55, 1, 1); return s;
}
// ---- 로켓 모양 (발사장과 우주에서 같이 쓴다). 원점 = 바닥, 높이 약 10
function makeRocket() {
  const G = new THREE.Group(), wht = stdM(0xf6f3ec, 0.35), org = stdM(0xff7a1a, 0.4), blue = stdM(0x2f6fb5, 0.4), dk = stdM(0x30343c, 0.5), L = (pts) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 28);
  put(G, L([[0, 1], [1.05, 1], [1.4, 2], [1.55, 3.6], [1.5, 5.4], [1.25, 7.1], [1.02, 7.9]]), wht); put(G, L([[1.02, 7.9], [0.8, 8.6], [0.45, 9.4], [0.12, 10], [0, 10.1]]), org); put(G, new THREE.CylinderGeometry(1.56, 1.52, 0.35, 28), org, 0, 3, 0); put(G, new THREE.CylinderGeometry(0.75, 1.05, 0.8, 20), dk, 0, 0.75, 0);
  const win = stdM(0x8fe4ff, 0.1, { emissive: 0x2a7f9a }); for (const y of [6.3, 4.7]) { const t = put(G, new THREE.TorusGeometry(0.48, 0.1, 10, 24), blue, 0, y, y > 5 ? 1.33 : 1.5); t.rotation.x = y > 5 ? -0.12 : 0; put(G, new THREE.CircleGeometry(0.46, 24), win, 0, y, y > 5 ? 1.36 : 1.54); }
  const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.lineTo(1.5, -1.5); fs.lineTo(1.5, 0.2); fs.lineTo(0, 2.4); fs.closePath(); const fg = new THREE.ExtrudeGeometry(fs, { depth: 0.16, bevelEnabled: false }); fg.translate(0, 0, -0.08);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, f = put(G, fg, org, Math.cos(a) * 1.25, 1.7, -Math.sin(a) * 1.25); f.rotation.y = a; }
  const cv0 = document.createElement('canvas'); cv0.width = 256; cv0.height = 96; const cg = cv0.getContext('2d'); cg.fillStyle = '#f6f3ec'; cg.fillRect(0, 0, 256, 96); cg.fillStyle = '#2f6fb5'; cg.font = '64px Jua, sans-serif'; cg.textAlign = 'center'; cg.textBaseline = 'middle'; cg.fillText('제주 1호', 128, 50);
  const flame = new THREE.Group(); flame.position.y = 0.4; G.add(flame); put(flame, new THREE.ConeGeometry(0.8, 3.4, 16), glowM(0xff8a1a, 0.85), 0, -1.7, 0).rotation.x = Math.PI; put(flame, new THREE.ConeGeometry(0.42, 2.1, 14), glowM(0xfff3b0), 0, -1.05, 0).rotation.x = Math.PI; flame.visible = false;
  return { root: G, flame };
}

// ---------------------------------------------------------------- 우주 장면
const space = { on: false, sc: null, b: {}, sel: 'earth', mode: 'focus', days: 0, sp: 1, yaw: 0.8, pitch: 0.25, dist: 7, t0: 0, lesson: -1, lq: null, trip: null, near: null, ship: null, vel: new THREE.Vector3(), camP: new THREE.Vector3(), info: true,
  key() { return [this.sel, this.mode, this.sp, this.lesson, study.stars.length, Math.floor(this.days - this.t0)].join(','); } };
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _q1 = new THREE.Quaternion();
function buildSpace() {
  const sc = space.sc = new THREE.Scene(); sc.background = new THREE.Color(0.004, 0.006, 0.016);
  sc.add(starField(XR_LITE ? 1400 : 3600, 1500, 9), new THREE.AmbientLight(0xffffff, 0.28)); const pl = new THREE.PointLight(0xfff4e0, 4.2, 0, 0); sc.add(pl);
  const seg = XR_LITE ? 28 : 48;
  for (const id of BODY_IDS) {
    const d = BODIES[id], tilt = new THREE.Group(), pos = new THREE.Group(); sc.add(pos); pos.add(tilt); tilt.rotation.z = -d.tilt * Math.PI / 180;
    const map = planetTex(id), mesh = new THREE.Mesh(new THREE.SphereGeometry(d.r, seg, seg / 2), id === 'sun' ? new THREE.MeshBasicMaterial({ map, color: new THREE.Color(2.2, 1.7, 1.15) }) : new THREE.MeshStandardMaterial({ map, roughness: id === 'earth' ? 0.65 : 0.9 })); tilt.add(mesh);
    const o = { id, d, pos, tilt, mesh, a0: d.dist * 1.7, spin: 0 };
    if (id === 'sun') { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,236,170,.9)', 'rgba(255,150,40,.35)'), blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.setScalar(44); pos.add(s); }
    if (id === 'earth') {
      const at0 = new THREE.Mesh(new THREE.SphereGeometry(d.r * 1.045, seg, seg / 2), new THREE.MeshStandardMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.16, depthWrite: false })); tilt.add(at0);
      const la = 37 * Math.PI / 180, lo = 127.5 * Math.PI / 180; o.pin = new THREE.Group(); o.pin.position.set(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo)).multiplyScalar(d.r * 1.01); mesh.add(o.pin); put(o.pin, new THREE.SphereGeometry(0.05, 10, 8), glowM(0xff3355)); o.pinTag = nameTag('🇰🇷 대한민국', '#ffe27a'); sc.add(o.pinTag);
    }
    if (id === 'saturn' || id === 'uranus') {
      const c = document.createElement('canvas'); c.width = 256; c.height = 8; const g = c.getContext('2d'), R = rng(5); for (let x = 0; x < 256; x++) { const a = id === 'uranus' ? (x > 215 && x < 232 ? 0.45 : 0.04) : x > 150 && x < 168 ? 0.05 : 0.45 + R() * 0.5; g.fillStyle = `rgba(${200 + R() * 45},${180 + R() * 40},${140 + R() * 50},${a})`; g.fillRect(x, 0, 1, 8); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const r0 = d.r * 1.35, r1 = d.r * 2.25, rg = new THREE.RingGeometry(r0, r1, 90, 1), p = rg.attributes.position, uv = rg.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) - r0) / (r1 - r0), 0.5);
      const ring = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, transparent: true, depthWrite: false, color: id === 'saturn' ? 0xffffff : 0xbfe8ee })); ring.rotation.x = Math.PI / 2; tilt.add(ring);
    }
    // 자전축
    o.axis = new THREE.Group(); tilt.add(o.axis); put(o.axis, new THREE.CylinderGeometry(d.r * 0.018, d.r * 0.018, d.r * 2.9, 6), glowM(0xffe27a, 0.9)); const arrow = put(o.axis, new THREE.TorusGeometry(d.r * 0.3, d.r * 0.022, 6, 28, 4.6), glowM(0xffe27a, 0.9), 0, d.r * 1.28, 0); arrow.rotation.x = Math.PI / 2; put(o.axis, new THREE.ConeGeometry(d.r * 0.07, d.r * 0.16, 8), glowM(0xffe27a), d.r * 0.3, d.r * 1.28, 0).rotation.x = d.rot > 0 ? -Math.PI / 2 : Math.PI / 2; o.axis.visible = false;
    if (d.dist) { const pts = []; for (let i = 0; i < 180; i++) { const a = i / 180 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * d.dist, 0, -Math.sin(a) * d.dist)); } o.orbit = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: d.col, transparent: true, opacity: 0.4 })); sc.add(o.orbit); }
    o.tag = nameTag(d.name); sc.add(o.tag); space.b[id] = o;
  }
  const ship = makeRocket(); ship.root.rotation.x = Math.PI / 2; ship.root.position.z = -5; const sg = new THREE.Group(); sg.add(ship.root); sc.add(sg); space.ship = sg; space.flame = ship.flame;
  space.post = createPost(renderer, sc, camera); space.post.bloom.threshold = 1.1; space.post.setQuality(Q);
}
function stepSpace(dt) {
  const v = SP_SPEEDS[space.sp][1]; space.days += dt * v;
  for (const id of BODY_IDS) {
    const o = space.b[id], d = o.d; let a = 0;
    if (d.dist) { a = o.a0 + space.days / d.year * Math.PI * 2; o.pos.position.set(Math.cos(a) * d.dist, 0, -Math.sin(a) * d.dist); if (id === 'moon') { o.pos.position.add(space.b.earth.pos.position); o.orbit.position.copy(space.b.earth.pos.position); } }
    if (id === 'moon') o.mesh.rotation.y = a + Math.PI; else { const w = Math.PI * 2 / d.rot * v; o.spin += Math.max(-7, Math.min(7, w)) * dt; o.mesh.rotation.y = o.spin; }
    const sel = space.sel === id && space.mode !== 'over'; o.axis.visible = sel && id !== 'sun' && space.mode === 'focus'; if (o.orbit) o.orbit.material.opacity = space.sel === id ? 0.95 : id === 'moon' && space.mode === 'over' ? 0 : 0.35;
  }
  // 한국이 낮인지 밤인지, 몇 시쯤인지
  const e = space.b.earth; e.mesh.updateWorldMatrix(true, false); _v1.set(0, 0, 0); e.mesh.worldToLocal(_v1); const lonS = Math.atan2(-_v1.z, _v1.x) * 180 / Math.PI; space.hour = (((127.5 - lonS) / 15 + 12) % 24 + 24) % 24;
}
const bodyPos = (id) => space.b[id].pos.position;
function spaceCam(dt) {
  const o = space.b[space.sel], S = space.ship, want = _v2, look = _v3, dir = (yaw, pit, out) => out.set(Math.sin(yaw) * Math.cos(pit), Math.sin(pit), Math.cos(yaw) * Math.cos(pit));
  let k = 5; space.flame.visible = space.mode === 'trip' || space.mode === 'free' && space.vel.length() > 2; space.flame.scale.y = 1 + Math.sin(performance.now() * 0.03) * 0.2;
  if (space.mode === 'over') { look.set(0, 0, 0); dir(space.yaw, space.pitch, want).multiplyScalar(space.dist); S.visible = false; }
  else if (space.mode === 'trip') {
    const T = space.trip; T.t = Math.min(1, T.t + dt / T.len); const u = T.t * T.t * (3 - 2 * T.t), to = bodyPos(space.sel); S.visible = true;
    const off = T.off.clone().multiplyScalar(o.d.r * 1.9 + 0.8); _v1.copy(S.position); S.position.lerpVectors(T.from, off.add(to), u); S.position.y += Math.sin(u * Math.PI) * T.arc; const d = _v1.subVectors(S.position, _v1); if (d.lengthSq() > 1e-7) { _q1.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize()); S.quaternion.slerp(_q1, Math.min(1, dt * 6)); }
    const fw = new THREE.Vector3(0, 0, 1).applyQuaternion(S.quaternion), sz = S.scale.x * 10; look.copy(S.position).addScaledVector(fw, sz * 2); want.copy(S.position).addScaledVector(fw, -sz * 2.6); want.y += sz * 1.0; k = 4;
    S.scale.setScalar(T.s0 + (shipScale(space.sel) - T.s0) * u);
    if (T.t >= 1) { space.mode = 'focus'; space.dist = o.d.r * 3.4 + 0.6; space.yaw = Math.atan2(want.x - to.x, want.z - to.z); space.pitch = 0.22; tone(880, 0.15, 'sine', 0.06); if (xr) spaceFace(); drawSpace(); }
  } else if (space.mode === 'free') {
    dir(space.yaw, space.pitch, _v1); const sz = S.scale.x * 10; look.copy(S.position); want.copy(S.position).addScaledVector(_v1, sz * 3.4); want.y += sz * 0.7; k = 9;
  } else {
    const to = bodyPos(space.sel), a = performance.now() * 0.00016, r = o.d.r * 1.9 + 0.8; S.visible = true; S.scale.setScalar(shipScale(space.sel));
    S.position.set(to.x + Math.cos(a) * r, to.y + Math.sin(a * 1.3) * r * 0.25, to.z - Math.sin(a) * r); S.rotation.set(0, a + Math.PI, 0); look.copy(to); dir(space.yaw, space.pitch, want).multiplyScalar(space.dist).add(to);
    // 화면 오른쪽 설명 카드에 가리지 않게 조금 왼쪽에
    if (!renderer.xr.isPresenting && innerWidth > 900) { _v1.set(Math.cos(space.yaw), 0, -Math.sin(space.yaw)).multiplyScalar(space.dist * 0.17); look.add(_v1); want.add(_v1); }
    k = 5; if (space.last) { _v1.subVectors(to, space.last); if (_v1.length() < 30) space.camP.add(_v1); }   // 행성이 움직인 만큼 같이 움직인다
  }
  (space.last = space.last || new THREE.Vector3()).copy(bodyPos(space.sel));
  space.camP.lerp(want, Math.min(1, dt * k)); (space.lookP = space.lookP || look.clone()).copy(look);
  if (renderer.xr.isPresenting) { xr.rig.position.set(space.camP.x, space.camP.y - 1.3, space.camP.z); xr.rig.rotation.set(0, xr.yaw, 0); }
  else { camera.position.copy(space.camP); camera.up.set(0, 1, 0); camera.lookAt(look); }
  // 이름표는 거리에 맞춰 크기를 바꾼다
  for (const id of BODY_IDS) { const b = space.b[id], p = b.pos.position, d = p.distanceTo(space.camP), s = d * (innerWidth < 700 ? 0.032 : 0.022); b.tag.scale.set(s * 3.55, s, 1); b.tag.position.set(p.x, p.y + b.d.r * (id === 'saturn' ? 1.3 : 1.12) + s * 0.8, p.z); b.tag.visible = !(space.mode === 'focus' && space.sel === id) && !(id === 'moon' && d > 45) && d > b.d.r * 2; }
  const e = space.b.earth, sh = space.sel === 'earth' && space.mode === 'focus'; e.pinTag.visible = sh; if (sh) { e.pin.getWorldPosition(_v1); _v2.subVectors(_v1, bodyPos('earth')).normalize(); const facing = _v2.dot(_v3.subVectors(space.camP, bodyPos('earth')).normalize()); e.pinTag.visible = facing > 0.1; const s = space.dist * 0.05; e.pinTag.scale.set(s * 3.55, s, 1); e.pinTag.position.copy(_v1).addScaledVector(_v2, 0.12); e.pinTag.position.y += s * 0.7; }
}
const shipScale = (id) => 0.018 + BODIES[id].r * 0.02;
function spaceFace() { const to = space.mode === 'over' ? _v1.set(0, 0, 0) : bodyPos(space.sel); xr.yaw = Math.atan2(space.camP.x - to.x, space.camP.z - to.z); }
function goBody(id, quick) {
  if (!space.on) return; const o = space.b[id], S = space.ship, from = S.position.clone(), D = from.distanceTo(bodyPos(id));
  if (id === space.sel && space.mode === 'focus' && !quick) return;
  space.sel = id; space.near = null; tone(520, 0.12); tone(780, 0.2, 'sine', 0.06, 0.1);
  if (quick) { space.mode = 'focus'; space.dist = o.d.r * 3.4 + 0.6; drawSpace(); return; }
  space.mode = 'trip'; space.trip = { t: 0, from, off: from.clone().sub(bodyPos(id)).setY(0).normalize(), len: Math.min(4.2, 2 + D * 0.018), arc: Math.min(26, D * 0.16), s0: S.scale.x }; drawSpace();
}
function overview() { space.mode = 'over'; space.dist = 165; space.pitch = 0.75; space.sp = Math.max(space.sp, 4); if (xr && renderer.xr.isPresenting) { space.camP.set(0, 100, 130); spaceFace(); } drawSpace(); }
function freeFlight() { const S = space.ship, p = bodyPos(space.sel), R0 = BODIES[space.sel].r; space.mode = 'free'; space.near = null; space.vel.set(0, 0, 0); S.visible = true; S.scale.setScalar(Math.max(0.05, shipScale(space.sel))); _v2.copy(p); if (_v2.length() < 1) _v2.set(0.4, 0, 1); _v2.setY(0).normalize(); S.position.copy(p).addScaledVector(_v2, R0 * 2.6 + 3); S.position.y += R0 * 0.8 + 0.5; space.yaw = Math.atan2(_v2.x, _v2.z); space.pitch = 0.12; space.camP.copy(S.position).addScaledVector(_v2, S.scale.x * 40); toast(isMobile ? '🚀 자유 비행! 왼쪽을 끌면 앞으로, 오른쪽을 끌면 방향 바꾸기' : '🚀 자유 비행! W 앞으로 · S 뒤로 · 마우스로 방향 · Shift 더 빨리'); drawSpace(); }
function stepFree(dt) {
  const f = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - stick.dy, r = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) + stick.dx;
  if (space.mode !== 'free') { if ((Math.abs(f) > 0.3 || Math.abs(r) > 0.3) && space.mode === 'focus' && space.lesson < 0) freeFlight(); return; }
  const cp = Math.cos(space.pitch); _v1.set(-Math.sin(space.yaw) * cp, -Math.sin(space.pitch), -Math.cos(space.yaw) * cp); _v2.set(Math.cos(space.yaw), 0, -Math.sin(space.yaw));
  const sp = keys.has('ShiftLeft') ? 55 : 20, S = space.ship; _v3.copy(_v1).multiplyScalar(Math.max(-1, Math.min(1, f)) * sp).addScaledVector(_v2, Math.max(-1, Math.min(1, r)) * sp * 0.6); space.vel.lerp(_v3, Math.min(1, dt * 2)); S.position.addScaledVector(space.vel, dt); if (S.position.length() > 230) S.position.setLength(230);
  _q1.setFromUnitVectors(new THREE.Vector3(0, 0, 1), _v1); S.quaternion.slerp(_q1, Math.min(1, dt * 5));
  let near = null, bd = 1e9; for (const id of BODY_IDS) { const p = bodyPos(id), R0 = BODIES[id].r, d = S.position.distanceTo(p); if (d < R0 * 1.3 + 0.4) S.position.sub(p).setLength(R0 * 1.3 + 0.4).add(p); if (d < R0 * 2.4 + 5 && d - R0 < bd) { bd = d - R0; near = id; } }
  if (near !== space.near) { space.near = near; drawSpace(); }
}
// ---------------------------------------------------------------- 자전·공전 수업
const LESSONS = [
  { t: '자전 — 스스로 돌기', body: 'earth', sp: 2, q: 'spin', text: '지구는 팽이처럼 스스로 빙글빙글 돌아요. 이것을 「자전」이라고 해요. 노란 막대가 자전축이에요. 하루에 한 바퀴를 돌고, 태양 쪽을 향하면 낮, 반대쪽이면 밤이 돼요. 빨간 점 대한민국이 낮인지 밤인지 살펴보세요!', set() { const p = bodyPos('earth'); space.yaw = Math.atan2(-p.x, -p.z) + 1.15; space.pitch = 0.3; space.dist = 6; } },
  { t: '공전 — 태양 둘레 돌기', body: 'earth', sp: 4, over: 1, q: 'orbit', text: '지구는 자전하면서 태양 둘레도 돌아요. 이것을 「공전」이라고 해요. 한 바퀴 도는 데 1년(약 365일)이 걸려요. 파란 선이 지구가 지나가는 길이에요. 위쪽의 숫자가 365일이 될 때까지 지켜보세요!', set() { space.dist = 92; space.pitch = 0.95; } },
  { t: '달도 지구 둘레를 돌아요', body: 'earth', sp: 3, q: 'moon', text: '달은 지구 둘레를 공전해요. 한 바퀴에 약 27일, 거의 한 달이 걸려요. 달은 한 바퀴 공전하는 동안 스스로도 한 바퀴 자전해서, 지구에서는 늘 같은 쪽만 보여요.', set() { space.dist = 13; space.pitch = 0.7; } },
  { t: '누가 더 빨리 돌까?', body: 'earth', sp: 5, over: 1, q: 'race', text: '행성마다 공전하는 데 걸리는 시간이 달라요. 수성은 88일, 지구는 365일, 목성은 약 12년, 해왕성은 약 165년! 태양에서 멀수록 길이 길고 천천히 돌아서 오래 걸려요.', set() { space.dist = 175; space.pitch = 0.85; } },
];
function startLesson(i) {
  const L = LESSONS[i]; space.lesson = i; space.sel = L.body; space.mode = L.over ? 'over' : 'focus'; space.sp = L.sp; space.t0 = space.days; L.set(); if (xr && renderer.xr.isPresenting) { space.camP.copy(L.over ? _v1.set(0, space.dist * 0.7, space.dist * 0.72) : _v1.copy(bodyPos('earth')).add(_v2.set(0, 2, space.dist))); spaceFace(); } drawSpace(); tone(700, 0.12);
}
function lessonQuiz() {
  const L = LESSONS[space.lesson], qs = LESSONQ[L.q]; let i = 0;
  startQuiz({ face: '🔄', title: L.t, sub: `자전과 공전 수업 ${space.lesson + 1} / ${LESSONS.length}`, subjects: ['과학'], limit: qs.length, make: () => qs[i++], onRight: () => `⭕ 정답이에요!  🪙 +${addCoins(20)}`,
    onClose: () => { if (quiz.right < qs.length) return toast('🔁 설명을 다시 보고 한 번 더 도전해요');
      if (space.lesson < LESSONS.length - 1) startLesson(space.lesson + 1);
      else { space.lesson = -1; const first = !study.lessons.includes('spin'); if (first) study.lessons.push('spin'); saveStudy(); fanfare(); confetti(); toast('🎓 자전과 공전 수업 완료!  ' + (first ? grantTimed('rides', 'ufo', 3) + ' + ' : '') + `🪙${addCoins(first ? 100 : 30)}`, true); goBody('earth', true); } } });
}
function bodyQuiz(id) {
  const d = BODIES[id], qs = PLANETQ[id]; let i = 0;
  startQuiz({ face: d.icon, title: `${d.name} 퀴즈`, sub: `모두 맞히면 ${d.name} 별 ⭐을 받아요`, subjects: ['과학'], limit: qs.length, make: () => qs[i++], onRight: () => `⭕ 정답이에요!  🪙 +${addCoins(30)}`,
    onClose: () => { if (quiz.right < qs.length) return; if (!study.stars.includes(id)) { study.stars.push(id); saveStudy(); fanfare(); toast(`⭐ ${d.name} 별을 받았어요! (${study.stars.length}/${BODY_IDS.length})`, true); if (study.stars.length === BODY_IDS.length) setTimeout(() => { confetti(); fanfare(); toast(`🏆 태양계 박사! ${grantTimed('rides', 'ufo', 3)} + ${grantTimed('balloon', 'rocket', 7)} + 🪙${addCoins(300)}`, true); }, 2600); } drawSpace(); } });
}
// ---------------------------------------------------------------- 우주 화면
function drawSpace() {
  if (!space.on) return; const card = $('#spCard'), d = BODIES[space.sel], L = space.lesson >= 0 ? LESSONS[space.lesson] : null; card.innerHTML = '';
  const btn = (t, f, c = '') => { const b = mkEl('button', 'sbtn ' + c, t); b.onclick = () => { tone(640, 0.05); f(); }; return b; };
  if (L) { card.append(mkEl('small', '', `🔄 자전과 공전 수업 ${space.lesson + 1} / ${LESSONS.length}`), mkEl('h3', '', L.t), mkEl('p', '', L.text), btn('✏️ 문제 풀고 다음으로', lessonQuiz, 'main'), btn('수업 그만하기', () => { space.lesson = -1; goBody('earth', true); drawSpace(); })); }
  else if (space.mode === 'over') card.append(mkEl('h3', '', '🛰 태양계 한눈에 보기'), mkEl('p', '', '태양을 가운데 두고 여덟 행성이 돌고 있어요. 안쪽부터 수성·금성·지구·화성·목성·토성·천왕성·해왕성! 안쪽 행성이 더 빨리 도는 것이 보이나요?'), mkEl('p', 'mini', '크기와 거리는 보기 좋게 줄여서 나타냈어요. 도는 빠르기의 비율은 실제와 같아요.'));
  else if (space.mode === 'free') card.append(mkEl('h3', '', '🚀 자유 비행'), mkEl('p', '', space.near ? `${BODIES[space.near].name}에 가까워졌어요!` : '가고 싶은 행성 쪽으로 날아가 보세요.'), ...(space.near ? [btn(`${BODIES[space.near].icon} ${BODIES[space.near].name} 살펴보기 (E)`, () => goBody(space.near), 'main')] : []));
  else {
    card.append(mkEl('h3', '', `${d.icon} ${d.name}` + (study.stars.includes(space.sel) ? ' ⭐' : ''))); const ul = mkEl('ul'); d.facts.forEach(f => ul.append(mkEl('li', '', f))); card.append(ul);
    const tb = mkEl('div', 'stab'); for (const [a, b] of [['📏 크기', d.size], ['🔄 자전', d.rotT], ['🛤 공전', d.yearT], ['🌙 위성', d.moons]]) tb.append(mkEl('b', '', a), mkEl('span', '', b)); card.append(tb);
    if (space.mode === 'focus') { card.append(btn(`✏️ ${d.name} 퀴즈`, () => bodyQuiz(space.sel), 'main')); if (space.sel === 'moon') card.append(btn('🐰 달에 착륙하기', landMoon, 'gold')); }
  }
  const row = $('#spPlanets'); row.innerHTML = ''; for (const id of BODY_IDS) { const b = mkEl('button', (space.sel === id && space.mode !== 'over' ? 'on' : '') + (study.stars.includes(id) ? ' star' : '')); b.append(mkEl('i', '', BODIES[id].icon), mkEl('span', '', BODIES[id].name)); b.onclick = () => { space.lesson = -1; goBody(id); }; row.append(b); }
  const ctl = $('#spCtl'); ctl.innerHTML = '';
  ctl.append(btn('🛰 전체 보기', () => { space.lesson = -1; overview(); }, space.mode === 'over' && !L ? 'on' : ''), btn('🔄 자전·공전 배우기', () => startLesson(0), L ? 'on' : ''), btn('🚀 자유 비행', () => { space.lesson = -1; freeFlight(); }, space.mode === 'free' ? 'on' : ''));
  const sp = mkEl('div', 'spd'); sp.append(btn('−', () => { space.sp = Math.max(0, space.sp - 1); drawSpace(); }), mkEl('b', '', '⏱ ' + SP_SPEEDS[space.sp][0]), btn('+', () => { space.sp = Math.min(SP_SPEEDS.length - 1, space.sp + 1); drawSpace(); })); ctl.append(sp, btn('🌏 지구로 돌아가기', leaveSpace, 'home'));
}
let spHudT = 0;
function spaceHud(dt) {
  spHudT -= dt; if (spHudT > 0) return; spHudT = 0.15; const n = space.days - space.t0, h = Math.floor(space.hour), day = space.hour > 6 && space.hour < 18, f = (x) => (x < 10 ? x.toFixed(1) : Math.floor(x).toLocaleString());
  $('#spTime').textContent = `📅 ${Math.floor(n).toLocaleString()}일 지남 · 🌏 지구 자전 ${f(n)}바퀴 · 공전 ${(n / 365.25).toFixed(2)}바퀴` + (space.sp <= 2 && space.sp > 0 ? ` · 🇰🇷 ${day ? '낮 ☀️' : '밤 🌙'} ${h}시쯤` : ''); $('#spStar').textContent = `⭐ ${study.stars.length} / ${BODY_IDS.length}`;
}
function spaceKey(e) {
  const c = e.code; if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(c)) { keys.add(c); e.preventDefault(); }
  if (c === 'KeyE' && space.near && space.mode === 'free') goBody(space.near); if (c === 'KeyN') toggleMute(); if (c === 'KeyT') openStudy('home');
}
{ let drag = null; canvasEl.addEventListener('pointerdown', (e) => { if (space.on) drag = [e.clientX, e.clientY, e.pointerId]; }); addEventListener('pointerup', () => { drag = null; });
  addEventListener('pointermove', (e) => { if (!space.on || !drag || modalOpen || e.pointerId !== drag[2]) return; if (isMobile && space.mode === 'free' && e.clientX < innerWidth / 2) return; space.yaw -= (e.clientX - drag[0]) * 0.006; space.pitch = Math.max(-1.35, Math.min(1.45, space.pitch + (e.clientY - drag[1]) * 0.005)); drag[0] = e.clientX; drag[1] = e.clientY; });
  canvasEl.addEventListener('wheel', (e) => { if (!space.on) return; const r = space.mode === 'over' ? [40, 260] : [BODIES[space.sel].r * 1.7, BODIES[space.sel].r * 14 + 8]; space.dist = Math.max(r[0], Math.min(r[1], space.dist * (1 + e.deltaY * 0.001))); }, { passive: true }); }
// ---- 드나들기
function enterSpace(at0 = 'earth') {
  if (!space.sc) buildSpace(); space.on = true; space.lesson = -1; keys.clear(); document.exitPointerLock?.(); me.away = true;
  $('#hud').classList.remove('show'); $('#space').classList.add('show'); space.sp = 1; stepSpace(0); space.sel = at0; space.mode = 'focus'; space.dist = BODIES[at0].r * 3.4 + 0.6; space.ship.position.copy(bodyPos(at0)); const p = bodyPos('earth'); space.yaw = Math.atan2(-p.x, -p.z) + 0.9; space.pitch = 0.2;
  space.camP.copy(bodyPos(at0)).add(_v1.set(0, 6, 18)); space.last = null; space.far = camera.far; camera.far = 4000; camera.near = 0.05; camera.updateProjectionMatrix();
  if (xr) { space.sc.add(xr.rig, xr.ring); for (const c of xr.ctrls) space.sc.add(c.dot, c.arc); xr.hud.m.visible = false; } if (!renderer.xr.isPresenting) space.sc.add(camera); else { spaceFace(); xrClose(); xrOpen('space'); }
  space.t0 = space.days; drawSpace(); net.send({ p: [LAUNCH.x, 260, LAUNCH.z], f: 0, k: -1 });
  if (!study.lessons.includes('hello')) { study.lessons.push('hello'); saveStudy(); setTimeout(() => toast('🚀 우주에 왔어요! 아래에서 행성을 고르면 우주선이 날아가요. 「🔄 자전·공전 배우기」부터 해 볼까요?', true), 700); }
}
function exitSpace() {
  space.on = false; me.away = false; $('#space').classList.remove('show'); $('#hud').classList.add('show'); camera.far = space.far; camera.near = 0.1; camera.updateProjectionMatrix(); keys.clear(); camPos.set(0, 0, 0);
  if (xr) { scene.add(xr.rig, xr.ring); for (const c of xr.ctrls) scene.add(c.dot, c.arc); xr.hud.m.visible = true; xrClose(); } if (!renderer.xr.isPresenting) scene.add(camera);
}
function leaveSpace() { fadeDo(() => { exitSpace(); me.pos.set(LAUNCH.x + 6, LAUNCH.y + 0.1, LAUNCH.z + 6); me.vx = me.vy = me.vz = 0; cam.yaw = 0.8; cam.pitch = -0.1; toast('🌏 제주로 돌아왔어요!'); }); }
function landMoon() { toast('🌙 달에 내려가요…'); fadeDo(() => { exitSpace(); goMoon(); }); }
function spaceFrame(dt) {
  if (renderer.xr.isPresenting) spaceXrInput(dt); stepSpace(dt); if (!modalOpen) stepFree(dt); spaceCam(dt); spaceHud(dt); net.flush();
  if (renderer.xr.isPresenting) { xrDrawWin(); xrDrawMenu(); renderer.render(space.sc, camera); return; }
  const key = innerWidth + 'x' + innerHeight + 'x' + df + settings.quality; if (space.sz !== key) { space.sz = key; space.post.setSize(innerWidth, innerHeight, df || 1); space.post.setQuality(Q); }
  space.post.render(dt);
}
// ---- VR: 창에서 고르고, 레이저로 누른다
function spaceXrInput() {
  for (const c of xr.ctrls) {
    const gp = zA(c); c.arc.visible = false; if (!gp) { c.dot.visible = false; continue; } const hand = RE(c), ax = gp.axes[2] ?? gp.axes[0] ?? 0, edge = (k, v) => { const o = c.prev[k]; c.prev[k] = v; return v && !o; }, b = (i) => !!gp.buttons[i]?.pressed;
    if (hand === 'right') { if (Math.abs(ax) > 0.7) { if (!xr.turnLatch) { xr.turnLatch = true; xr.yaw -= Math.sign(ax) * xr.snap; } } else if (Math.abs(ax) < 0.3) xr.turnLatch = false; }
    const hit = xrPick(c); for (const P of [xr.win, xr.menu]) if (P._by === c.i) { P.hover = -1; P._by = -1; } if (hit && hit.bi >= 0) { hit.P.hover = hit.bi; hit.P._by = c.i; }
    if (edge('trig', b(0)) && hit && hit.bi >= 0) { tone(900, 0.04); hit.P.buttons[hit.bi].fn(); hit.P.key = ''; xr.menu.key = ''; }
    if (edge('b', b(5)) || edge('a', b(4))) { if (quiz.open) closeQuiz(); if (xr.mode) xrClose(); else xrOpen('space'); }
    c.laser.visible = true; c.laser.scale.z = hit ? hit.dist : 5; c.dot.visible = !!hit; if (hit) c.dot.position.copy(hit.point);
  }
  xr.ring.visible = false;
}
XR_EXTRA.space = (P, g, close) => {
  const d = BODIES[space.sel], L = space.lesson >= 0 ? LESSONS[space.lesson] : null; xrBg(P, L ? `🔄 ${L.t}` : `${d.icon} ${space.mode === 'over' ? '태양계 전체 보기' : d.name}  ⭐${study.stars.length}/${BODY_IDS.length}`); g.fillStyle = '#fff'; g.font = '29px Jua, sans-serif';
  if (L) { xrWrap(g, L.text, 42, 104, XR_W - 84, 42, 8); xrButton(P, 40, 460, 460, 84, '✏️ 문제 풀고 다음으로', () => { xrClose(); lessonQuiz(); }, { on: true }); xrButton(P, 520, 460, 460, 84, '수업 그만하기', () => { space.lesson = -1; goBody('earth', true); }); }
  else { const T = space.mode === 'over' ? ['안쪽부터 수성·금성·지구·화성·목성·토성·천왕성·해왕성!', '태양에 가까운 행성일수록 더 빨리 돌아요.'] : [...d.facts.slice(0, 3), `🔄 자전 ${d.rotT}   🛤 공전 ${d.yearT}`, `📏 ${d.size}   🌙 ${d.moons}`]; T.forEach((t, i) => g.fillText('· ' + t, 42, 100 + i * 42));
    if (space.mode === 'focus') { xrButton(P, 40, 320, 300, 70, `✏️ ${d.name} 퀴즈`, () => { xrClose(); bodyQuiz(space.sel); }, { on: true, size: 30 }); if (space.sel === 'moon') xrButton(P, 356, 320, 300, 70, '🐰 달에 착륙', landMoon, { size: 30 }); } xrButton(P, 680, 320, 300, 70, '🔄 자전·공전 수업', () => startLesson(0), { size: 28 });
    BODY_IDS.forEach((id, i) => xrButton(P, 40 + i % 5 * 190, 404 + Math.floor(i / 5) * 74, 178, 64, `${BODIES[id].icon} ${BODIES[id].name}`, () => goBody(id), { on: space.sel === id, size: 27 })); }
  xrButton(P, 40, XR_H - 110, 90, 78, '−', () => { space.sp = Math.max(0, space.sp - 1); }); g.fillStyle = '#ffd86b'; g.font = '28px Jua, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText('⏱ ' + SP_SPEEDS[space.sp][0], 146, XR_H - 84); xrButton(P, 340, XR_H - 110, 90, 78, '+', () => { space.sp = Math.min(SP_SPEEDS.length - 1, space.sp + 1); });
  xrButton(P, 450, XR_H - 110, 240, 78, '🛰 전체 보기', overview, { size: 28 }); xrButton(P, 706, XR_H - 110, 276, 78, '🌏 지구로', leaveSpace, { danger: true, size: 30 }); close();
};
