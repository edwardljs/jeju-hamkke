// ================================================================== 공부로 얻는 탈것: 비행기 · 제트팩 · 비행접시 · 근두운
Object.assign(RIDE_INFO, {
  plane: { icon: '✈️', label: '비행기 타기', seat: 0.62, walk: 15, run: 27, name: '꼬마 비행기', fly: true },
  jetpack: { icon: '🎒', label: '제트팩 메기', seat: 0, walk: 10, run: 18, name: '제트팩', fly: true, stand: true },
  ufo: { icon: '🛸', label: '비행접시 타기', seat: 0.42, walk: 14, run: 30, name: '비행접시', fly: true },
  cloud: { icon: '☁️', label: '근두운 타기', seat: 0.62, walk: 11, run: 19, name: '근두운', fly: true },
});
RIDE_KINDS.push('plane', 'jetpack', 'ufo', 'cloud');
Object.assign(MOUNTS, {
  plane: '프로펠러가 도는 꼬마 비행기예요. 아주 빨라요. Space로 올라가고 X로 내려와요.',
  jetpack: '등에 메는 제트팩이에요. 불꽃을 뿜으며 어디든 날아가요. Space 위로, X 아래로.',
  ufo: '반짝이는 비행접시예요. 가장 빨라요! Space 위로, X 아래로.',
  cloud: '손오공이 타던 폭신한 구름이에요. Space 위로, X 아래로.',
});
const stdM = (c, r = 0.5, x) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...x }), glowM = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: o >= 1 });
function put(par, geo, m, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = !m.isMeshBasicMaterial; par.add(o); return o; }
const RIDE_MAKERS = {
  plane() {
    const root = new THREE.Group(), tilt = new THREE.Group(); root.add(tilt);
    const red = stdM(0xf0503c, 0.4), wht = stdM(0xfdf6e8, 0.5), blue = stdM(0x2f7fc1, 0.4), dk = stdM(0x30343c, 0.6);
    const sp = new THREE.SphereGeometry(1, 20, 14), bx = new THREE.BoxGeometry(1, 1, 1);
    put(tilt, sp, red, 0, 0.72, 0, 0.52, 0.48, 1.45); put(tilt, sp, wht, 0, 0.6, 0.1, 0.46, 0.38, 1.32);
    put(tilt, sp, wht, 0, 0.74, 1.22, 0.34, 0.34, 0.36); put(tilt, sp, dk, 0, 1.0, -0.02, 0.32, 0.16, 0.42);
    put(tilt, bx, wht, 0, 0.72, 0.25, 4.0, 0.09, 0.78); for (const s of [-1, 1]) { put(tilt, sp, red, s * 2.0, 0.72, 0.25, 0.16, 0.09, 0.42); put(tilt, bx, blue, s * 1.45, 0.775, 0.25, 0.4, 0.02, 0.78); }
    put(tilt, bx, wht, 0, 0.86, -1.22, 1.35, 0.07, 0.42); put(tilt, bx, red, 0, 1.18, -1.28, 0.08, 0.6, 0.42);
    const ws = put(tilt, new THREE.SphereGeometry(0.34, 16, 8, 0, Math.PI * 2, 0, 1.2), stdM(0xbfeaff, 0.1, { transparent: true, opacity: 0.45 }), 0, 1.02, 0.42, 1, 0.9, 0.5); ws.rotation.x = 0.4;
    const prop = new THREE.Group(); prop.position.set(0, 0.74, 1.6); tilt.add(prop); put(prop, sp, stdM(0xffd23a, 0.3), 0, 0, 0, 0.12); put(prop, bx, dk, 0, 0, 0.02, 1.25, 0.12, 0.03); put(prop, bx, dk, 0, 0, 0.02, 0.12, 1.25, 0.03);
    for (const s of [-1, 1]) { const w = put(tilt, new THREE.CylinderGeometry(0.17, 0.17, 0.1, 14), dk, s * 0.42, 0.17, 0.5); w.rotation.z = Math.PI / 2; put(tilt, bx, wht, s * 0.38, 0.38, 0.5, 0.05, 0.4, 0.06); } { const w = put(tilt, new THREE.CylinderGeometry(0.1, 0.1, 0.07, 12), dk, 0, 0.1, -1.1); w.rotation.z = Math.PI / 2; put(tilt, bx, wht, 0, 0.35, -1.1, 0.04, 0.45, 0.05); }
    return { root, tilt, prop, legs: [], phase: 0 };
  },
  jetpack() {
    const root = new THREE.Group(), tilt = new THREE.Group(); root.add(tilt);
    const cap = new THREE.CapsuleGeometry(0.13, 0.36, 4, 12), sil = stdM(0xe9edf4, 0.25, { metalness: 0.4 }), org = stdM(0xff7a1a, 0.4), dk = stdM(0x2b303a, 0.5), fl = [];
    for (const s of [-1, 1]) { put(tilt, cap, sil, s * 0.17, 0.62, -0.36); put(tilt, new THREE.ConeGeometry(0.13, 0.18, 12), org, s * 0.17, 0.96, -0.36); put(tilt, new THREE.CylinderGeometry(0.08, 0.13, 0.12, 12), dk, s * 0.17, 0.27, -0.36); const f = new THREE.Group(); f.position.set(s * 0.17, 0.2, -0.36); tilt.add(f); const a = put(f, new THREE.ConeGeometry(0.11, 0.6, 10), glowM(0xffa21a, 0.85), 0, -0.3, 0); a.rotation.x = Math.PI; const b = put(f, new THREE.ConeGeometry(0.055, 0.36, 8), glowM(0xfff3b0), 0, -0.18, 0); b.rotation.x = Math.PI; fl.push(f); put(tilt, new THREE.BoxGeometry(0.05, 0.5, 0.68), dk, s * 0.2, 0.6, -0.02).visible = false; }
    put(tilt, new THREE.BoxGeometry(0.3, 0.26, 0.12), org, 0, 0.62, -0.33); put(tilt, new THREE.SphereGeometry(0.05, 8, 6), glowM(0x7ff5ff), 0, 0.66, -0.42);
    return { root, tilt, flames: fl, legs: [], phase: 0 };
  },
  ufo() {
    const root = new THREE.Group(), tilt = new THREE.Group(); tilt.position.y = 0.55; root.add(tilt);
    const sil = stdM(0xc9d6ea, 0.2, { metalness: 0.5 }), pur = stdM(0x7b4fd0, 0.35), sp = new THREE.SphereGeometry(1, 28, 14);
    put(tilt, sp, sil, 0, 0, 0, 1.55, 0.3, 1.55); put(tilt, sp, pur, 0, -0.1, 0, 1.05, 0.32, 1.05); const ring = new THREE.Group(); tilt.add(ring);
    const L = []; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, m = glowM([0x7ff5ff, 0xffe27a, 0xff96dc][k % 3]); L.push(put(ring, new THREE.SphereGeometry(0.09, 8, 6), m, Math.cos(a) * 1.32, 0.09, Math.sin(a) * 1.32)); }
    const dome = put(tilt, new THREE.SphereGeometry(0.98, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), stdM(0xaef3ff, 0.05, { transparent: true, opacity: 0.22, depthWrite: false }), 0, 0.12, 0, 1, 1.75, 1); dome.castShadow = false;
    const beam = put(tilt, new THREE.ConeGeometry(0.85, 1.5, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x9dffea, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }), 0, -0.95, 0);
    return { root, tilt, ring, lights: L, beam, legs: [], phase: 0 };
  },
  cloud() {
    const root = new THREE.Group(), tilt = new THREE.Group(); root.add(tilt); const m = stdM(0xffffff, 0.9), y = stdM(0xffe9a8, 0.9), sp = new THREE.SphereGeometry(1, 16, 12);
    [[0, .42, 0, .62], [-.55, .36, .12, .42], [.55, .36, .1, .44], [0, .36, .62, .46], [.1, .34, -.6, .44], [-.4, .3, -.5, .34], [.42, .3, .5, .34], [-.4, .3, .55, .33]].forEach(([a, b, c, r], i) => put(tilt, sp, i % 3 === 1 ? y : m, a, b, c, r, r * 0.62, r));
    const tail = new THREE.Group(); tilt.add(tail);[[-.1, .3, -1.0, .28], [.05, .28, -1.35, .19], [0, .27, -1.62, .12]].forEach(([a, b, c, r]) => put(tail, sp, m, a, b, c, r, r * 0.7, r));
    return { root, tilt, tailG: tail, legs: [], phase: 0 };
  },
};
const RIDE_ANIM = {
  plane(a, dt, sp) { a.phase += dt * (a.flying ? 38 : 10 + sp * 2); a.prop.rotation.z = a.phase; a.tilt.rotation.x = (a.pitch || 0) * 0.9; const y = a.root.rotation.y, d = Math.atan2(Math.sin(y - (a.py ?? y)), Math.cos(y - (a.py ?? y))) / Math.max(dt, 0.001); a.py = y; a.bank = (a.bank || 0) + (Math.max(-0.6, Math.min(0.6, -d * 0.35)) - (a.bank || 0)) * Math.min(1, dt * 4); a.tilt.rotation.z = a.flying ? a.bank : 0; },
  jetpack(a, dt) { a.phase += dt * 20; a.flames.forEach((f, i) => { f.visible = !!a.flying; f.scale.set(1, 0.9 + Math.sin(a.phase + i * 2) * 0.25 + Math.max(0, -(a.pitch || 0)) * 2, 1); }); },
  ufo(a, dt, sp) { a.phase += dt; a.ring.rotation.y = a.phase * 1.6; a.tilt.position.y = 0.55 + Math.sin(a.phase * 2.4) * 0.06; a.tilt.rotation.x = Math.min(sp, 30) * 0.009; a.beam.visible = !!a.flying; a.beam.material.opacity = 0.18 + Math.sin(a.phase * 5) * 0.06; a.lights.forEach((l, i) => l.scale.setScalar(Math.sin(a.phase * 6 + i * 2.1) > 0 ? 1.25 : 0.7)); },
  cloud(a, dt, sp) { a.phase += dt; a.tilt.position.y = Math.sin(a.phase * 2) * 0.06; a.tilt.scale.set(1 + Math.sin(a.phase * 1.7) * 0.03, 1, 1 + Math.min(sp, 19) * 0.012); a.tailG.rotation.y = Math.sin(a.phase * 3) * 0.2; },
};
