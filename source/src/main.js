var $ = i => document.querySelector(i),
  params = new URLSearchParams(location.search),
  store = {
    get(i, e) {
      try {
        let t = localStorage.getItem("jejuTogether." + i);
        return t == null ? e : JSON.parse(t);
      } catch {
        return e;
      }
    },
    set(i, e) {
      try {
        localStorage.setItem("jejuTogether." + i, JSON.stringify(e));
      } catch {}
    }
  },
  QUALITY = {
    low: {
      label: "낮음",
      pr: 1,
      shadow: 1024,
      range: 45,
      shadows: true,
      bloom: false,
      fxaa: true,
      msaa: 0,
      vegetation: 0.45,
      grass: 0.25,
      step: 2.5,
      ocean: 220,
      detail: 0
    },
    mid: {
      label: "보통",
      pr: 1.25,
      shadow: 2048,
      range: 60,
      shadows: true,
      bloom: true,
      fxaa: true,
      msaa: 0,
      vegetation: 0.7,
      grass: 0.55,
      step: 2,
      ocean: 300,
      detail: 0.6
    },
    high: {
      label: "높음",
      pr: 1.5,
      shadow: 2048,
      range: 75,
      shadows: true,
      bloom: true,
      fxaa: true,
      msaa: 2,
      vegetation: 1,
      grass: 1,
      step: 1.5,
      ocean: 400,
      detail: 1
    },
    ultra: {
      label: "최고",
      pr: 2,
      shadow: 4096,
      range: 90,
      shadows: true,
      bloom: true,
      fxaa: true,
      msaa: 4,
      vegetation: 1.2,
      grass: 1.4,
      step: 1.25,
      ocean: 480,
      detail: 1
    }
  },
  isMobile = /Android|iPhone|iPad|Quest/i.test(navigator.userAgent),
  IS_HEADSET = /OculusBrowser|Quest|Pico|Wolvic|MetaQuest/i.test(navigator.userAgent),
  XR_LITE = IS_HEADSET;
XR_LITE && (QUALITY.vr = {
  label: "VR용",
  pr: 1,
  shadow: 1024,
  range: 40,
  shadows: false,
  bloom: false,
  fxaa: false,
  msaa: 0,
  vegetation: 0.3,
  grass: 0.12,
  step: 3,
  ocean: 160,
  detail: 0,
  drawFar: 0.42
});
var settings = {
  music: store.get("music", true),
  shadows: store.get("shadows", true),
  quality: params.get("q") || store.get("quality", isMobile ? "mid" : "high"),
  view: store.get("view", "tp"),
  sens: store.get("sens", 1),
  sound: store.get("sound", true)
};
QUALITY[settings.quality] || (settings.quality = "high");
XR_LITE && (settings.quality = "vr", settings.shadows = false);
var Q = QUALITY[settings.quality],
  canvasEl = $("#c"),
  renderer = new qu({
    canvas: canvasEl,
    antialias: XR_LITE,
    powerPreference: "high-performance",
    preserveDrawingBuffer: params.has("shot")
  });
renderer.toneMapping = rs;
renderer.outputColorSpace = SRGB;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = po;
var scene = new Rr();
scene.fog = new ca(new Color(0.62, 0.76, 0.93), 16e-4);
var camera = new Wn(62, innerWidth / innerHeight, 0.1, 5e3),
  RR = $("#loadbar"),
  AR = $("#loadpct"),
  Cc = async (i, e) => {
    RR.style.width = i + "%", AR.textContent = `${e} ${i}%`, await new Promise(t => setTimeout(t, 16));
  },
  sky,
  ocean,
  veg,
  st,
  post,
  animals,
  mapInfo,
  extras = null,
  BASE_FOG = XR_LITE ? 65e-4 : 16e-4,
  world = {
    trees: [],
    solids: [],
    boxes: []
  };
async function build() {
  await Cc(5, "제주 땅을 빚고 있어요"), iM(), AM(), tM(_s.filter(t => t.ok).map(t => ({
    x: t.x,
    z: t.z,
    r: t.type === "hotel" ? 15 : t.type === "cafe" ? 7.5 : t.back ? 11 : 8
  })).concat([{
    x: SPOT.gyul.x,
    z: SPOT.gyul.z - 3,
    r: 14
  }])), await Cc(30, "바다를 채우고 있어요");
  let i = oM(512),
    e = aM(2048);
  sky = hM(scene, renderer, XR_LITE), await Cc(40, "한라산을 세우고 있어요"), uM(scene, e, Q.step, XR_LITE), ocean = dM(scene, i, Q.ocean, XR_LITE), await Cc(55, "나무를 심고 있어요"), veg = yM(scene, Q), await Cc(80, "돌담을 쌓고 있어요"), st = bM(scene), animals = PM(scene), extras = createExtras(scene, st, animals, XR_LITE, {
    free: freeSpot
  });
  buildLaunch(), buildMoon(), buildTransit();
  for (let t of extras.chests) chestsOpen.includes(t.id) && openChest(t, true);
  for (let t of extras.caves) caveProg[t.id]?.done && openChest(t.chest, true);
  world.trees = veg.trees, world.solids = st.solids, world.boxes = st.boxes, nA(), XR_LITE && (camera.far = 260, camera.updateProjectionMatrix(), scene.fog.density = BASE_FOG, sky.dome.scale.setScalar(0.06)), XR_LITE && scene.traverse(t => {
    let n = t.material ? Array.isArray(t.material) ? t.material : [t.material] : [];
    for (let s of n) s.alphaTest > 0 && (s.alphaToCoverage = true, s.needsUpdate = true);
  }), LR(), post = createPost(renderer, scene, camera), brighten(scene), mapInfo = lM(640), applyQuality(), await Cc(100, "거의 다 됐어요");
}
var PR = 0.2;
function IR(i) {
  if (!i || !i.isMeshStandardMaterial || i.userData.lifted) return;
  i.userData.lifted = true;
  let e = i.onBeforeCompile,
    t = i.customProgramCacheKey ? i.customProgramCacheKey() : "";
  i.onBeforeCompile = (n, s) => {
    e?.call(i, n, s), n.fragmentShader = n.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * ` + PR.toFixed(3) + ";");
  }, i.customProgramCacheKey = () => t + "|lift", i.needsUpdate = true;
}
function brighten(i) {
  window.__nolift || i.traverse(e => {
    e.material && ((Array.isArray(e.material) ? e.material : [e.material]).forEach(IR), e.customDepthMaterial);
  });
}
function applyQuality() {
  Q = QUALITY[settings.quality];
  let i = Math.min(devicePixelRatio || 1, Q.pr);
  df = i, renderer.setPixelRatio(i), renderer.setSize(innerWidth, innerHeight, false);
  let e = Q.shadows && settings.shadows;
  sky.setShadow(Q.shadow, Q.range, e), renderer.shadowMap.enabled = e, groundU.uDetail.value = Q.detail, post.setSize(innerWidth, innerHeight, i), post.setQuality(Q), scene.traverse(t => {
    t.material && (t.material.needsUpdate = true);
  });
}
addEventListener("resize", () => {
  if (camera.aspect = innerWidth / innerHeight, camera.updateProjectionMatrix(), post) {
    let i = df || Math.min(devicePixelRatio || 1, Q.pr);
    renderer.setPixelRatio(i), renderer.setSize(innerWidth, innerHeight, false), post.setSize(innerWidth, innerHeight, i);
  }
});
var xp = /* @__PURE__ */new Map();
function LR() {
  xp.clear();
  for (let i of world.trees) {
    let e = Math.floor(i.x / 4) * 4096 + Math.floor(i.z / 4),
      t = xp.get(e);
    t || xp.set(e, t = []), t.push(i);
  }
}
function freeSpot(i, e, t) {
  let n = heightAt(i, e);
  if (n < 0.7 || waterAt(i, e) != null || Math.abs(groundAt(i, e, 1e6) - n) > 0.05) return false;
  for (let [s, r] of [[1.3, 0], [-1.3, 0], [0, 1.3], [0, -1.3]]) if (Math.abs(heightAt(i + s, e + r) - n) > (t ? 2.2 : 0.8)) return false;
  for (let s of world.solids) if (Math.hypot(s.x - i, s.z - e) < s.r + 1.4) return false;
  for (let s of world.boxes) {
    let r = i - s.x,
      o = e - s.z;
    if (Math.abs(r) > 30 || Math.abs(o) > 30) continue;
    let a = r * s.c - o * s.s,
      l = r * s.s + o * s.c;
    if (Math.abs(a) < s.hw + 1.4 && Math.abs(l) < s.hd + 1.4) return false;
  }
  for (let s of st.doors) if (Math.hypot(s.x - i, s.z - e) < 3) return false;
  return true;
}
function collide(i) {
  let e = (s, r, o) => {
    let a = i.x - s,
      l = i.z - r,
      c = a * a + l * l,
      h = o + 0.3;
    if (c < h * h && c > 1e-6) {
      let f = Math.sqrt(c);
      i.x = s + a / f * h, i.z = r + l / f * h;
    }
  };
  {
    let s = Math.floor(i.x / 4),
      r = Math.floor(i.z / 4);
    for (let o = -1; o <= 1; o++) for (let a = -1; a <= 1; a++) {
      let l = xp.get((s + o) * 4096 + (r + a));
      if (l) for (let c of l) Math.abs(c.x - i.x) < 2 && Math.abs(c.z - i.z) < 2 && e(c.x, c.z, c.r);
    }
  }
  let t = i.y ?? -1e9;
  for (let s of world.solids) Math.abs(s.x - i.x) < 6 && Math.abs(s.z - i.z) < 6 && !(s.top !== void 0 && t > s.top - 0.25) && e(s.x, s.z, s.r);
  for (let s of world.boxes) {
    let r = i.x - s.x,
      o = i.z - s.z;
    if (Math.abs(r) > 25 || Math.abs(o) > 25 || s.top !== void 0 && t > s.top - 0.25 || s.hf && t > FR(s.hf, i.x, i.z) - 0.35) continue;
    let a = r * s.c - o * s.s,
      l = r * s.s + o * s.c,
      c = s.hw + 0.3,
      h = s.hd + 0.3;
    Math.abs(a) < c && Math.abs(l) < h && (c - Math.abs(a) < h - Math.abs(l) ? a = Math.sign(a || 1) * c : l = Math.sign(l || 1) * h, i.x = s.x + a * s.c + l * s.s, i.z = s.z - a * s.s + l * s.c);
  }
  if (extras && t > 300 && extras.clamp(i)) return;
  let n = Math.hypot(i.x - 10, i.z);
  n > 300 && (i.x = 10 + (i.x - 10) * 300 / n, i.z *= 300 / n);
}
var people = [],
  npcs = [],
  remotes = /* @__PURE__ */new Map(),
  rand = rng(Date.now() & 65535),
  me = null,
  KM = ["한라봉", "돌멩이", "바당", "오름이", "귤귤이"],
  GM = ["혼저옵서예~", "바다 색깔 진짜 예쁘다", "귤 먹고 싶어요 🍊", "한라산 보여요!", "돌하르방 찾았어요?", "흑돼지 귀여워요", "말 타 봤어요?", "바람이 시원해요", "오름 올라가 볼래요?", "사진 찍기 좋은 곳이에요"],
  Do = ["airport", "city", "hamdeok", "hyeopjae", "seongeup", "gyul", "ranch", "jeongbang"];
function jM(i, e, t, n, s) {
  let r = createDoll(i, e, t);
  scene.add(r.root), brighten(r.root);
  let o = {
    doll: r,
    pos: new Vec3(n, heightAt(n, s), s),
    vy: 0,
    vx: 0,
    vz: 0,
    yaw: rand() * 6.28,
    kind: t,
    onGround: true,
    swimming: false,
    speed: 0,
    target: null,
    wait: 1 + rand() * 4,
    chatT: 8 + rand() * 25,
    area: Do[Math.floor(rand() * Do.length)]
  };
  return r.root.position.copy(o.pos), people.push(o), o;
}
function spawnBots() {
  KM.forEach((i, e) => {
    let t = SPOT[Do[e % Do.length]].at,
      n = jM(dp(rand), i, "bot", t.x + (rand() - 0.5) * 8, t.z + 4 + (rand() - 0.5) * 6);
    n.area = Do[e % Do.length];
  });
}
function spawnNpcs() {
  for (let i of SPOTS) {
    if (!i.npc) continue;
    let e = createDoll(NPC_LOOKS[i.npc.look] || NPC_LOOKS.guide, i.npc.name, "npc"),
      t = i.at.x,
      n = i.at.z;
    e.root.position.set(t, heightAt(t, n), n), scene.add(e.root), brighten(e.root);
    let s = markerSprite(i.mission ? "!" : "…", i.mission ? "#ffd23a" : "#9be3c3");
    s.position.y = 2.75, e.root.add(s), world.solids.push({
      x: t,
      z: n,
      r: 0.35
    }), npcs.push({
      spot: i,
      doll: e,
      x: t,
      z: n,
      yaw: 0,
      marker: s
    });
  }
}
var XR_ON = true,
  lastSay = {
    text: "",
    t: 0
  },
  af = new Vec3(),
  keys = /* @__PURE__ */new Set(),
  started = false,
  modalOpen = false,
  jumpPress = false,
  cam = {
    yaw: 0,
    pitch: -0.2,
    dist: 5.2
  },
  seatLook = {
    yaw: 0,
    pitch: 0,
    t: 0
  },
  HR = ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
addEventListener("keydown", i => {
  if (!started) {
    i.code === "Enter" && document.activeElement?.id === "name" && $("#next1").click();
    return;
  }
  if (talk.open) {
    ["Enter", "Space", "KeyE"].includes(i.code) && (i.preventDefault(), talkNext()), i.code === "Escape" && closeTalk();
    return;
  }
  if (quiz.open) {
    let t = {
      Digit1: 0,
      Digit2: 1,
      Digit3: 2,
      Digit4: 3,
      Numpad1: 0,
      Numpad2: 1,
      Numpad3: 2,
      Numpad4: 3
    }[i.code];
    t != null ? answerQuiz(t) : (i.code === "Enter" || i.code === "Space") && quiz.picked >= 0 ? (i.preventDefault(), quiz.ctx.single ? performance.now() >= quiz.lock && closeQuiz() : $("#quizNext").click()) : i.code === "Escape" && closeQuiz();
    return;
  }
  if (modalOpen) {
    (i.code === "Escape" || i.code === "KeyT" || i.code === "KeyM" || i.code === "KeyB" || i.code === "KeyI") && closeModals(), i.code === "Enter" && $("#help").classList.contains("show") && closeModals();
    return;
  }
  if (space.on || cine) { space.on && spaceKey(i); return; }
  if (me?.seat && !HR.includes(i.code) && !["ShiftLeft", "ShiftRight", "ControlLeft", "AltLeft", "MetaLeft", "Tab"].includes(i.code)) {
    i.preventDefault(), standUp();
    return;
  }
  keys.add(i.code), i.code === "Space" && (i.preventDefault(), i.repeat || (jumpPress = true)), i.code === "KeyV" && QM(settings.view === "tp" ? "fp" : "tp"), i.code === "KeyE" && useNearest(), i.code === "KeyC" && !i.repeat && toggleDive(), i.code === "KeyR" && !i.repeat && quickRide(), i.code === "KeyM" && openMap(), i.code === "KeyB" && openBook(), i.code === "KeyI" && openBag(), i.code === "KeyT" && openStudy(), i.code === "KeyN" && toggleMute(), i.code === "KeyQ" && !i.repeat && toggleTalk(), me?.trip?.k === "bal" && !i.repeat && ({ KeyF: 1, KeyG: 2, KeyH: 3 })[i.code] && balMode({ KeyF: 1, KeyG: 2, KeyH: 3 }[i.code]);
  let e = {
    Digit1: "wave",
    Digit2: "jump",
    Digit3: "bow",
    Digit4: "spin",
    Digit5: "happy"
  }[i.code];
  e && me && doEmote(e);
});
addEventListener("keyup", i => keys.delete(i.code));
addEventListener("blur", () => keys.clear());
var wx = false,
  yx = 0,
  vx = 0;
canvasEl.addEventListener("pointerdown", i => {
  if (started && !space.on && (wx = true, yx = i.clientX, vx = i.clientY, !isMobile && document.pointerLockElement !== canvasEl && i.button === 0)) try {
    canvasEl.requestPointerLock?.()?.catch?.(() => {});
  } catch {}
});
addEventListener("pointerup", () => {
  wx = false;
});
addEventListener("pointermove", i => {
  if (!started || modalOpen || talk.open || space.on || cine) return;
  let e = 0,
    t = 0;
  if (document.pointerLockElement === canvasEl ? (e = i.movementX, t = i.movementY) : wx && !(isMobile && i.clientX < innerWidth / 2) && (e = i.clientX - yx, t = i.clientY - vx, yx = i.clientX, vx = i.clientY), me?.seat) {
    seatLook.yaw -= e * 26e-4 * settings.sens, seatLook.pitch = mn.clamp(seatLook.pitch - t * 22e-4 * settings.sens, -0.8, 0.75), seatLook.yaw = mn.clamp(seatLook.yaw, -2.3, 2.3);
    return;
  }
  cam.yaw -= e * 32e-4 * settings.sens, cam.pitch = mn.clamp(cam.pitch - t * 28e-4 * settings.sens, -1.2, 0.9);
});
canvasEl.addEventListener("wheel", i => {
  cam.dist = mn.clamp(cam.dist + i.deltaY * 4e-3, 2.4, 14);
}, {
  passive: true
});
var stick = {
  id: null,
  x0: 0,
  y0: 0,
  dx: 0,
  dy: 0
};
{
  let i = $("#jumpBtn");
  i.addEventListener("pointerdown", t => {
    t.preventDefault(), t.stopPropagation(), jumpPress = true, keys.add("Space");
  });
  let e = () => keys.delete("Space");
  i.addEventListener("pointerup", e), i.addEventListener("pointercancel", e), i.addEventListener("pointerleave", e);
  {
    let t = $("#diveBtn"),
      n = () => keys.delete("KeyX");
    t.addEventListener("pointerdown", s => {
      s.preventDefault(), s.stopPropagation(), me?.trip || riding && RIDE_INFO[riding.kind || "horse"].fly ? keys.add("KeyX") : toggleDive();
    }), t.addEventListener("pointerup", n), t.addEventListener("pointercancel", n), t.addEventListener("pointerleave", n);
  }
}
canvasEl.addEventListener("touchstart", i => {
  for (let e of i.changedTouches) e.clientX < innerWidth / 2 && stick.id == null && (stick.id = e.identifier, stick.x0 = e.clientX, stick.y0 = e.clientY, stick.dx = stick.dy = 0);
}, {
  passive: true
});
canvasEl.addEventListener("touchmove", i => {
  for (let e of i.changedTouches) e.identifier === stick.id && (stick.dx = (e.clientX - stick.x0) / 50, stick.dy = (e.clientY - stick.y0) / 50);
}, {
  passive: true
});
canvasEl.addEventListener("touchend", i => {
  for (let e of i.changedTouches) e.identifier === stick.id && (stick.id = null, stick.dx = stick.dy = 0);
}, {
  passive: true
});
function QM(i) {
  settings.view = i, store.set("view", i), me && (me.doll.root.visible = i === "tp"), drawSettings();
}
var riding = null,
  UR = (i, e, t) => {
    let n = e - i.x,
      s = t - i.z,
      r = n * i.c - s * i.s,
      o = n * i.s + s * i.c;
    return Math.abs(r) < i.hw && Math.abs(o) < i.hd;
  };
function eE(i, e, t) {
  let n = i.hf,
    s = Math.max(0, Math.min(n.nx - 1.001, (e + i.hw) / n.sx)),
    r = Math.max(0, Math.min(n.nz - 1.001, (t + i.hd) / n.sz)),
    o = Math.floor(s),
    a = Math.floor(r),
    l = s - o,
    c = r - a,
    h = n.data,
    f = n.nx;
  return (h[a * f + o] * (1 - l) + h[a * f + o + 1] * l) * (1 - c) + (h[(a + 1) * f + o] * (1 - l) + h[(a + 1) * f + o + 1] * l) * c;
}
function FR(i, e, t) {
  let n = e - i.x,
    s = t - i.z,
    r = Math.max(-i.hw, Math.min(i.hw, n * i.c - s * i.s)),
    o = Math.max(-i.hd, Math.min(i.hd, n * i.s + s * i.c));
  return eE(i, r, o);
}
function BR(i, e, t) {
  let n = e - i.x,
    s = t - i.z;
  if (i.hf) {
    let a = n * i.c - s * i.s,
      l = n * i.s + s * i.c;
    return Math.abs(a) > i.hw || Math.abs(l) > i.hd ? null : eE(i, a, l);
  }
  if (i.r) return Math.hypot(n, s) < i.r ? i.y : null;
  let r = n * (i.c ?? 1) - s * (i.s ?? 0),
    o = n * (i.s ?? 0) + s * (i.c ?? 1);
  if (i.dome) {
    let a = (r / i.hw) ** 2 + (o / i.hd) ** 2;
    return a < 1 ? i.y + i.rise * Math.sqrt(1 - a) : null;
  }
  return Math.abs(r) > i.hw || Math.abs(o) > i.hd ? null : i.rise ? i.y + i.rise * (1 - Math.abs(r) / i.hw) : i.y;
}
function groundAt(i, e, t = 1 / 0) {
  if (t > 300 && t < 1e5 && moonOn(i, e)) return moonH(i, e);
  let n = heightAt(i, e);
  if (!st) return n;
  let s = -1e9;
  for (let r of st.floors) {
    if (Math.abs(r.x - i) > 30 || Math.abs(r.z - e) > 30) continue;
    let o = BR(r, i, e);
    if (o !== null && !(r.top && t < o - 0.6)) {
      if (r.pool) return r.y;
      s = Math.max(s, o);
    }
  }
  return Math.max(n, s);
}
function waterAt(i, e) {
  if (!st) return null;
  for (let t of st.waters) if (t.r ? Math.hypot(t.x - i, t.z - e) < t.r : Math.abs(t.x - i) < 30 && Math.abs(t.z - e) < 30 && UR(t, i, e)) return t.y;
  return null;
}
function tE(i) {
  if (i.canopy) return i.canopy;
  let e = new Group();
  e.position.y = 3.6;
  let t = new SphereGeo(2.4, 24, 8, 0, Math.PI * 2, 0, Math.PI * 0.32);
  t.scale(1.25, 0.6, 0.55);
  let [n, s] = [document.createElement("canvas"), null];
  n.width = 256, n.height = 16;
  let r = n.getContext("2d");
  ["#ff7a1a", "#ffd23a", "#2f8fd8", "#ffffff", "#ff5f8f", "#3fc06a", "#ff7a1a", "#ffd23a"].forEach((h, f) => {
    r.fillStyle = h, r.fillRect(f * 32, 0, 32, 16);
  });
  let o = new CanvasTex(n);
  o.colorSpace = SRGB;
  let a = new Mesh(t, new StdMat({
    map: o,
    side: Ct,
    roughness: 0.6
  }));
  a.position.y = -1.6, e.add(a);
  let l = new _n({
      color: 5592405
    }),
    c = [];
  for (let h of [-2.6, -1.3, 1.3, 2.6]) c.push(new Vec3(h, -0.75, 0), new Vec3(h * 0.08, -2.4, 0));
  return e.add(new Fi(new lt().setFromPoints(c), l)), e.visible = false, i.root.add(e), brighten(e), i.canopy = e, e;
}
function movePerson(i, e, t, n, s, r, o, a = false) {
  let l = Math.hypot(t, n),
    c = i.kind === "me",
    h = groundAt(i.pos.x, i.pos.z, i.pos.y),
    f = h < -1.15,
    u = waterAt(i.pos.x, i.pos.z),
    d = u != null && h < u - 1,
    p = i.riding ? RIDE_INFO[i.riding.kind || "horse"] : null,
    x = !!(p && p.water),
    m = c ? bag.abilities : [],
    g = i.pos.y > 300 ? -1e9 : u != null && h < u - 0.2 ? u : h < -0.25 ? waveHeight(i.pos.x, i.pos.z, o, -h) : -1e9,
    y = c && !i.riding && !i.dive && !!bag.equip.waterwalk && m.includes("waterwalk") && g > -1e8;
  i.waterwalk = y, i.swimming = (f || d) && !i.riding && !y, i.dive && (!f || u != null || (i.riding ? !p.dive : !i.swimming)) && endDive(i);
  let v = c && m.includes("glider") && !i.riding && !i.dive,
    E = p ? s ? p.run : p.walk : i.gliding ? s ? 13 : 9 : i.swimming ? Math.max(i.dive ? 3.8 : 0, m.includes("flipper") ? s ? 7.5 : 5.5 : 2.6) * (m.includes("jetfin") ? 1.7 : 1) : (s ? 9.5 : 5.2) * (m.includes("shoes") ? 1.3 : 1) * (m.includes("cape") ? 1.25 : 1) * (c && fxOn("speed") ? 1.3 : 1),
    _ = l > 0 ? t / l * E * Math.min(l, 1) : 0,
    w = l > 0 ? n / l * E * Math.min(l, 1) : 0,
    M = i.gliding ? 1.6 : p && p.fly ? 4.5 : i.onGround || i.swimming ? i.riding ? 5 : 12 : 3;
  i.vx += (_ - i.vx) * Math.min(1, e * M), i.vz += (w - i.vz) * Math.min(1, e * M);
  let S = {
      x: i.pos.x + i.vx * e,
      z: i.pos.z + i.vz * e,
      y: i.pos.y
    },
    I = groundAt(S.x, S.z, i.pos.y),
    P = i.riding && !p.fly && !p.hover && (x ? I > -0.9 && I >= h : I < -0.5);
  if ((I - i.pos.y > 0.8 && i.onGround && !i.swimming && !x || i.swimming && I - i.pos.y > 1.4 || P) && (S.x = i.pos.x, S.z = i.pos.z, i.vx *= 0.2, i.vz *= 0.2), collide(S), i.pos.x = S.x, i.pos.z = S.z, l > 0.05) {
    let F = Math.atan2(_, w) - i.yaw;
    F = Math.atan2(Math.sin(F), Math.cos(F)), i.yaw += F * Math.min(1, e * (i.riding ? 5 : 10));
  }
  let H = groundAt(i.pos.x, i.pos.z, i.pos.y),
    $$ = (r ? 3 : 0) - (i.diveDown ? 3 : 0) + (i.diveUp ? 3.6 : 0) + (i.diveV || 0);
  if (x) {
    let R = i.riding,
      F = waveHeight(i.pos.x, i.pos.z, o, -H) + p.float;
    if (i.gliding = false, i.vy = 0, i.onGround = true, R.pitch = 0, i.dive) i.diveT = (i.diveT || 0) + e, i.pos.y = Math.min(F, Math.max(H + 0.7, i.pos.y + $$ * e)), R.pitch = mn.clamp(-$$ * 0.14, -0.55, 0.55), i.pos.y >= F - 0.03 && $$ > 0.3 && i.diveT > 0.6 && endDive(i);else {
      p.leap && a && !(i.leap > 0) && (i.leap = 1, c && (blip(880), tone(1320, 0.18, "sine", 0.06, 0.1)));
      let U = F;
      if (i.leap > 0) {
        i.leap -= e;
        let ne = 1 - Math.max(i.leap, 0);
        U += Math.sin(ne * Math.PI) * 2.2, R.pitch = -Math.cos(ne * Math.PI) * 0.75;
      }
      i.pos.y += (U - i.pos.y) * Math.min(1, e * (i.leap > 0 ? 16 : 5));
    }
  } else if (p && p.fly) {
    let R = i.riding,
      F = Math.max(H, g) + 0.05,
      U = (i.pos.y > 300 ? ROOM_Y + 45 : Math.min(150, Math.max(H, 0) + 75)),
      ne = (r ? 7.5 : 0) - (i.down ? 7.5 : 0);
    i.vy += (ne - i.vy) * Math.min(1, e * 4), i.pos.y = Math.max(F, i.pos.y + i.vy * e), i.pos.y > U && (i.pos.y = Math.max(U, i.pos.y - e * 12)), i.onGround = i.pos.y <= F + 0.02, i.onGround && i.vy < 0 && (i.vy = 0), i.gliding = false, R.flying = !i.onGround, R.pitch = mn.clamp(-i.vy * 0.05, -0.35, 0.35);
  } else if (i.dive) {
    let R = waveHeight(i.pos.x, i.pos.z, o, -h) - 1;
    i.gliding = false, i.onGround = false, i.diveT = (i.diveT || 0) + e, i.vy += ($$ - i.vy) * Math.min(1, e * 5), i.pos.y = Math.min(R, Math.max(H + 0.3, i.pos.y + i.vy * e)), i.pos.y >= R - 0.03 && i.vy > 0.3 && i.diveT > 0.6 && endDive(i);
  } else if (i.swimming) {
    i.gliding = false;
    let R = d ? u - 1 + Math.sin(o * 2 + i.pos.x) * 0.04 : waveHeight(i.pos.x, i.pos.z, o, -h) - 1;
    i.pos.y += (R - i.pos.y) * Math.min(1, e * 4), i.vy = 0, i.onGround = false;
  } else {
    let R = (m.includes("spring") && !i.riding ? 1.3 : 1) * (c && fxOn("jump") && !i.riding ? 1.3 : 1);
    if (r && i.onGround ? (i.vy = i.riding ? p.hover ? 6.5 : 4.5 : 5.4 * R, i.onGround = false, i.airJumps = i.riding ? 0 : m.includes("wings") ? 2 : 1) : v && a && !i.onGround && !i.gliding && (i.airJumps === 0 || i.vy < 0 && i.pos.y - H > 2.5) ? (i.gliding = true, bag.equip.glider || (bag.equip.glider = true, saveBag()), toast("🪂 패러글라이더 펼침! Space를 누르고 있으면 떠올라요")) : a && !i.onGround && i.airJumps > 0 && (i.airJumps--, i.vy = 8.2 * (R > 1 ? 1.15 : 1), c && blip(i.airJumps ? 880 : 1100)), i.gliding) {
      let U = i.pos.y - H,
        ne = r ? U < 45 && i.pos.y < 135 ? 2.6 : 0 : -1.4;
      i.vy += (ne - i.vy) * Math.min(1, e * 2.2), i.pos.y += i.vy * e;
    } else i.vy -= 15 * e * gravityK(i), i.pos.y += i.vy * e;
    let F = y ? Math.max(H, g + 0.03) : p && p.hover ? Math.max(H, g) : f ? Math.max(H, -1) : H;
    i.pos.y <= F ? (i.pos.y = F, i.vy = 0, i.onGround = true, i.gliding && (i.gliding = false, c && toast("🪂 사뿐히 착지!"))) : i.onGround && i.pos.y - F < 0.5 && i.vy <= 0 ? i.pos.y = F : i.onGround = false;
  }
  i.speed = Math.hypot(i.vx, i.vz);
  let N = p ? p.seat : 0,
    b = i.dive && !i.riding;
  if (i.doll.root.position.set(i.pos.x, i.pos.y + N, i.pos.z), i.doll.root.rotation.set(b ? 1.2 : 0, i.yaw, 0, "YXZ"), i.doll.sitting = !!i.riding && !p.stand, c) {
    let R = tE(i.doll);
    R.visible = !!i.gliding, i.gliding && (R.rotation.z = Math.sin(o * 0.8) * 0.06);
  }
  if (i.doll.update(e, i.riding ? 0 : i.speed, !i.onGround && !i.swimming, i.swimming), i.riding) {
    let R = i.riding;
    R.x = i.pos.x, R.z = i.pos.z, R.yaw = i.yaw, R.speed = i.speed, R.root.position.set(i.pos.x, i.pos.y, i.pos.z), R.root.rotation.y = i.yaw;
  }
}
var airCap = () => bag.abilities.includes("tank") ? 1 / 0 : bag.abilities.includes("snorkel") ? 60 : 25;
function endDive(i) {
  i.dive = false, i.diveUp = false, i.diveV = 0, i === me && (tone(520, 0.1, "sine", 0.06), net.send({
    f: flagBits()
  }));
}
function canDive() {
  if (!me || me.trip || me.seat || me.dive || extras?.room) return false;
  let i = riding ? RIDE_INFO[riding.kind || "horse"] : null;
  return (i ? !i.dive : !(me.swimming || me.waterwalk)) ? false : waterAt(me.pos.x, me.pos.z) == null && groundAt(me.pos.x, me.pos.z, me.pos.y) < -2.4;
}
function toggleDive() {
  if (!started || !me || me.trip || me.seat || extras?.room) return;
  if (me.cave) {
    toast("🕳 동굴 안이에요 · 입구로 나가서 올라가요");
    return;
  }
  if (me.dive) {
    me.diveUp = true, toast("⬆️ 물 위로 올라가요");
    return;
  }
  let i = riding ? RIDE_INFO[riding.kind || "horse"] : null;
  if (i && i.water && !i.dive) {
    toast("🦆 오리배는 잠수를 못 해요 · 돌고래·물개·바다거북은 할 수 있어요");
    return;
  }
  if (!(i ? i.water : me.swimming || me.waterwalk) || waterAt(me.pos.x, me.pos.z) != null) {
    toast("🤿 잠수는 바다에서 해요 · 해수욕장 앞 주황 부표 쪽으로 헤엄쳐 가 보세요");
    return;
  }
  if (groundAt(me.pos.x, me.pos.z, me.pos.y) > -2.4) {
    toast("🤿 여기는 얕아요 · 조금 더 깊은 바다로 나가요");
    return;
  }
  if (me.air == null && (me.air = Math.min(airCap(), 60)), airCap() !== 1 / 0 && me.air < 3) {
    toast("🫧 숨을 고르는 중이에요 · 조금만 기다려요");
    return;
  }
  me.dive = true, me.diveT = 0, me.diveUp = false, me.vy = -2.6, me.pos.y -= 0.5, me.gliding = false, tone(300, 0.2, "sine", 0.08), tone(220, 0.3, "sine", 0.07, 0.15), toast(isMobile ? "🤿 잠수! 보는 쪽으로 헤엄쳐요 · 점프 버튼을 누르고 있으면 위로" : "🤿 잠수! 보는 쪽(W)으로 헤엄쳐요 · Space 위로 · X 아래로 · C 물 위로"), net.send({
    f: flagBits()
  });
}
function updateDive(i) {
  let e = airCap(),
    t = $("#air");
  me.dive ? e !== 1 / 0 && !me.cave && (me.air = Math.min(e, me.air ?? e) - i, me.air < 6 && Math.floor(me.air) !== Math.floor(me.air + i) && tone(980, 0.08, "square", 0.05), me.air <= 0 && (me.air = 0, me.diveUp || (me.diveUp = true, toast("🫧 숨이 차요! 물 위로 올라가요 · 상점의 스노클·공기통이 있으면 더 오래 잠수해요")))) : e !== 1 / 0 && (me.air = Math.min(e, (me.air ?? e) + i * e / 4));
  let n = e !== 1 / 0 && (me.dive || (me.air ?? e) < e - 0.3);
  t.classList.toggle("show", n), n && ($("#airBar").style.width = Math.max(0, me.air / e * 100).toFixed(0) + "%", t.classList.toggle("low", me.air < 6));
  let s = $("#diveBtn"),
    r = !!(riding && RIDE_INFO[riding.kind || "horse"].fly || me.trip?.k === "bal"),
    o = r || me.dive && !me.cave || canDive();
  s.classList.toggle("show", o && isMobile), o && (s.textContent = r ? "⬇ 아래로" : me.dive ? "⬆️ 위로" : "🤿 잠수");
}
var rx = 0;
function updateMe(i, e) {
  if (me.trip) return tripMe(i);
  if (me.seat) {
    let c = (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) - (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0) + stick.dx,
      h = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) - stick.dy;
    seatLook.yaw = mn.clamp(seatLook.yaw - c * 1.1 * i, -2.3, 2.3), seatLook.pitch = mn.clamp(seatLook.pitch + h * 0.7 * i, -0.8, 0.75);
    let f = me.seat;
    me.pos.set(f.x, f.y, f.z), me.yaw = f.yaw, me.vx = me.vz = me.vy = 0, me.speed = 0, me.onGround = true, me.doll.root.position.set(f.x, f.y + (f.lie ? 0.05 : -0.05), f.z), me.doll.root.rotation.set(f.lie ? -1.05 : 0, f.yaw, 0, "YXZ"), me.doll.sitting = true, me.doll.update(i, 0, false, false), jumpPress = false;
    return;
  }
  let t = 0,
    n = 0;
  !talk.open && !modalOpen && ((keys.has("KeyW") || keys.has("ArrowUp")) && (n += 1), (keys.has("KeyS") || keys.has("ArrowDown")) && (n -= 1), (keys.has("KeyA") || keys.has("ArrowLeft")) && (t -= 1), (keys.has("KeyD") || keys.has("ArrowRight")) && (t += 1), t += stick.dx, n -= stick.dy);
  let s = Math.sin(cam.yaw + Math.PI),
    r = Math.cos(cam.yaw + Math.PI),
    o = s * n - r * t,
    a = r * n + s * t,
    l = keys.has("ShiftLeft") || keys.has("ShiftRight") || Math.hypot(stick.dx, stick.dy) > 1.6;
  me.diveV = me.dive ? n * Math.sin(cam.pitch) * (riding ? 7 : bag.abilities.includes("flipper") ? 5.5 : 3.8) : 0, me.down = keys.has("KeyX"), me.diveDown = me.dive && me.down, movePerson(me, i, o, a, l, keys.has("Space") || jumpPress, e, jumpPress), jumpPress = false, caveStep(), riding && riding.summoned && animateRide(riding, riding.kind, i, me.speed), updateDive(i), me.waterwalk && me.onGround && me.pos.y - groundAt(me.pos.x, me.pos.z, me.pos.y) > 0.15 ? (rx -= i * (0.4 + me.speed), rx < 0 && (rx = 1.6, extras.ripples.add(me.pos.x, me.pos.y, me.pos.z), me.speed > 0.5 && tone(1400 + Math.random() * 400, 0.05, "sine", 0.025))) : me.speed > 0.5 && me.onGround && qR(i, l);
}
function updateBot(i, e, t) {
  if (i.target) {
    let n = i.target.x - i.pos.x,
      s = i.target.z - i.pos.z,
      r = Math.hypot(n, s);
    if (r < 1.2 || (i.stuck ?? 0) > 3) i.target = null, i.wait = 2 + rand() * 7, i.stuck = 0, rand() < 0.3 && i.doll.emote(["wave", "jump", "bow", "spin", "happy"][Math.floor(rand() * 5)]);else if (r > 60) i.pos.set(i.target.x, heightAt(i.target.x, i.target.z), i.target.z);else {
      let o = i.pos.x,
        a = i.pos.z;
      movePerson(i, e, n / r * 0.5, s / r * 0.5, false, false, t), i.stuck = Math.hypot(i.pos.x - o, i.pos.z - a) < e * 0.3 ? (i.stuck ?? 0) + e : 0;
    }
  } else {
    if (i.wait -= e, i.wait <= 0) {
      let n = SPOT[i.area].at;
      i.target = {
        x: n.x + (rand() - 0.5) * 18,
        z: n.z + (rand() - 0.5) * 14
      }, heightAt(i.target.x, i.target.z) < 0.6 && (i.target = null), rand() < 0.08 && (i.area = Do[Math.floor(rand() * Do.length)]);
    }
    movePerson(i, e, 0, 0, false, false, t);
  }
  if (i.chatT -= e, i.chatT <= 0 && (i.chatT = 18 + rand() * 30, me && i.pos.distanceTo(me.pos) < 25)) {
    let n = GM[Math.floor(rand() * GM.length)];
    i.doll.say(n);
  }
}
function updateNpcs(i) {
  let e = talked.includes("hado") && progress.haenyeo < 3;
  for (let t of st.shells) !t.taken && t.rise <= 0 && (t.group.visible = e);
  for (let t of npcs) {
    if (XR_LITE && me) {
      let c = Math.hypot(me.pos.x - t.x, me.pos.z - t.z) > 65;
      if (t.doll.root.visible = !c, c) continue;
    }
    let r = (me && Math.hypot(me.pos.x - t.x, me.pos.z - t.z) < 9 ? Math.atan2(me.pos.x - t.x, me.pos.z - t.z) : 0) - t.yaw;
    r = Math.atan2(Math.sin(r), Math.cos(r)), t.yaw += r * Math.min(1, i * 4), t.doll.root.rotation.y = t.yaw, t.doll.update(i, 0, false, false), t.marker.position.y = 2.75 + Math.sin(performance.now() * 3e-3 + t.x) * 0.08;
    let o = t.spot.mission && MISSIONS.find(c => c.id === t.spot.mission),
      l = talked.includes(t.spot.id) ? o ? progress[o.id] >= o.goal ? "done" : "doing" : "done" : "todo";
    if (t.mstate !== l) {
      t.mstate = l;
      let c = l === "done" ? markerSprite("check", "#3fc06a") : l === "todo" ? markerSprite("!", "#ffd23a") : markerSprite("?", "#ffb04a");
      t.marker.material.map.dispose(), t.marker.material.map = c.material.map, t.marker.material.needsUpdate = true, t.marker.scale.setScalar(l === "done" ? 0.52 : 0.6);
    }
    t.marker.visible = true;
  }
}
var camPos = new Vec3();
function updateCamera(i) {
  if (me.seat) {
    let a = me.seat,
      l = seatLook.t += i,
      c = Math.sin(a.yaw),
      h = Math.cos(a.yaw),
      f = a.x - (a.lie ? c * 0.55 : -c * 0.05),
      u = a.z - (a.lie ? h * 0.55 : -h * 0.05),
      d = a.y + (a.lie ? 0.72 : 1.02) + Math.sin(l * 1.1) * 6e-3,
      p = a.yaw + seatLook.yaw + Math.sin(l * 0.37) * 0.018 + Math.sin(l * 0.83 + 1) * 9e-3,
      x = seatLook.pitch + (a.lie ? 0.1 : -0.04) + Math.sin(l * 0.51 + 2) * 0.012 + Math.sin(l * 1.27) * 4e-3;
    camera.position.set(f, d, u), camera.lookAt(f + Math.sin(p) * Math.cos(x), d + Math.sin(x), u + Math.cos(p) * Math.cos(x)), me.doll.root.visible = false;
    return;
  }
  me.doll.root.visible || (me.doll.root.visible = true);
  let e = riding ? RIDE_INFO[riding.kind || "horse"].seat : 0,
    t = !!me.dive,
    n = extras?.room,
    s = new Vec3(me.pos.x, me.pos.y + (t && !riding ? 0.55 : me.swimming ? 1.5 : 1.45) + e, me.pos.z);
  if (settings.view === "fp") {
    me.trip && (me.doll.root.visible = false);
    camera.position.set(s.x, s.y + 0.05, s.z), camera.lookAt(s.x + Math.sin(cam.yaw + Math.PI) * Math.cos(cam.pitch), s.y + 0.05 + Math.sin(cam.pitch), s.z + Math.cos(cam.yaw + Math.PI) * Math.cos(cam.pitch)), riding || (me.yaw = cam.yaw + Math.PI);
    return;
  }
  let r = new Vec3(Math.sin(cam.yaw) * Math.cos(-cam.pitch), Math.sin(-cam.pitch), Math.cos(cam.yaw) * Math.cos(-cam.pitch)),
    o = s.clone().addScaledVector(r, cam.dist + (riding ? 1.5 : me.trip ? me.trip.k === "bal" ? 9 : me.trip.k === "mono" ? 5 : 0 : 0) + (me.gliding ? 5 : 0));
  if (n) o.x = mn.clamp(o.x, n.cx - n.w / 2 + 0.35, n.cx + n.w / 2 - 0.35), o.z = mn.clamp(o.z, n.cz - n.d / 2 + 0.35, n.cz + n.d / 2 - 0.35), o.y = mn.clamp(o.y, n.moon ? moonH(o.x, o.z) + 0.4 : ROOM_Y + 0.4, ROOM_Y + n.h - 0.3);else {
    let a = heightAt(o.x, o.z),
      l = t ? a : Math.max(a, 0.1);
    if (o.y < l + 0.4 && (o.y = l + 0.4), t) {
      let c = waveHeight(o.x, o.z, elapsed, -a) - 0.35;
      s.y < c && o.y > c && (o.y = c);
    }
    if (me.cave) {
      let c = me.cave.near(o.x, o.z);
      me.cave.clamp(o, c, 0.6);
    }
  }
  camPos.lerp(o, camPos.lengthSq() ? Math.min(1, i * 14) : 1), camera.position.copy(camPos), camera.lookAt(s.x, s.y + 0.15, s.z);
}
var AC = null,
  Ua = null,
  Fa = null,
  ox = 0,
  Dc = null,
  No = null,
  vol = {
    music: store.get("volMusic", 0.7),
    sfx: store.get("volSfx", 0.8),
    mute: store.get("mute", false)
  };
function startAudio() {
  if (!AC) try {
    AC = new (window.AudioContext || window.webkitAudioContext)(), Ua = AC.createGain(), Ua.gain.value = vol.mute ? 0 : 1, Ua.connect(AC.destination), Dc = AC.createGain(), Dc.gain.value = vol.music, Dc.connect(Ua), No = AC.createGain(), No.gain.value = vol.sfx, No.connect(Ua), vol.mute && AC.suspend?.();
    let i = AC.sampleRate * 4,
      e = AC.createBuffer(1, i, AC.sampleRate),
      t = e.getChannelData(0),
      n = 0;
    for (let l = 0; l < i; l++) {
      let c = Math.random() * 2 - 1;
      n = (n + 0.02 * c) / 1.02, t[l] = n * 3.5;
    }
    let s = AC.createBufferSource();
    s.buffer = e, s.loop = true;
    let r = AC.createBiquadFilter();
    r.type = "lowpass", r.frequency.value = 900, Fa = AC.createGain(), Fa.gain.value = 0.15;
    let o = AC.createOscillator();
    o.frequency.value = 0.11;
    let a = AC.createGain();
    a.gain.value = 0.09, o.connect(a), a.connect(Fa.gain), o.start(), s.connect(r), r.connect(Fa), Fa.connect(No), s.start();
  } catch {
    AC = null;
  }
}
function qR(i, e) {
  if (!AC || (ox -= i, ox > 0)) return;
  ox = riding ? 0.22 : e ? 0.27 : 0.4;
  let t = 0.08,
    n = AC.createBuffer(1, AC.sampleRate * t, AC.sampleRate),
    s = n.getChannelData(0);
  for (let l = 0; l < s.length; l++) s[l] = (Math.random() * 2 - 1) * Math.pow(1 - l / s.length, 3);
  let r = AC.createBufferSource();
  r.buffer = n;
  let o = AC.createBiquadFilter();
  o.type = "lowpass", o.frequency.value = riding ? 500 : me.swimming ? 400 : 1400 + Math.random() * 600;
  let a = AC.createGain();
  a.gain.value = riding ? 0.12 : 0.07, r.connect(o), o.connect(a), a.connect(No), r.start();
}
function tone(i = 660, e = 0.18, t = "sine", n = 0.12, s = 0) {
  if (!AC) return;
  let r = AC.createOscillator(),
    o = AC.createGain(),
    a = AC.currentTime + s;
  r.type = t, r.frequency.setValueAtTime(i, a), o.gain.setValueAtTime(1e-4, a), o.gain.exponentialRampToValueAtTime(n, a + 0.01), o.gain.exponentialRampToValueAtTime(1e-4, a + e), r.connect(o), o.connect(No), r.start(a), r.stop(a + e + 0.02);
}
var blip = (i = 660) => tone(i, 0.16),
  ff = null;
function startMusic() {
  if (!AC || ff) return;
  let i = AC.createGain();
  i.gain.value = 0, i.connect(Dc);
  let e = AC.createBiquadFilter();
  e.type = "lowpass", e.frequency.value = 2400, e.connect(i);
  let t = AC.createDelay();
  t.delayTime.value = 0.28;
  let n = AC.createGain();
  n.gain.value = 0.22, t.connect(n), n.connect(t), t.connect(e);
  let s = u => 440 * Math.pow(2, (u - 69) / 12),
    r = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]],
    o = [[76, 74, 72, 74, 76, 76, 76, -1], [72, 72, 74, -1, 76, 79, 79, -1], [77, 76, 74, 72, 74, -1, 72, -1], [74, 74, 76, 74, 72, -1, -1, -1]],
    a = (u, d, p, x = 0.5, m = "triangle") => {
      let g = AC.createOscillator(),
        y = AC.createGain();
      g.type = m, g.frequency.value = d, y.gain.setValueAtTime(1e-4, u), y.gain.exponentialRampToValueAtTime(p, u + 8e-3), y.gain.exponentialRampToValueAtTime(1e-4, u + x), g.connect(y), y.connect(e), y.connect(t), g.start(u), g.stop(u + x + 0.05);
    },
    l = 60 / 104 / 2,
    c = AC.currentTime + 0.1,
    h = 0,
    f = setInterval(() => {
      if (settings.music) for (; c < AC.currentTime + 0.4;) {
        let u = Math.floor(h / 8) % 8,
          d = Math.floor(u / 2) % 4,
          p = h % 8,
          x = r[d];
        (p === 0 || p === 4) && a(c, s(x[0] - 12), 0.09, 0.9, "sine"), (p % 2 === 1 || p === 2 || p === 6) && x.forEach((g, y) => a(c + y * 0.012, s(g), 0.03, 0.35));
        let m = o[Math.floor(h / 8) % 4][p];
        m > 0 && u % 2 === 0 && a(c, s(m), 0.05, 0.45, "sine"), m > 0 && u % 2 === 1 && p % 2 === 0 && a(c, s(m - 12 + 12), 0.035, 0.4, "triangle"), c += l, h++;
      }
    }, 120);
  ff = {
    out: i,
    timer: f
  }, setMusic(settings.music);
}
function setMusic(i) {
  if (settings.music = i, store.set("music", i), ff) {
    let e = AC.currentTime;
    ff.out.gain.cancelScheduledValues(e), ff.out.gain.setTargetAtTime(i ? 0.55 : 0, e, 0.4);
  }
  bx();
}
function applyVol() {
  store.set("volMusic", vol.music), store.set("volSfx", vol.sfx), store.set("mute", vol.mute), Ua && (Ua.gain.value = vol.mute ? 0 : 1), Dc && (Dc.gain.value = vol.music), No && (No.gain.value = vol.sfx), AC && (vol.mute ? AC.suspend?.() : AC.resume?.()), bx();
  let i = $("#volMusic"),
    e = $("#volSfx");
  i && (i.value = Math.round(vol.music * 100), e.value = Math.round(vol.sfx * 100), $("#volMute").textContent = vol.mute ? "🔊 소리 켜기" : "🔇 음소거", $("#volMute").classList.toggle("on", vol.mute), $("#volMusicN").textContent = i.value, $("#volSfxN").textContent = e.value);
}
function bx() {
  let i = $("#btnMusic");
  i && (i.textContent = vol.mute ? "🔇 소리" : "🔊 소리");
}
function toggleMute() {
  vol.mute = !vol.mute, applyVol();
}
var fanfare = () => [523, 659, 784, 1046].forEach((i, e) => tone(i, 0.3, "triangle", 0.13, e * 0.11));
var ZR = 0;
function doEmote(i) {
  if (!me || !started) return;
  const n = performance.now(); if (n - lastTalk < 700) return; lastTalk = n;
  playTalk(me.doll, i); i === "jump" && me.onGround && !me.trip && (me.vy = 5); blip(520); $("#emotes").classList.remove("show");
  net.send({ e: { i: ++ZR, k: i } });
}
$("#btnEmote").addEventListener("click", () => toggleTalk());
var progress = store.get("progress", {}),
  doneMap = store.get("done", {});
for (let i of MISSIONS) progress[i.id] = progress[i.id] || 0, doneMap[i.id] = doneMap[i.id] || [];
var bag = Object.assign({
    points: 0,
    items: [],
    neck: [],
    balloon: [],
    abilities: [],
    rides: [],
    equip: {
      neck: null,
      balloon: null
    }
  }, store.get("bag", {})),
  SOUVENIRS = {
    harubang: {
      icon: "🗿",
      name: "미니 돌하르방",
      text: "제주를 지켜 주는 할아버지 돌상. 행운을 가져다준대요."
    },
    pig: {
      icon: "🐖",
      name: "흑돼지 인형",
      text: "꿀꿀! 성읍 돗통시에서 만난 흑돼지를 닮은 인형이에요."
    },
    horse: {
      icon: "🐎",
      name: "조랑말 인형",
      text: "작지만 튼튼한 제주마. 오래오래 달리는 힘을 줘요."
    },
    halla: {
      icon: "🦌",
      name: "백록담 배지",
      text: "한라산 꼭대기까지 오른 사람만 받는 하얀 사슴 배지."
    },
    tewak: {
      icon: "🟠",
      name: "해녀 테왁",
      text: "해녀 삼촌들이 물에 띄워 쉬는 주황색 부표예요."
    }
  },
  REWARDS = {
    harubang: {
      points: 20,
      items: ["harubang"]
    },
    pig: {
      points: 20,
      items: ["pig"]
    },
    horse: {
      points: 20,
      items: ["horse"]
    },
    gyul: {
      points: 20,
      neck: ["gyul"]
    },
    haenyeo: {
      points: 20,
      items: ["tewak"],
      neck: ["shell"],
      abilities: ["flipper"]
    },
    sunrise: {
      points: 20,
      balloon: ["sun"]
    },
    halla: {
      points: 30,
      items: ["halla"]
    }
  },
  ABILITIES = {
    flipper: {
      icon: "🦶",
      name: "해녀 오리발",
      text: "바다에서 두 배로 빨리 헤엄쳐요."
    },
    shoes: {
      icon: "👟",
      name: "올레길 운동화",
      text: "땅에서 1.3배 빨리 걸어요."
    },
    snorkel: {
      icon: "🤿",
      name: "스노클",
      text: "숨을 오래 참아요. 잠수 시간이 25초에서 60초로 늘어나요."
    },
    tank: {
      icon: "🫧",
      name: "공기통",
      text: "숨 걱정 없이 바닷속을 마음껏 구경해요. 잠수 시간 제한이 없어져요."
    },
    spring: {
      icon: "🦘",
      name: "통통 스프링 신발",
      text: "점프가 훨씬 높아져요. 지붕 위로 폴짝!"
    },
    waterwalk: {
      icon: "🥾",
      name: "물 위 걷기 장화",
      text: "착용하면 바다와 호수 위를 사뿐사뿐 걸어요. 가방에서 신고 벗을 수 있어요. (신은 채로 C를 누르면 잠수)"
    },
    magnet: {
      icon: "🧲",
      name: "보물 자석",
      text: "가장 가까운 보물이 어느 쪽에 얼마나 멀리 있는지 화면에 알려 줘요.",
      special: true
    },
    wings: {
      icon: "🪽",
      name: "바람 날개",
      text: "공중에서 한 번 더! 3단 점프를 할 수 있어요.",
      special: true
    },
    clover: {
      icon: "🍀",
      name: "행운의 네잎클로버",
      text: "퀴즈와 보물에서 받는 🪙이 1.5배가 돼요.",
      special: true
    },
    cape: {
      icon: "🦸",
      name: "번개 망토",
      text: "걷고 달리는 속도가 훨씬 빨라져요.",
      special: true
    },
    jetfin: {
      icon: "🦈",
      name: "상어 지느러미",
      text: "헤엄과 잠수 속도가 훨씬 빨라져요.",
      special: true
    },
    glider: {
      icon: "🪂",
      name: "패러글라이더",
      text: "높은 곳에서 뛰어내리다가 Space를 한 번 더 눌러 꾹 누르고 있으면 저절로 펼쳐져 하늘을 날아요. 한라산 꼭대기에서 날아 보세요!"
    }
  },
  SHOP = [{
    kind: "neck",
    id: "lei",
    price: 40
  }, {
    kind: "neck",
    id: "camellia",
    price: 40
  }, {
    kind: "balloon",
    id: "heart",
    price: 30
  }, {
    kind: "balloon",
    id: "star",
    price: 30
  }, {
    kind: "balloon",
    id: "harubang",
    price: 50
  }, {
    kind: "balloon",
    id: "whale",
    price: 60
  }, {
    kind: "abilities",
    id: "shoes",
    price: 60
  }, { kind: "abilities", id: "flipper", price: 50 }, { kind: "abilities", id: "glider", price: 200 }, { kind: "neck", id: "gyul", price: 40 }, { kind: "neck", id: "shell", price: 40 }, { kind: "balloon", id: "sun", price: 40 }, {
    kind: "abilities",
    id: "snorkel",
    price: 80
  }, {
    kind: "abilities",
    id: "spring",
    price: 120
  }, {
    kind: "abilities",
    id: "tank",
    price: 200
  }, {
    kind: "abilities",
    id: "waterwalk",
    price: 250
  }, {
    kind: "neck",
    id: "starfish",
    price: 50
  }, {
    kind: "neck",
    id: "scarf",
    price: 50
  }, {
    kind: "neck",
    id: "pearl",
    price: 60
  }, {
    kind: "neck",
    id: "medal",
    price: 80
  }, {
    kind: "balloon",
    id: "gyul",
    price: 40
  }, {
    kind: "balloon",
    id: "cloud",
    price: 40
  }, {
    kind: "balloon",
    id: "fish",
    price: 50
  }, {
    kind: "balloon",
    id: "rainbow",
    price: 60
  }, {
    kind: "balloon",
    id: "dolphin",
    price: 70
  }, {
    kind: "balloon",
    id: "rocket",
    price: 80
  }],
  MOUNTS = {
    dragon: "하늘을 나는 아기 용이에요. Space로 올라가고 X로 내려와요. 어디서든 부를 수 있어요.",
    hoverboard: "땅과 물 위를 가리지 않고 미끄러지는 호버보드예요.",
    whale: "바다에서 부르는 아기 고래예요. 아주 빠르고, Space로 점프, C로 잠수해요."
  },
  myMounts = {};
function summonRide(i) {
  let e = RIDE_INFO[i];
  if (!started || !me || !bag.rides.includes(i)) return;
  if (me.trip) return toast(me.trip.k === "bal" ? "🎈 열기구에서 내린 뒤에 불러요" : "🚝 모노레일에서 내린 뒤에 불러요");
  if (extras.room && !extras.room.moon) return toast("🚪 건물 밖에서 불러요");
  if (me.cave) return toast("🕳 동굴 밖에서 불러요");
  if (me.seat && standUp(), riding) {
    let n = riding.summoned && riding.kind === i;
    if (dismount(), n) return;
  }
  if (e.water) {
    if (!(groundAt(me.pos.x, me.pos.z, me.pos.y) < -1.3 && waterAt(me.pos.x, me.pos.z) == null)) return toast(`${e.icon} ${e.name}는 바다에 들어가서 불러요`);
  } else if (me.dive) return toast(`${e.icon} 물 위로 올라가서 불러요`);
  let t = myMounts[i];
  t || (t = myMounts[i] = makeRide(i), t.kind = i, t.summoned = true, scene.add(t.root), brighten(t.root)), t.root.visible = true, t.x = me.pos.x, t.z = me.pos.z, t.yaw = me.yaw, t.root.position.copy(me.pos), bag.lastMount = i, saveBag(), mount(t);
}
function quickRide() {
  if (!bag.rides.length) return toast("🐉 나만의 탈것은 📚 공부의 수학 도전 탑이나 바닷속 동굴에서 얻어요");
  if (riding && riding.summoned) return dismount();
  let i = groundAt(me.pos.x, me.pos.z, me.pos.y) < -1.3 && waterAt(me.pos.x, me.pos.z) == null,
    e = n => bag.rides.includes(n) && (i || !RIDE_INFO[n].water),
    t = e(bag.lastMount) && !(i && bag.rides.includes("whale") && bag.lastMount !== "whale" && me.dive) ? bag.lastMount : i && e("whale") ? "whale" : ["ufo", "jetpack", "dragon", "plane", "cloud", "hoverboard", "whale"].find(e);
  t ? summonRide(t) : toast("🐋 아기 고래는 바다에 들어가서 불러요");
}
var TOGGLES = {
  glider: "🪂 패러글라이더 착용! Space를 꾹 누르면 하늘로 떠올라요",
  waterwalk: "🥾 물 위 걷기 장화 착용! 바다 위를 걸어 보세요"
};
function toggleAbility(i) {
  bag.equip[i] = !bag.equip[i], saveBag(), bag.equip[i] && toast(TOGGLES[i]);
}
const dayPrice = (it, d) => (d === 1 ? Math.ceil(it.price * 0.45 / 5) * 5 : it.price);
function buyItem(it, days = 3) {
  const d = itemInfo(it.kind, it.id), price = dayPrice(it, days);
  if (bag.points < price) { toast("🪙 포인트가 모자라요 · 📚 공부로 문제를 풀면 벌 수 있어요"); tone(220, 0.15, "triangle", 0.07); return false; }
  bag.points -= price; const t = grantTimed(it.kind, it.id, days);
  saveBag(); applyCostume(); updatePoints(); fanfare(); toast(`${t} 동안 쓸 수 있어요!`); return true;
}
var saveBag = () => store.set("bag", bag);
function giveReward(i) {
  let e = REWARDS[i];
  if (!e) return;
  let t = [];
  bag.points += e.points;
  for (let n of ["items", "neck", "balloon", "abilities"]) for (let s of e[n] || []) n === "items" ? bag[n].includes(s) || (bag[n].push(s), t.push([n, s])) : (grantTimed(n, s, 3), t.push([n, s]));
  for (let [n, s] of t) (n === "neck" || n === "balloon") && (bag.equip[n] = s);
  saveBag(), applyCostume(), updatePoints(), showReward(i, t, e.points);
}
function giveGlider() {
  if (!store.get("gliderGiven", false)) {
    store.set("gliderGiven", true), grantTimed("abilities", "glider", 3);
    if ($("#reward").classList.contains("show")) {
      setTimeout(_x, 400);
      return;
    }
    _x();
  }
}
function _x() {
  if ($("#reward").classList.contains("show")) {
    setTimeout(_x, 600);
    return;
  }
  showReward(null, [["abilities", "glider"]], 0, "🎉 제주 여행 박사 특별 상품!"), sys("🪂 패러글라이더를 받았어요! 지도에서 한라산으로 가서 Space를 꾹 눌러 보세요.");
}
function QR(i, e) {
  return i === "items" ? SOUVENIRS[e] : i === "abilities" ? ABILITIES[e] : {
    ...COSTUMES[i][e],
    text: i === "neck" ? "목에 거는 코스튬이에요. 가방에서 바꿔 걸 수 있어요." : "머리 위에 둥실 떠다니는 코스튬이에요."
  };
}
function showReward(i, e, t, n) {
  let s = MISSIONS.find(o => o.id === i);
  $("#rwTitle").textContent = n || `${s.title} 성공!`;
  let r = $("#rwList");
  r.innerHTML = "";
  for (let [o, a] of e) {
    let l = QR(o, a),
      c = document.createElement("div");
    c.className = "rw", c.innerHTML = `<div class="rwic">${l.icon}</div><div><b></b><small></small></div>`, c.querySelector("b").textContent = l.name + (o === "abilities" ? " · 능력" : o === "items" ? " · 기념품" : " · 코스튬"), c.querySelector("small").textContent = l.text, r.appendChild(c);
  }
  $("#rwPts").textContent = `+${t}`, modalOpen = true, document.exitPointerLock?.(), keys.clear(), $("#reward").classList.add("show");
}
function applyCostume() {
  if (me) { rf(me.doll, bag.equip); brighten(me.doll.root); sendLook(); }
  if (lobbyDoll) { rf(lobbyDoll, bag.equip); brighten(lobbyDoll.root); }
}
function updatePoints() {
  $("#ptsBadge").textContent = `🪙 ${bag.points}`;
}
var bagUI = {
  tab: "items",
  sel: null
};
function openBag() {
  modalOpen = true, document.exitPointerLock?.(), keys.clear(), $("#bagPts").textContent = bag.points;
  let i = {
    items: [],
    wear: [],
    shop: []
  };
  for (let n of bag.items) {
    let s = SOUVENIRS[n];
    i.items.push({
      key: "i:" + n,
      icon: s.icon,
      name: s.name,
      text: s.text,
      kind: "기념품",
      r: "blue"
    });
  }
  for (let n of bag.rides) {
    let s = RIDE_INFO[n];
    i.items.push({
      key: "r:" + n,
      icon: s.icon,
      name: s.name,
      text: MOUNTS[n] + " (R 키로도 불러요) ⏳ " + leftOf("rides", n) + " 남음",
      kind: "전설 탈것",
      r: "gold",
      actLabel: riding && riding.summoned && riding.kind === n ? "가방에 넣기" : "부르기",
      act: () => {
        closeModals(), summonRide(n);
      }
    });
  }
  for (let n of bag.abilities) {
    let s = ABILITIES[n];
    i.items.push({
      key: "a:" + n,
      icon: s.icon,
      name: s.name,
      text: s.text + " ⏳ " + leftOf("abilities", n) + " 남음",
      kind: n === "glider" ? "전설 능력" : s.special ? "보물 능력" : "능력",
      r: n === "glider" || s.special ? "gold" : "purple",
      on: TOGGLES[n] ? !!bag.equip[n] : void 0,
      act: TOGGLES[n] ? () => toggleAbility(n) : null,
      note: TOGGLES[n] ? null : "언제나 저절로 켜져 있어요"
    });
  }
  for (let n of ["neck", "balloon"]) for (let s of bag[n]) {
    let r = COSTUMES[n][s];
    i.wear.push({
      key: n + ":" + s,
      icon: r.icon,
      name: r.name,
      text: (n === "neck" ? "목에 거는 코스튬이에요." : "머리 위에 둥실 떠다니는 풍선 코스튬이에요.") + " ⏳ " + leftOf(n, s) + " 남음",
      kind: n === "neck" ? "목걸이" : "풍선",
      r: "green",
      on: bag.equip[n] === s,
      act: () => {
        bag.equip[n] = bag.equip[n] === s ? null : s, saveBag(), applyCostume();
      }
    });
  }
  for (let n of Object.keys(TOGGLES)) bag.abilities.includes(n) && i.wear.push({
    ...i.items.find(s => s.key === "a:" + n)
  });
  for (let n of SHOP) {
    let s = bag[n.kind].includes(n.id),
      r = n.kind === "abilities" ? ABILITIES[n.id] : COSTUMES[n.kind][n.id];
    i.shop.push({
      key: "s:" + n.id,
      icon: r.icon,
      name: r.name,
      text: r.text || (n.kind === "neck" ? "목에 거는 코스튬이에요." : "머리 위에 둥실 떠다니는 풍선 코스튬이에요."),
      kind: n.kind === "abilities" ? "능력" : "코스튬",
      r: n.kind === "abilities" ? "purple" : "green",
      price: n.price,
      it: n,
      left: s ? leftOf(n.kind, n.id) : ""
    });
  }
  let e = n => {
    bagUI.sel = n.key, tone(820, 0.05), t();
  };
  function t() {
    for (let o of ["items", "wear", "shop"]) {
      let a = $(o === "items" ? "#bagShelf" : o === "wear" ? "#bagWear" : "#bagShop");
      a.hidden = o !== bagUI.tab, a.innerHTML = "";
      let l = i[o];
      for (let h of l) {
        let f = document.createElement("button");
        f.className = `slot has r-${h.r}` + (h.key === bagUI.sel ? " sel" : "") + (h.left ? " owned" : "") + (h.price && bag.points < dayPrice(h.it, 1) ? " poor" : ""), f.innerHTML = `<i>${h.icon}</i><span></span>` + (h.on ? '<b class="tagE">E</b>' : "") + (h.price ? `<b class="price">${h.left ? "⏳ " + h.left.split(" ")[0] : "🪙 " + dayPrice(h.it, 1) + "~"}</b>` : ""), f.title = h.name, f.onclick = () => e(h), a.appendChild(f);
      }
      let c = o === "shop" ? 0 : Math.max(12, Math.ceil(l.length / 6) * 6);
      for (let h = l.length; h < c; h++) {
        let f = document.createElement("div");
        f.className = "slot empty", a.appendChild(f);
      }
    }
    document.querySelectorAll(".invTabs button").forEach(o => o.classList.toggle("on", o.dataset.tab === bagUI.tab));
    let n = $("#invInfo"),
      s = i[bagUI.tab].find(o => o.key === bagUI.sel) || i[bagUI.tab][0];
    if (!s) {
      n.innerHTML = `<div class="hint">${bagUI.tab === "wear" ? "아직 장비가 없어요.<br>미션 보상이나 상점에서 얻어요." : "미션을 성공하면<br>기념품이 여기에 모여요."}</div>`;
      return;
    }
    bagUI.sel = s.key, n.innerHTML = `<div class="big">${s.icon}</div><span class="kind"></span><h4></h4><p></p>`, n.querySelector(".kind").textContent = s.kind, n.querySelector("h4").textContent = s.name, n.querySelector("p").textContent = s.text;
    let r = document.createElement("button");
    if (s.it) {
      s.left && (n.querySelector("p").textContent += ` (⏳ ${s.left} 남음 · 더 사면 기간이 늘어나요)`);
      for (const d of [1, 3]) { const b2 = document.createElement("button"); b2.className = "act buy", b2.textContent = `${d}일 🪙 ${dayPrice(s.it, d)}`, b2.onclick = () => { buyItem(s.it, d), openBag(); }, n.appendChild(b2); }
      return;
    }
    r.className = "act", s.actLabel ? (r.textContent = s.actLabel, r.onclick = () => {
      tone(700, 0.1), s.act();
    }) : s.act ? (r.textContent = s.on ? "벗기" : "착용하기", s.on && r.classList.add("off"), r.onclick = () => {
      s.act(), tone(700, 0.1), openBag();
    }) : (r.textContent = s.note || "가방에 소중히 보관 중", r.disabled = true), n.appendChild(r);
  }
  t(), $("#bag").classList.add("show");
}
document.querySelectorAll(".invTabs button").forEach(i => i.addEventListener("click", () => {
  bagUI.tab = i.dataset.tab, bagUI.sel = null, tone(600, 0.05), openBag();
}));
function addProgress(i, e) {
  let t = MISSIONS.find(n => n.id === i);
  if (e != null) {
    if (doneMap[i].includes(e)) return;
    doneMap[i].push(e);
  }
  progress[i] >= t.goal || (progress[i]++, store.set("progress", progress), store.set("done", doneMap), progress[i] < t.goal && (bag.points += 5, saveBag(), updatePoints()), updateBook(), progress[i] >= t.goal ? (fanfare(), toast(`${t.icon} 미션 완료! ${t.title}`, true), confetti(), me.doll.emote("happy"), sys(`📒 스탬프를 받았어요: ${t.title}`), setTimeout(() => giveReward(i), 900), MISSIONS.every(n => progress[n.id] >= n.goal) && setTimeout(() => {
    toast("🎉 제주 스탬프 7개를 모두 모았어요! 제주 여행 박사!", true), confetti(), fanfare(), setTimeout(giveGlider, 2600);
  }, 2500)) : (tone(880, 0.12, "triangle"), toast(`${t.icon} ${t.title} ${progress[i]} / ${t.goal}  ·  🪙 +5`)));
}
function toast(i, e = false) {
  lastSay = {
    text: i,
    t: performance.now()
  };
  toastAt = performance.now();
  let t = $("#toast");
  t.textContent = i, t.className = "glass" + (e ? " big" : ""), t.offsetWidth, t.classList.add("show");
}
function confetti() {
  let i = $("#confetti");
  for (let e = 0; e < 60; e++) {
    let t = document.createElement("i");
    t.style.left = Math.random() * 100 + "vw", t.style.background = ["#ff8a10", "#ffd23a", "#36b37e", "#2f8fd8", "#ef5a8a"][e % 5], t.style.animationDelay = Math.random() * 0.4 + "s", t.style.transform = `rotate(${Math.random() * 360}deg)`, i.appendChild(t), setTimeout(() => t.remove(), 2600);
  }
}
function restoreWorld() {
  MISSIONS.every(i => progress[i.id] >= i.goal) && !store.get("gliderGiven", false) && setTimeout(giveGlider, 5e3), doneMap.gyul.forEach(i => {
    let e = st.gyuls[i];
    e && (e.taken = true, e.mesh.visible = false);
  }), progress.haenyeo >= 3 && st.shells.forEach(i => {
    i.taken = true, i.group.visible = false;
  }), uE(), doneMap.horse.forEach(i => {
    let e = st.flags[i];
    e && (e.done = true);
  });
}
var stamps = store.get("stamps", []),
  talked = store.get("talked", []),
  visited = store.get("visited", []),
  ax = 0;
function tA(i) {
  if (ax += i, !(ax < 0.5 || !me)) {
    ax = 0;
    for (let e of SPOTS) !visited.includes(e.id) && Math.hypot(e.at.x - me.pos.x, e.at.z - me.pos.z) < 24 && (visited.push(e.id), store.set("visited", visited), sys(`👣 ${e.name} 근처를 지나갔어요 · 지도에 표시됐어요`));
  }
}
function giveStamp(i) {
  if (stamps.includes(i.id)) return false;
  stamps.push(i.id), store.set("stamps", stamps), bag.points += 10, saveBag(), updatePoints();
  let e = $("#stampFx");
  return $("#stampName").textContent = i.name, e.classList.remove("show"), e.offsetWidth, e.classList.add("show"), tone(160, 0.25, "square", 0.12), tone(90, 0.3, "sine", 0.18, 0.02), setTimeout(() => {
    fanfare(), toast(`🗺 ${i.name} 도장 쾅!  🪙 +10 · 이제 지도에서 언제든 바로 갈 수 있어요`);
  }, 650), setTimeout(() => e.classList.remove("show"), 2600), sys(`🗺 명소 도장 ${stamps.length}/${SPOTS.length} · ${i.name}`), updateBook(), stamps.length === SPOTS.length && setTimeout(() => {
    toast("🏆 제주 명소 도장을 모두 모았어요! 제주 여행 박사!", true), confetti();
  }, 3e3), true;
}
var wp = [],
  Oo = null;
function nA() {
  let [i, e] = (() => {
    let a = document.createElement("canvas");
    return a.width = 256, a.height = 128, [a, a.getContext("2d")];
  })();
  ["#ff4d4d", "#ffffff", "#2f8fd8", "#ffd23a", "#ffffff", "#36b37e"].forEach((a, l) => {
    e.fillStyle = a, e.fillRect(l * 256 / 6, 0, 256 / 6 + 1, 128);
  }), e.fillStyle = "#fff", e.beginPath(), e.arc(128, 0, 0, 0, 7), e.fill(), e.fillRect(0, 0, 256, 10), e.fillRect(0, 118, 256, 10);
  let n = new CanvasTex(i);
  n.colorSpace = SRGB;
  let s = new SphereGeo(0.34, 20, 14),
    r = new StdMat({
      map: n,
      roughness: 0.35
    });
  st.solids.filter(a => a.r === 0.12).forEach((a, l) => {
    let c = l * 2.1,
      h = a.x + Math.cos(c) * 3,
      f = a.z + Math.sin(c) * 3,
      u = new Mesh(s, r);
    u.castShadow = true, scene.add(u);
    let d = Math.max(heightAt(h, f), 0) + 0.34;
    u.position.set(h, d, f), wp.push({
      m: u,
      x: h,
      y: d,
      z: f,
      vx: 0,
      vy: 0,
      vz: 0
    });
  });
}
function iA(i) {
  for (let e of wp) {
    if (e === Oo) {
      e.x = me.pos.x, e.z = me.pos.z, e.y = me.pos.y + 2.05, e.vx = e.vy = e.vz = 0, e.m.position.set(e.x, e.y, e.z);
      continue;
    }
    if (Math.abs(e.x - me.pos.x) > 60 && Math.abs(e.vy) + Math.abs(e.vx) + Math.abs(e.vz) < 0.01) continue;
    e.vy -= 12 * i, e.x += e.vx * i, e.y += e.vy * i, e.z += e.vz * i;
    let t = Math.max(groundAt(e.x, e.z, e.y), 0.05) + 0.34;
    if (e.y < t) {
      e.y = t, e.vy < 0 && (e.vy = Math.abs(e.vy) > 1 ? -e.vy * 0.55 : 0);
      let n = Math.max(0, 1 - 1.6 * i);
      e.vx *= n, e.vz *= n;
    }
    for (let n of [me, ...remotes.values()]) {
      if (!n || !n.pos) continue;
      let s = e.x - n.pos.x,
        r = e.z - n.pos.z,
        o = Math.hypot(s, r);
      if (o < 0.75 && o > 1e-3 && e.y < n.pos.y + 1.7 && e.y > n.pos.y - 0.2) {
        let a = Math.max(2.2, Math.hypot(n.vx || 0, n.vz || 0) * 1.25);
        e.vx = s / o * a, e.vz = r / o * a, e.vy = Math.max(e.vy, 2.6), e.x = n.pos.x + s / o * 0.76, e.z = n.pos.z + r / o * 0.76, n === me && tone(330, 0.06, "sine", 0.05);
      }
    }
    for (let n of wp) if (n !== e && n !== Oo) {
      let s = e.x - n.x,
        r = e.z - n.z,
        o = e.y - n.y,
        a = Math.hypot(s, o, r);
      if (a < 0.68 && a > 1e-3) {
        let l = (0.68 - a) / a * 0.5;
        e.x += s * l, e.z += r * l, n.x -= s * l, n.z -= r * l;
      }
    }
    e.m.position.set(e.x, e.y, e.z), e.m.rotation.x += e.vz * i / 0.34, e.m.rotation.z -= e.vx * i / 0.34;
  }
}
function sA() {
  let i = Oo;
  if (!i) return;
  Oo = null;
  let e = me.yaw;
  i.vx = Math.sin(e) * 8.5 + (me.vx || 0) * 0.5, i.vz = Math.cos(e) * 8.5 + (me.vz || 0) * 0.5, i.vy = 6, i.x += Math.sin(e) * 0.6, i.z += Math.cos(e) * 0.6, tone(600, 0.08, "triangle", 0.07);
}
var inter = {
  cur: null
};
function interactables() {
  let i = [];
  for (let e of npcs) i.push({
    x: e.x,
    z: e.z,
    r: 3.2,
    label: talked.includes(e.spot.id) ? `${josa(e.spot.npc.name, '과', '와')} 문제 풀기 📝 (🪙)` : `${e.spot.npc.name}의 이야기 듣기`,
    use: () => talked.includes(e.spot.id) ? npcQuiz(e) : openTalk(e)
  });
  if (st.harubangs.forEach((e, t) => {
    doneMap.harubang.includes(t) || i.push({
      x: e.position.x,
      z: e.position.z,
      r: 2.8,
      label: "돌하르방에게 인사하기",
      use: () => {
        me.doll.emote("bow"), addProgress("harubang", t), sys("🗿 돌하르방: 「잘 왔수다, 제주에 온 걸 환영허우다!」");
      }
    });
  }), animals.pigs.forEach((e, t) => i.push({
    x: e.x,
    z: e.z,
    r: 2.2,
    label: "흑돼지 쓰다듬기",
    use: () => {
      e.hearts = 1.5, tone(300, 0.15, "square", 0.06), tone(260, 0.2, "square", 0.06, 0.12), aA(e.root.position), addProgress("pig", t);
    }
  })), riding || animals.rides.forEach(e => {
    e.rideable && !e.rider && i.push({
      x: e.x,
      z: e.z,
      r: 2.6,
      label: RIDE_INFO[e.kind].icon + " " + RIDE_INFO[e.kind].label,
      use: () => mount(e)
    });
  }), !riding && !me.seat) for (let e of st.seats) !e.used && Math.abs(e.x - me.pos.x) < 3 && Math.abs(e.z - me.pos.z) < 3 && i.push({
    x: e.x,
    z: e.z,
    y: e.y,
    r: 1.6,
    label: e.label || (e.lie ? "🏖 선베드에 눕기" : "🪑 의자에 앉기"),
    use: () => sitDown(e)
  });
  if (me.seat && i.push({
    x: me.pos.x,
    z: me.pos.z,
    r: 99,
    label: "일어나기",
    use: standUp,
    prio: -1
  }), Oo) i.push({
    x: me.pos.x,
    z: me.pos.z,
    r: 99,
    label: "🏐 비치볼 던지기",
    use: sA,
    prio: -2
  });else if (!riding && !me.seat) for (let e of wp) Math.abs(e.x - me.pos.x) < 2 && Math.abs(e.z - me.pos.z) < 2 && Math.abs(e.y - me.pos.y) < 2 && i.push({
    x: e.x,
    z: e.z,
    r: 1.6,
    label: "🏐 비치볼 잡기",
    use: () => {
      Oo = e, tone(500, 0.06);
    }
  });
  if (riding && i.push({
    x: me.pos.x,
    z: me.pos.z,
    r: 99,
    label: riding.kind === "bike" ? "자전거에서 내리기" : RIDE_INFO[riding.kind].name + "에서 내리기",
    use: dismount,
    prio: -1
  }), st.gyuls.forEach((e, t) => {
    e.taken || i.push({
      x: e.x,
      z: e.z,
      r: 2,
      label: "귤 따기",
      use: () => {
        e.taken = true, e.mesh.visible = false, tone(990, 0.1, "triangle"), addProgress("gyul", t);
      }
    });
  }), progress.haenyeo < 3 && talked.includes("hado") && st.shells.forEach(e => {
    e.taken || i.push({
      x: e.x,
      z: e.z,
      r: 2.4,
      label: "반짝이는 곳 살펴보기",
      use: () => lA(e)
    });
  }), extras) {
    let e = extras.room;
    if (e) i.push({
      x: e.exit.x,
      z: e.exit.z,
      r: 2.1,
      label: "🚪 밖으로 나가기",
      use: leaveRoom
    });else {
      if (!me.seat) for (let n of extras.doors) Math.abs(n.x - me.pos.x) < 4 && Math.abs(n.z - me.pos.z) < 4 && i.push({
        x: n.x,
        z: n.z,
        y: n.y,
        r: 2.4,
        label: `🚪 ${n.name || n.room.name} 안으로 들어가기`,
        use: () => enterRoom(n)
      });
      let t = extras.teacher;
      if (i.push({
        x: t.x,
        z: t.z,
        r: 3.6,
        label: "👨‍🏫 이주성 선생님의 종합 퀴즈 풀기 (🪙)",
        use: openQuiz
      }), me.pos.y < -0.4) for (let n of extras.sea.pickups) n.back <= 0 && Math.abs(n.x - me.pos.x) < 3 && Math.abs(n.z - me.pos.z) < 3 && i.push({
        x: n.x,
        z: n.z,
        y: n.y,
        r: 2.4,
        label: "🐚 소라 줍기 (🪙 +5)",
        use: () => pickShell(n)
      });
      for (let n of extras.chests) !n.open && Math.abs(n.x - me.pos.x) < 4 && Math.abs(n.z - me.pos.z) < 4 && i.push({
        x: n.x,
        z: n.z,
        y: n.y,
        r: 3,
        label: n.gold ? "👑 황금 보물 상자 열기 (퀴즈)" : "🗝 보물 상자 열기 (퀴즈)",
        use: () => tryChest(n)
      });
      if (me.cave) {
        let n = me.cave,
          s = n.guardPos;
        i.push({
          x: s.x,
          z: s.z,
          y: s.y,
          ry: 9,
          r: 5.5,
          label: `${n.icon} ${josa(n.guard, "과", "와")} 퀴즈 하기`,
          use: () => talkGuard(n),
          prio: -1
        });
      }
      me.dive && !me.cave ? i.push({
        x: me.pos.x,
        z: me.pos.z,
        r: 99,
        label: "⬆️ 물 위로 올라가기 (C)",
        use: toggleDive,
        prio: 1
      }) : canDive() && i.push({
        x: me.pos.x,
        z: me.pos.z,
        r: 99,
        label: "🤿 잠수하기 (C)",
        use: toggleDive,
        prio: 1
      });
    }
  }
  tripThings(i) || extraThings(i);
  return i;
}
function updateInteract() {
  let i = null,
    e = 1e9;
  for (let n of interactables()) {
    let s = Math.hypot(n.x - me.pos.x, n.z - me.pos.z);
    n.y != null && Math.abs(n.y - me.pos.y) > (n.ry ?? 2.6) || s < n.r && (n.prio ?? 0) * 100 + s < e && (e = (n.prio ?? 0) * 100 + s, i = n);
  }
  inter.cur = i;
  let t = $("#prompt");
  i && !talk.open ? (t.innerHTML = `<kbd>E</kbd> ${i.label}`, t.classList.add("show")) : t.classList.remove("show");
}
function sitDown(i) {
  riding || (me.seat = i, i.used = true, me.gliding = false, seatLook.yaw = 0, seatLook.pitch = 0, seatLook.t = Math.random() * 10, toast((i.lie ? "🏖 누워서" : "🪑 앉아서") + " 경치를 봐요 · 마우스·방향키로 둘러보기 · 아무 키나 누르면 일어나요"), tone(520, 0.1), net.send({
    f: flagBits()
  }));
}
function standUp() {
  let i = me.seat;
  i && (me.seat = null, i.used = false, me.doll.root.rotation.set(0, me.yaw, 0), me.doll.sitting = false, me.doll.root.visible = true, cam.yaw = i.yaw + Math.PI, cam.pitch = -0.2, camPos.set(0, 0, 0), me.pos.x += Math.sin(i.yaw) * 0.7, me.pos.z += Math.cos(i.yaw) * 0.7, me.pos.y = groundAt(me.pos.x, me.pos.z), net.send({
    f: flagBits()
  }));
}
function useNearest() {
  inter.cur && inter.cur.use();
}
$("#prompt").addEventListener("click", useNearest);
function aA(i) {
  for (let e = 0; e < 5; e++) {
    let t = markerSprite("♥", "#ff7aa8");
    t.scale.setScalar(0.35), t.position.set(i.x + (Math.random() - 0.5) * 0.6, i.y + 1 + e * 0.1, i.z + (Math.random() - 0.5) * 0.6), scene.add(t), floaters.push({
      s: t,
      t: 1.4
    });
  }
}
var floaters = [],
  WM = ["🪨 그냥 돌멩이였어요", "🦔 성게예요! 가시 조심", "🌿 미역이 하늘하늘", "🐚 빈 껍데기예요", "🦀 작은 게가 쏙 숨었어요", "🐟 물고기가 휙 지나갔어요"];
function uE() {
  let i = st.shells.filter(t => !t.taken);
  i.forEach(t => {
    t.real = false;
  });
  let e = Math.max(0, 3 - progress.haenyeo);
  [...i].sort(() => Math.random() - 0.5).slice(0, e).forEach(t => {
    t.real = true;
  });
}
function lA(i) {
  i.taken = true, i.glow.visible = false, i.beam.visible = false, i.arrow.visible = false, i.real ? (i.shell.visible = true, i.rise = 1.2, tone(700, 0.12, "sine"), tone(1100, 0.18, "sine", 0.1, 0.1), sys("🐚 소라를 찾았어요! 「호오이~」 숨비소리처럼 숨을 쉬어 봐요."), addProgress("haenyeo", null)) : (i.group.visible = false, tone(260, 0.15, "triangle", 0.08), toast(WM[Math.floor(Math.random() * WM.length)] + " · 다른 곳을 찾아봐요")), progress.haenyeo >= 3 && st.shells.forEach(e => {
    e.taken || (e.group.visible = false);
  });
}
function updateGuide() {
  let i = $("#guide"),
    e = null,
    t = "";
  if (progress.haenyeo < 3 && talked.includes("hado") && Math.hypot(me.pos.x - SPOT.hado.x, me.pos.z - SPOT.hado.z) < 90) {
    let o = 1e9;
    for (let a of st.shells) if (!a.taken) {
      let l = Math.hypot(a.x - me.pos.x, a.z - me.pos.z);
      l < o && (o = l, e = a);
    }
    e && (t = `🐚 반짝이는 곳 ${Math.round(o)}m · 소라 ${progress.haenyeo}/3`);
  }
  if (!e) {
    let o = nextGoal();
    if (o) {
      let a = Math.hypot(o.at.x - me.pos.x, o.at.z - me.pos.z);
      a > 12 && (e = o.at, t = `🧭 다음 목적지: ${o.name} ${Math.round(a)}m`);
    }
  }
  if (!e) {
    i.classList.remove("show");
    return;
  }
  let n = Math.atan2(e.x - camera.position.x, e.z - camera.position.z),
    s = Math.atan2(camera.getWorldDirection(bp).x, bp.z),
    r = n - s;
  $("#guideArrow").style.transform = `rotate(${-r}rad)`, $("#guideText").textContent = t, i.classList.add("show");
}
var bp = new Vec3();
function nextGoal() {
  let i = stamps.length ? ROUTE.indexOf(stamps[stamps.length - 1]) : -1;
  for (let e = 1; e <= ROUTE.length; e++) {
    let t = ROUTE[(Math.max(i, -1) + e + ROUTE.length) % ROUTE.length];
    if (!stamps.includes(t) && SPOT[t]) return SPOT[t];
  }
  for (let e of MISSIONS) if (progress[e.id] < e.goal) {
    let t = SPOTS.find(n => n.mission === e.id);
    if (t) return t;
  }
  return null;
}
var ji = {
    c: null,
    g: null,
    t: 0,
    span: 170
  },
  hA = {
    airport: "✈",
    yongduam: "🐉",
    city: "🛒",
    halla: "⛰",
    hamdeok: "🏖",
    manjang: "🕳",
    bija: "🌲",
    hado: "🤿",
    udo: "🥜",
    seongsan: "🌅",
    seongeup: "🏡",
    ranch: "🐎",
    pyoseon: "🏝",
    gyul: "🍊",
    jeongbang: "💧",
    jusang: "🪨",
    sanbang: "🏔",
    osulloc: "🍵",
    hyeopjae: "🐚"
  };
function drawMinimap(i) {
  if (ji.t -= i, ji.t > 0) return;
  ji.t = 0.1, ji.c || (ji.c = $("#minimap"), ji.g = ji.c.getContext("2d"), ji.c.addEventListener("click", openMap));
  let e = ji.g,
    t = ji.c.width,
    n = mapInfo,
    s = n.canvas,
    r = extras?.room && lastDoor ? lastDoor : me.pos,
    o = s.width / (n.X1 - n.X0),
    a = s.height / (n.Z1 - n.Z0),
    l = t / ji.span,
    c = (u, d) => [t / 2 + (u - r.x) * l, t / 2 + (d - r.z) * l];
  e.save(), e.clearRect(0, 0, t, t), e.beginPath(), e.arc(t / 2, t / 2, t / 2, 0, 7), e.clip(), e.fillStyle = "#6fbfe3", e.fillRect(0, 0, t, t);
  let h = ji.span / 2;
  e.imageSmoothingEnabled = true, e.drawImage(s, (r.x - h - n.X0) * o, (r.z - h - n.Z0) * a, ji.span * o, ji.span * a, 0, 0, t, t);
  let f = nextGoal();
  if (f) {
    let [u, d] = c(f.at.x, f.at.z);
    e.setLineDash([12, 10]), e.lineWidth = 6, e.strokeStyle = "rgba(255,255,255,0.95)", e.beginPath(), e.moveTo(t / 2, t / 2), e.lineTo(u, d), e.stroke(), e.setLineDash([12, 10]), e.lineWidth = 3, e.strokeStyle = "#ff7a1a", e.beginPath(), e.moveTo(t / 2, t / 2), e.lineTo(u, d), e.stroke(), e.setLineDash([]);
  }
  e.textAlign = "center", e.textBaseline = "middle";
  for (let u of SPOTS) {
    let [d, p] = c(u.at.x, u.at.z),
      x = f && u.id === f.id,
      m = Math.max(18, Math.min(t - 18, d)),
      g = Math.max(18, Math.min(t - 18, p)),
      y = Math.hypot(d - t / 2, p - t / 2) < t / 2 - 14;
    if (!y && !x) continue;
    let [v, E] = y ? [d, p] : [t / 2 + (m - t / 2) * 0.86, t / 2 + (g - t / 2) * 0.86],
      _ = stamps.includes(u.id);
    e.fillStyle = x ? "#ff7a1a" : _ ? "#3fc06a" : "#fff6e0", e.strokeStyle = "#5a3a1c", e.lineWidth = 3, e.beginPath(), e.arc(v, E, x ? 17 : 13, 0, 7), e.fill(), e.stroke(), e.font = `${x ? 18 : 15}px Jua, sans-serif`, e.fillStyle = "#000", e.fillText(hA[u.id] || "•", v, E + 1);
  }
  {
    let [d, p] = c(LAUNCH.x, LAUNCH.z);
    Math.hypot(d - t / 2, p - t / 2) < t / 2 - 14 && (e.fillStyle = "#1d2640", e.strokeStyle = "#ffd23a", e.lineWidth = 3, e.beginPath(), e.arc(d, p, 14, 0, 7), e.fill(), e.stroke(), e.font = "15px Jua, sans-serif", e.fillText("🚀", d, p + 1));
  }
  for (let [X, Z, I, C] of transitMarks()) {
    let [d, p] = c(X, Z);
    Math.hypot(d - t / 2, p - t / 2) < t / 2 - 14 && (e.fillStyle = C, e.strokeStyle = "#fff", e.lineWidth = 3, e.beginPath(), e.arc(d, p, 14, 0, 7), e.fill(), e.stroke(), e.font = "15px Jua, sans-serif", e.fillText(I, d, p + 1));
  }
  if (extras) for (let u of extras.caves) {
    let [d, p] = c(u.mouth.x, u.mouth.z);
    Math.hypot(d - t / 2, p - t / 2) < t / 2 - 14 && (e.fillStyle = "#3a2f8a", e.strokeStyle = "#fff", e.lineWidth = 3, e.beginPath(), e.arc(d, p, 13, 0, 7), e.fill(), e.stroke(), e.font = "14px Jua, sans-serif", e.fillText("🕳", d, p + 1));
  }
  if (extras) {
    let u = extras.teacher,
      [d, p] = c(u.x, u.z);
    Math.hypot(d - t / 2, p - t / 2) < t / 2 - 14 && (e.fillStyle = "#7b4fd0", e.strokeStyle = "#fff", e.lineWidth = 3, e.beginPath(), e.arc(d, p, 14, 0, 7), e.fill(), e.stroke(), e.font = "15px Jua, sans-serif", e.fillText("📚", d, p + 1));
  }
  e.translate(t / 2, t / 2), e.rotate(-(cam.yaw + Math.PI) + Math.PI), e.fillStyle = "#ff3b5c", e.strokeStyle = "#fff", e.lineWidth = 4, e.beginPath(), e.moveTo(0, -20), e.lineTo(14, 14), e.lineTo(0, 7), e.lineTo(-14, 14), e.closePath(), e.stroke(), e.fill(), e.restore(), e.fillStyle = "#5a3a1c", e.font = "22px Jua, sans-serif", e.textAlign = "center", e.fillText("N", t / 2, 22), $("#mmNext").textContent = f ? `🧭 다음: ${f.name}` : "🎉 제주 한 바퀴 완성!";
}
function mount(i) {
  let e = !!RIDE_INFO[i.kind || "horse"].water;
  me.dive && endDive(me), riding = i, i.rider = me, me.riding = i, me.pos.set(i.x, e || i.summoned ? i.root.position.y : heightAt(i.x, i.z), i.z), me.yaw = i.yaw, me.gliding = false, me.leap = 0, me.vy = 0, tone(440, 0.15, "triangle"), tone(660, 0.2, "triangle", 0.1, 0.12);
  let t = RIDE_INFO[i.kind || "horse"];
  toast(i.kind === "horse" || !i.kind ? "🐎 이랴! W로 달리고, 깃발 고리를 지나 보세요 (내릴 때 E)" : t.fly ? `${t.icon} ${josa(t.name, "을", "를")} 탔어요! Space 위로 · X 아래로 · Shift 더 빨리 · 내릴 때 E` : t.hover ? `${t.icon} ${t.name}! 땅도 물 위도 씽씽 · Space 점프 · 내릴 때 E` : e ? `${t.icon} ${josa(t.name, "을", "를")} 탔어요! Shift로 더 빨리` + (t.leap ? " · Space로 물 위로 점프" : "") + (t.dive ? " · C로 잠수" : "") + " · 내릴 때 E" : `${t.icon} ${josa(t.name, "을", "를")} 탔어요! Shift로 더 빨리 · 내릴 때 E`), net.send({
    f: flagBits()
  });
}
function dismount() {
  let i = riding;
  i && (riding = null, me.riding = null, i.rider = null, i.flying = false, i.summoned && (i.root.visible = false, toast(`${RIDE_INFO[i.kind].icon} ${josa(RIDE_INFO[i.kind].name, "이", "가")} 가방으로 돌아갔어요 · R 키로 다시 불러요`)), RIDE_INFO[i.kind || "horse"].water && (me.dive && endDive(me), i.home = {
    x: i.x,
    z: i.z,
    r: i.home?.r || 8
  }, i.tx = i.x, i.tz = i.z, i.wait = 3, i.pitch = 0), me.pos.x += Math.cos(me.yaw) * 1.2, me.pos.z -= Math.sin(me.yaw) * 1.2, i.kind === "bike" && i.root.position.set(i.x, heightAt(i.x, i.z), i.z), net.send({
    f: flagBits()
  }));
}
function checkPlaces() {
  for (let i of SPOTS) !i.npc && !stamps.includes(i.id) && Math.hypot(me.pos.x - i.at.x, me.pos.z - i.at.z) < 14 && giveStamp(i);
  riding && (riding.kind || "horse") === "horse" && st.flags.forEach((i, e) => {
    !i.done && Math.hypot(i.x - me.pos.x, i.z - me.pos.z) < 2.4 && (i.done = true, addProgress("horse", e));
  }), Math.hypot(me.pos.x - wn.x, me.pos.z - wn.z) < 13 && me.pos.y > 12 && addProgress("sunrise", 0), Math.hypot(me.pos.x - Kt.x, me.pos.z - Kt.z) < 16 && me.pos.y > heightAt(Kt.x + 14, Kt.z) - 3 && addProgress("halla", 0);
}
var talk = {
  open: false,
  npc: null,
  i: 0,
  typing: null
};
function openTalk(i) {
  talk.open = true, talk.npc = i, talk.i = -1, document.exitPointerLock?.(), keys.clear(), $("#talkName").textContent = i.spot.npc.name, $("#talkIcon").textContent = i.icon || {
    guide: "🧢",
    ranger: "🌿",
    local: "🙂",
    granny: "👵",
    haenyeo: "🤿",
    rancher: "🐴",
    farmer: "🍊",
    lifeguard: "🛟"
  }[i.spot.npc.look] || "🙂", $("#talkPlace").textContent = i.spot.name, $("#talkDesc").textContent = i.spot.desc;
  let e = $("#talkPhoto");
  i.spot.photo ? (e.href = i.spot.photo, e.style.display = "") : e.style.display = "none";
  let t = i.spot.mission && MISSIONS.find(n => n.id === i.spot.mission);
  talk.lines = t && progress[t.id] >= t.goal && i.spot.doneTalk ? i.spot.doneTalk : i.spot.talk || [], $("#talk").classList.add("show"), i.doll.face("happy"), i.doll.emote("wave"), tone(620, 0.1), talkNext();
}
function talkNext() {
  let i = talk.npc;
  if (!i) return;
  let e = talk.lines || i.spot.talk || [];
  if (talk.typing) {
    clearInterval(talk.typing), talk.typing = null, $("#talkText").textContent = e[talk.i];
    return;
  }
  if (talk.i++, talk.i >= e.length) {
    if (i.onDone) { closeTalk(), i.onDone(); return; }
    setTimeout(() => toast(`📝 E를 다시 누르면 ${i.spot.npc.name}의 문제를 풀 수 있어요 · 맞히면 🪙`), 5200);
    let s = i.spot;
    talked.includes(s.id) || (talked.push(s.id), store.set("talked", talked)), closeTalk(), giveStamp(s);
    return;
  }
  let t = e[talk.i],
    n = 0;
  $("#talkText").textContent = "", talk.typing = setInterval(() => {
    n += 2, $("#talkText").textContent = t.slice(0, n), n >= t.length && (clearInterval(talk.typing), talk.typing = null);
  }, 24), $("#talkNext").innerHTML = talk.i === e.length - 1 ? "고맙수다! 👋" : '다음 <span class="bob">▼</span>', $("#talkPage").textContent = e.map((s, r) => r === talk.i ? "●" : "○").join(""), i.doll.say(t.length > 22 ? t.slice(0, 21) + "…" : t);
}
function closeTalk() {
  talk.typing && clearInterval(talk.typing), talk.typing = null, talk.open = false, $("#talk").classList.remove("show");
  let i = talk.npc;
  if (talk.npc = null, i?.spot.mission) {
    let e = MISSIONS.find(t => t.id === i.spot.mission);
    progress[e.id] < e.goal && toast(`${e.icon} 미션: ${e.text}`);
  }
}
$("#talkNext").addEventListener("click", i => {
  i.stopPropagation(), talkNext();
});
$("#talkBox").addEventListener("click", talkNext);
$("#talkClose").addEventListener("click", i => {
  i.stopPropagation(), closeTalk();
});
$("#talkEnd").addEventListener("click", i => {
  i.stopPropagation(), closeTalk(), tone(440, 0.06);
});
var lastDoor = null;
function fadeDo(i) {
  $("#fade").classList.add("on"), setTimeout(() => {
    i(), $("#fade").classList.remove("on");
  }, 320);
}
function enterRoom(i) {
  riding && dismount(), me.seat && standUp(), Oo && (Oo = null), me.gliding = false, lastDoor = {
    x: i.x,
    z: i.z,
    y: i.y
  }, tone(520, 0.08), tone(390, 0.12, "sine", 0.08, 0.08), fadeDo(() => {
    let e = i.room;
    me.pos.set(e.spawn.x, ROOM_Y + 0.02, e.spawn.z), me.vx = me.vz = me.vy = 0, me.onGround = true, me.yaw = Math.PI, cam.yaw = 0, cam.pitch = -0.12, cam.dist = Math.min(cam.dist, 4.2), camPos.set(0, 0, 0), xr && (xr.yaw = 0), toast(e.tip), lx.includes(e.id) || (lx.push(e.id), store.set("roomsSeen", lx), bag.points += 5, saveBag(), updatePoints(), sys(`🚪 ${e.name} 안을 처음 구경했어요! 🪙 +5`));
  });
}
function leaveRoom(i) {
  let e = extras.room,
    t = lastDoor || e && extras.doors.find(s => s.room === e) || {
      x: -86,
      z: -51,
      y: heightAt(-86, -51)
    },
    n = () => {
      me.seat && standUp(), me.pos.set(t.x, groundAt(t.x, t.z, t.y + 1.2) + 0.05, t.z), me.vx = me.vz = me.vy = 0, camPos.set(0, 0, 0);
    };
  i === true ? n() : (tone(390, 0.08), tone(520, 0.12, "sine", 0.08, 0.08), fadeDo(n));
}
var lx = store.get("roomsSeen", []);
function addCoins(i) {
  const g = Math.round(i * (bag.abilities.includes("clover") ? 1.5 : 1) * (fxOn("coin2") ? 2 : 1));
  bag.points += g; saveBag(); updatePoints(); return g;
}
function pickShell(i) {
  i.back = 160, i.mesh.visible = false;
  let e = addCoins(5);
  tone(990, 0.08, "triangle"), tone(1320, 0.12, "triangle", 0.08, 0.08), toast(`🐚 소라를 주웠어요!  🪙 +${e}`);
}
function giveSpecial(id) {
  const k = MOUNTS[id] ? "rides" : "abilities", t = grantTimed(k, id, 3);
  sys(`${t} 동안 쓸 수 있어요! ` + (k === "rides" ? "가방의 「부르기」나 R 키로 타요." : ABILITIES[id].text)); return t;
}
var chestsOpen = store.get("chests", []);
function openChest(i, e) {
  if (i.open = true, i.lid.rotation.x = -1.25, i.coins.visible = true, i.beam && (i.beam.visible = false), e) return "";
  i.id && !chestsOpen.includes(i.id) && (chestsOpen.push(i.id), store.set("chests", chestsOpen), chestT[i.id] = Date.now() + (i.reward.item ? 3 : 1) * DAY, store.set("chestT", chestT));
  let t = i.reward.item ? giveSpecial(i.reward.item) : `🪙 +${addCoins(i.reward.coins)}`;
  return fanfare(), confetti(), me.doll.emote("happy"), t;
}
function tryChest(i) {
  if (performance.now() < (i.lockUntil || 0)) { toast("🔒 자물쇠가 아직 잠겨 있어요 · 조금 뒤에 다시 도전해요"); tone(220, 0.12, "triangle", 0.06); return; }
  startQuiz({ single: true, face: i.gold ? "👑" : "🗝", title: i.gold ? "황금 보물 상자의 수수께끼" : "보물 상자의 수수께끼", sub: (i.gold ? "특별 아이템 3일! 조금 어려운 문제예요 · " : "") + "정답을 맞히면 상자가 열려요 (국어 · 수학 · 사회 · 과학)", subjects: SUBJECTS, level: i.gold ? 3 : 2,
    onRight: () => "⭕ 정답! 상자가 열렸어요 · " + openChest(i),
    onWrong: () => { i.lockUntil = performance.now() + 12e3; return `❌ 아쉬워요. 정답은 「${quiz.q.a[0]}」 · 조금 뒤에 다시 도전해요`; } });
}
var caveProg = store.get("caveProg", {});
function talkGuard(i) {
  let e = caveProg[i.id] || (caveProg[i.id] = {
      n: 0,
      done: false
    }),
    t = i.subject === "국어" ? "높임말" : i.subject;
  startQuiz({
    face: i.icon,
    title: `${i.guard}의 ${t} 퀴즈`,
    sub: e.done ? "동굴의 보물은 이미 받았어요 · 맞히면 🪙 10개" : `세 문제를 맞히면 동굴의 보물을 줄게요! (지금 ${e.n} / 3)`,
    subjects: [i.subject],
    onRight: () => e.done ? `⭕ 정답이에요!  🪙 +${addCoins(10)}` : (e.n++, store.set("caveProg", caveProg), e.n < 3 ? (fanfare(), `⭕ 정답이에요! 보물까지 ${3 - e.n}문제 남았어요`) : (e.done = true, e.until = Date.now() + 3 * DAY, store.set("caveProg", caveProg), openChest(i.chest, true), fanfare(), confetti(), me.doll.emote("happy"), `🎉 세 문제 성공! 동굴의 보물: ${giveSpecial(i.reward)} + 🪙 ${addCoins(50)}`))
  });
}
function caveStep() {
  if (!extras || extras.room) {
    me.cave = null;
    return;
  }
  if (me.cave) {
    let i = me.cave,
      e = i.near(me.pos.x, me.pos.z);
    if (e.along < -1.2 && e.s < 0.5) {
      me.cave = null, toast("🌊 동굴 밖으로 나왔어요 · C를 누르면 물 위로 올라가요");
      return;
    }
    me.dive || (me.dive = true, me.diveT = 1), me.diveUp = false, i.clamp(me.pos, e, 0.45);
    return;
  }
  if (!(me.pos.y > -3)) for (let i of extras.caves) {
    if (Math.abs(me.pos.x - i.cx) > 70 || Math.abs(me.pos.z - i.cz) > 70) continue;
    let e = i.near(me.pos.x, me.pos.z),
      t = i.top(e);
    if (!(e.d > e.R + 0.35 || me.pos.y > t + 0.35 || e.s < 0.5 && e.along < -0.3)) if (e.s < 5 && me.dive) me.cave = i, tone(260, 0.3, "sine", 0.06), tone(390, 0.4, "sine", 0.05, 0.2), toast(`🕳 ${i.name}에 들어왔어요 · 안에서는 숨이 줄지 않아요 · 끝까지 가면 ${i.guard}가 기다려요`), cx.includes(i.id) || (cx.push(i.id), store.set("cavesSeen", cx), sys(`🕳 ${i.name}을(를) 발견했어요!  🪙 +${addCoins(10)}`));else if (me.pos.y > e.fy + e.H * 0.5) me.pos.y = t + 0.36;else {
      let n = (e.R + 0.36) / Math.max(e.d, 0.01);
      me.pos.x = e.cx + (me.pos.x - e.cx) * n, me.pos.z = e.cz + (me.pos.z - e.cz) * n;
    }
  }
}
var cx = store.get("cavesSeen", []),
  hx = 0,
  magnetTarget = null;
function updateMagnet(i) {
  let e = $("#tguide");
  if (!bag.abilities.includes("magnet") || extras.room) {
    e.classList.remove("show"), magnetTarget = null;
    return;
  }
  if (hx -= i, hx <= 0) {
    hx = 0.5;
    let o = 1e9;
    magnetTarget = null;
    let a = (l, c, h, f) => {
      let u = Math.hypot(l - me.pos.x, h - me.pos.z, (c - me.pos.y) * 0.5);
      u < o && (o = u, magnetTarget = {
        x: l,
        y: c,
        z: h,
        label: f
      });
    };
    for (let l of extras.chests) l.open || a(l.x, l.y, l.z, l.gold ? "👑 황금 상자" : l.land ? "🗝 보물 상자" : "🗝 바닷속 상자");
    for (let l of extras.caves) caveProg[l.id]?.done || (me.cave === l ? a(l.guardPos.x, l.guardPos.y, l.guardPos.z, `${l.icon} ${l.guard}`) : a(l.mouth.x, l.mouth.y, l.mouth.z, "🕳 동굴 입구"));
  }
  let t = magnetTarget;
  if (!t) {
    e.classList.add("show"), $("#tguideText").textContent = "보물을 모두 찾았어요!", $("#tguideArrow").style.visibility = "hidden";
    return;
  }
  let n = Math.hypot(t.x - me.pos.x, t.z - me.pos.z),
    s = t.y - me.pos.y,
    r = Math.atan2(t.x - camera.position.x, t.z - camera.position.z) - Math.atan2(camera.getWorldDirection(bp).x, bp.z);
  e.classList.add("show"), $("#tguideArrow").style.visibility = "visible", $("#tguideArrow").style.transform = `rotate(${(-r * 180 / Math.PI).toFixed(0)}deg)`, $("#tguideText").textContent = `${t.label} ${Math.round(n)}m` + (s < -3 ? " · 물속" : s > 6 ? " · 위쪽" : "");
}
var quiz = {
  open: false,
  ctx: null,
  q: null,
  opts: [],
  picked: -1,
  streak: 0,
  right: 0,
  n: 0,
  msg: "",
  recent: store.get("quizRecent", []),
  lock: 0
};
function startQuiz(i) {
  quiz.ctx = i, quiz.open = true, quiz.right = 0, quiz.n = 0, quiz.streak = 0, modalOpen = true, document.exitPointerLock?.(), keys.clear();
  let e = $("#quiz .qhead");
  e.querySelector(".face").textContent = i.face, e.querySelector("b").textContent = i.title, e.querySelector("small").textContent = i.sub, $("#quizEnd").textContent = i.single ? "닫기" : "그만하기", $("#quizStory").style.display = i.story ? "" : "none";
  nextQuiz(), $("#quiz").classList.add("show"), tone(660, 0.1), tone(880, 0.14, "sine", 0.1, 0.1);
}
function openQuiz() {
  riding && dismount();
  const T = extras.teacher.doll; T.emote("wave"), T.say("문제 나갑니다!");
  startQuiz({ face: "👨‍🏫", title: "이주성 선생님의 종합 퀴즈", sub: "국어 · 수학 · 사회 · 과학 · 어려운 문제일수록 🪙이 많아요 · 세 문제 연속이면 보너스!", subjects: SUBJECTS,
    onRight: () => { const b = quiz.streak % 3 === 0, g = addCoins(coinFor(quiz.q) + (b ? 15 : 0)); T.emote("happy"), T.say("정답! 참 잘했어요 👏"); return `⭕ 정답이에요!  🪙 +${g}` + (b ? " (3문제 연속 보너스!)" : ""); },
    onWrong: () => (T.say("아쉬워요! 설명을 읽어 봐요"), null),
    onClose: () => { quiz.right && sys(`👨‍🏫 종합 퀴즈 ${quiz.right}문제를 맞혔어요! 또 풀러 와요.`), T.say("또 만나요!"); } });
}
function nextQuiz() {
  const c = quiz.ctx; if (c.finished || c.limit && quiz.n >= c.limit) return closeQuiz();
  const q = pickQuestion(c);
  quiz.recent.push(q.q.slice(0, 26) + q.a[0].slice(0, 6)); while (quiz.recent.length > 90) quiz.recent.shift(); store.set("quizRecent", quiz.recent);
  quiz.q = q, quiz.picked = -1, quiz.msg = "", quiz.hint = false, quiz.n++, quiz.opts = q.a.map((t, k) => ({ t, ok: k === 0 })).sort(() => Math.random() - 0.5), drawQuiz();
}
function answerQuiz(i) {
  if (quiz.picked >= 0 || !quiz.q || !quiz.opts[i]) return;
  const ok = quiz.opts[i].ok, c = quiz.ctx;
  quiz.picked = i, quiz.lock = performance.now() + (ok ? 400 : 2500);
  if (ok) quiz.right++, quiz.streak++, fanfare(), quiz.msg = c.onRight(); else quiz.streak = 0, tone(240, 0.18, "triangle", 0.08), tone(200, 0.25, "triangle", 0.08, 0.15), quiz.msg = c.onWrong?.() || `❌ 아쉬워요. 정답은 「${quiz.q.a[0]}」`;
  quiz.msg += recordAnswer(quiz.q, ok); drawQuiz();
}
function quizFeed() {
  return quiz.picked < 0 ? "" : quiz.msg + `
💡 ` + quiz.q.why;
}
function drawQuiz() {
  const q = quiz.q; if (!q) return;
  const c = quiz.ctx, done = quiz.picked >= 0, tp = `${q.again ? "🔁 복습 · " : ""}${SUBJ_ICON[q.s]} ${q.s} · ${q.t}` + (q.lv > 1 ? " · " + "★".repeat(q.lv - 1) : "");
  $("#quizTopic").textContent = c.single ? tp : `${quiz.n}번째 문제 · ${tp}`, $("#quizQ").textContent = q.q;
  const box = $("#quizOpts"); box.innerHTML = "";
  quiz.opts.forEach((o, k) => { const b = document.createElement("button"); b.textContent = `${"①②③④"[k]}  ${o.t}`; if (done) { b.disabled = true; if (o.ok) b.className = "right"; else if (k === quiz.picked) b.className = "wrong"; } b.onclick = () => answerQuiz(k); box.appendChild(b); });
  const fd = $("#quizFeed"), L = quizFeed().split("\n"); fd.textContent = "";
  if (L[0]) { const b = document.createElement("b"); b.textContent = L[0]; fd.append(b, document.createElement("br"), L[1] || ""); } else if (quiz.hint && q.h) fd.textContent = "🔎 힌트: " + q.h;
  $("#quizHint").style.display = q.h && !done && !quiz.hint ? "" : "none";
  $("#quizStat").textContent = c.single ? `🪙 ${bag.points}` : `맞힌 문제 ${quiz.right}개 · 연속 ${quiz.streak}개 · 🪙 ${bag.points}`;
  $("#quizNext").style.visibility = done && !c.single ? "visible" : "hidden", $("#quizNext").textContent = c.finished || c.limit && quiz.n >= c.limit ? "끝내기 ✔" : "다음 문제 ▶";
}
function closeQuiz() {
  quiz.open && (quiz.open = false, modalOpen = false, $("#quiz").classList.remove("show"), quiz.ctx?.onClose?.());
}
$("#quizNext").addEventListener("click", () => {
  performance.now() < quiz.lock || (tone(700, 0.05), nextQuiz());
});
$("#quizEnd").addEventListener("click", () => {
  closeQuiz(), tone(440, 0.06);
});
function closeModals() {
  document.querySelectorAll(".modal").forEach(i => i.classList.remove("show")), modalOpen = false, quiz.open = false;
}
document.querySelectorAll("[data-close]").forEach(i => i.addEventListener("click", closeModals));
function openMap() {
  modalOpen = true, document.exitPointerLock?.(), keys.clear(), $("#map").classList.add("show"), drawMap();
}
function mapXY(i, e) {
  let t = mapInfo;
  return [(i - t.X0) / (t.X1 - t.X0) * 100, (e - t.Z0) / (t.Z1 - t.Z0) * 100];
}
function drawMap() {
  let i = $("#mapWrap");
  if (!i.dataset.ready) {
    i.prepend(mapInfo.canvas), mapInfo.canvas.id = "mapCanvas";
    for (let o of SPOTS) {
      let a = document.createElement("button");
      a.className = "pin";
      let [l, c] = mapXY(o.at.x, o.at.z);
      a.style.left = l + "%", a.style.top = c + "%";
      let h = o.mission ? MISSIONS.find(f => f.id === o.mission) : null;
      a.dataset.id = o.id, a.dataset.icon = h ? h.icon : "📍", a.innerHTML = `<i>${h ? h.icon : "📍"}</i><span>${o.name}</span>`, a.onclick = () => {
        if (!stamps.includes(o.id)) {
          toast("☁️ 아직 구름 속이에요 · 직접 찾아가 가이드의 이야기를 들으면 도장을 받아요"), tone(240, 0.12, "triangle", 0.07);
          return;
        }
        closeModals(), travel(o);
      }, i.appendChild(a);
    }
    let s = document.createElement("canvas");
    s.id = "fogCanvas", s.width = mapInfo.canvas.width, s.height = mapInfo.canvas.height, i.insertBefore(s, i.children[1]);
    let r = document.createElement("div");
    r.id = "meDot", i.appendChild(r), i.dataset.ready = 1;
  }
  ME(), i.querySelectorAll(".pin").forEach(s => {
    let r = stamps.includes(s.dataset.id) || visited.includes(s.dataset.id);
    s.classList.toggle("locked", !r), s.classList.toggle("stamped", stamps.includes(s.dataset.id)), s.querySelector("i").textContent = r ? s.dataset.icon || s.querySelector("i").textContent : "☁️";
  }), $("#mapCount").textContent = `🗺 명소 도장 ${stamps.length} / ${SPOTS.length}`;
  let e = extras?.room && lastDoor ? lastDoor : me.pos,
    [t, n] = mapXY(e.x, e.z);
  if ($("#meDot").style.left = t + "%", $("#meDot").style.top = n + "%", i.querySelectorAll(".friend").forEach(s => s.remove()), extras && !i.querySelector(".caveDot")) for (let s of [...extras.caves, { name: "제주 우주 발사장", mouth: LAUNCH, icon: "🚀" }, ...transitMarks().map(([x, z, icon, c, name]) => ({ name, mouth: { x, z }, icon }))]) {
    let r = document.createElement("div");
    r.className = "caveDot", r.textContent = s.icon || "🕳", r.title = s.name, r.style.cssText = "position:absolute;transform:translate(-50%,-50%);font-size:18px;pointer-events:none;filter:drop-shadow(0 1px 2px #000a);z-index:2;background:#3a2f8acc;border-radius:50%;width:26px;height:26px;display:grid;place-items:center;border:2px solid #fff";
    let [o, a] = mapXY(s.mouth.x, s.mouth.z);
    r.style.left = o + "%", r.style.top = a + "%", i.appendChild(r);
  }
  if (extras) {
    let s = $("#teacherDot");
    s || (s = document.createElement("div"), s.id = "teacherDot", s.textContent = "👨‍🏫", s.title = "이주성 선생님 (사회 퀴즈)", s.style.cssText = "position:absolute;transform:translate(-50%,-50%);font-size:22px;pointer-events:none;filter:drop-shadow(0 1px 2px #0008);z-index:3", i.appendChild(s));
    let [r, o] = mapXY(extras.teacher.x, extras.teacher.z);
    s.style.left = r + "%", s.style.top = o + "%";
  }
  for (let s of remotes.values()) {
    let r = document.createElement("div");
    r.className = "friend";
    let [o, a] = mapXY(s.pos.x, s.pos.z);
    r.style.left = o + "%", r.style.top = a + "%", r.title = s.doll.name, i.appendChild(r);
  }
}
var xA = Array.from({
  length: 260
}, () => [Math.random(), Math.random(), 0.03 + Math.random() * 0.05, Math.random()]);
function ME() {
  let i = $("#fogCanvas");
  if (!i) return;
  let e = i.getContext("2d"),
    t = i.width,
    n = i.height;
  e.globalCompositeOperation = "source-over", e.clearRect(0, 0, t, n);
  let s = e.createLinearGradient(0, 0, 0, n);
  s.addColorStop(0, "rgba(236,242,250,0.94)"), s.addColorStop(1, "rgba(214,224,238,0.94)"), e.fillStyle = s, e.fillRect(0, 0, t, n);
  for (let [o, a, l, c] of xA) {
    let h = e.createRadialGradient(o * t, a * n, 0, o * t, a * n, l * t);
    h.addColorStop(0, `rgba(255,255,255,${0.7 + c * 0.3})`), h.addColorStop(1, "rgba(255,255,255,0)"), e.fillStyle = h, e.beginPath(), e.arc(o * t, a * n, l * t, 0, 7), e.fill();
  }
  e.globalCompositeOperation = "destination-out";
  let r = (o, a, l) => {
    let [c, h] = mapXY(o, a),
      f = c / 100 * t,
      u = h / 100 * n,
      d = l / (mapInfo.X1 - mapInfo.X0) * t,
      p = e.createRadialGradient(f, u, d * 0.55, f, u, d);
    p.addColorStop(0, "rgba(0,0,0,1)"), p.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = p, e.beginPath(), e.arc(f, u, d, 0, 7), e.fill();
  };
  for (let o of /* @__PURE__ */new Set([...stamps, ...visited])) {
    let a = SPOT[o];
    a && r(a.at.x, a.at.z, 46);
  }
  me && r(me.pos.x, me.pos.z, 34), e.globalCompositeOperation = "source-over";
}
function travel(i) {
  me.trip && endTrip();
  riding && dismount(), me.seat && standUp(), me.cave = null, me.dive && endDive(me), $("#fade").classList.add("on"), setTimeout(() => {
    let e = i.tp || i.at,
      t = e.x + 2,
      n = e.z + 3;
    for (let s = 0; s < 12 && heightAt(t, n) < 0.6; s++) t += (i.at.x - t) * 0.3 - 1, n += (i.at.z - n) * 0.3 - 1;
    me.pos.set(t, heightAt(t, n) + 0.2, n), me.vx = me.vz = me.vy = 0, cam.yaw = Math.atan2(t - i.at.x, n - i.at.z) || 0, camPos.set(0, 0, 0), $("#fade").classList.remove("on"), toast(i.tp ? `📍 ${i.name} — 길을 따라 꼭대기까지 올라가 보세요!` : `📍 ${i.name}`);
  }, 450);
}
function openBook() {
  modalOpen = true, document.exitPointerLock?.(), keys.clear();
  let i = $("#bookList");
  i.innerHTML = "";
  for (let t of MISSIONS) {
    let n = progress[t.id] >= t.goal,
      s = document.createElement("div");
    s.className = "stamp" + (n ? " ok" : ""), s.innerHTML = `<div class="ic">${t.icon}</div><div><b></b><small></small></div><div class="pg">${n ? "완료!" : progress[t.id] + " / " + t.goal}</div>`, s.querySelector("b").textContent = t.title, s.querySelector("small").textContent = t.text, i.appendChild(s);
  }
  let e = $("#placeStamps");
  e.innerHTML = "";
  for (let t of SPOTS) {
    let n = stamps.includes(t.id),
      s = document.createElement("div");
    s.className = "pstamp" + (n ? " ok" : ""), s.innerHTML = '<div class="ring"><span></span></div><small></small>', s.querySelector("span").textContent = n ? t.name.replace(/[·].*$/, "").slice(0, 6) : "?", s.querySelector("small").textContent = n ? t.name : "아직 몰라요", e.appendChild(s);
  }
  $("#book").classList.add("show");
}
var yA = {
  harubang: "🗿",
  pig: "🐷",
  horse: "🐎",
  gyul: "🍊",
  haenyeo: "🐚",
  sunrise: "🌅",
  halla: "⛰"
};
function drawMissionBar() {
  let i = $("#missionBar");
  if (!i) return;
  let e = typeof nextGoal == "function" ? nextGoal() : null,
    t = store.get("mbOpen2", false);
  i.classList.toggle("closed", !t);
  let n = `<div class="mi${stamps.length >= SPOTS.length ? " done" : ""}"><i>${stamps.length >= SPOTS.length ? "✔" : "🗣"}</i>명소 이야기 듣기 ${stamps.length}/${SPOTS.length}</div>`;
  i.innerHTML = '<div class="mtitle">📒 미션 ' + MISSIONS.filter(s => progress[s.id] >= s.goal).length + "/" + MISSIONS.length + `<button class="mbTog" title="펼치기/닫기">${t ? "▲" : "▼"}</button></div>` + (t ? n : "") + MISSIONS.map(s => {
    let r = progress[s.id] >= s.goal,
      o = SPOTS.find(l => l.mission === s.id),
      a = e && o && e.id === o.id;
    return `<div class="mi${r ? " done" : ""}${a ? " cur" : ""}"><i>${r ? "✔" : yA[s.id] || "•"}</i>${s.title}${!r && s.goal > 1 ? ` ${progress[s.id] || 0}/${s.goal}` : ""}</div>`;
  }).join(""), t || i.querySelectorAll(".mi").forEach(s => s.remove());
}
$("#missionBar")?.addEventListener("click", i => {
  if (i.target.closest(".mbTog") || i.target.closest(".mtitle")) {
    store.set("mbOpen2", !store.get("mbOpen2", false)), drawMissionBar();
    return;
  }
  openBook();
});
function updateBook() {
  drawMissionBar();
  let i = MISSIONS.filter(e => progress[e.id] >= e.goal).length;
  $("#btnBook").innerHTML = `📒 수첩 <b>${i}/${MISSIONS.length}</b> <b>🗺${stamps.length}</b>`;
}
$("#btnMap").addEventListener("click", openMap);
$("#btnBook").addEventListener("click", openBook);
$("#btnBag").addEventListener("click", openBag);
$("#btnMusic").addEventListener("click", i => {
  i.stopPropagation(), $("#volPanel").classList.toggle("show"), applyVol();
});
$("#volMusic").addEventListener("input", i => {
  vol.music = i.target.value / 100, vol.music > 0 && !settings.music && setMusic(true), applyVol();
});
$("#volSfx").addEventListener("input", i => {
  vol.sfx = i.target.value / 100, applyVol(), blip(700);
});
$("#volMute").addEventListener("click", toggleMute);
$("#volClose").addEventListener("click", () => $("#volPanel").classList.remove("show"));
bx();
$("#rwOk").addEventListener("click", () => {
  closeModals();
});
$("#rwBag").addEventListener("click", () => {
  closeModals(), openBag();
});
$("#bookReset").addEventListener("click", () => {
  for (let i of MISSIONS) progress[i.id] = 0, doneMap[i.id] = [];
  store.set("progress", progress), store.set("done", doneMap), st.gyuls.forEach(i => {
    i.taken = false, i.mesh.visible = true;
  }), st.shells.forEach(i => {
    i.taken = false, i.group.visible = true, i.glow.visible = i.beam.visible = i.arrow.visible = true, i.shell.visible = false, i.shell.position.y = 0.25;
  }), uE(), st.flags.forEach(i => i.done = false), updateBook(), openBook();
});
$("#btnHelp").addEventListener("click", () => {
  modalOpen = true, document.exitPointerLock?.(), $("#help").classList.add("show");
});
$("#helpOk").addEventListener("click", () => {
  closeModals(), store.set("helpSeen", true);
});
$("#btnSet").addEventListener("click", () => {
  modalOpen = true, document.exitPointerLock?.(), $("#settings").classList.add("show");
});
var _E = [];
function makeLabels() {
  for (let i of SPOTS) {
    let e = document.createElement("canvas");
    e.width = 512, e.height = 128;
    let t = e.getContext("2d");
    t.font = '56px "Jua","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
    let n = Math.min(500, t.measureText(i.name).width + 70);
    t.fillStyle = "rgba(255,255,255,0.92)", t.beginPath(), t.roundRect(256 - n / 2, 14, n, 84, 42), t.fill(), t.fillStyle = "#ff7a1a", t.beginPath(), t.arc(256 - n / 2 + 40, 56, 14, 0, 7), t.fill(), t.fillStyle = "#1d2433", t.textAlign = "center", t.textBaseline = "middle", t.fillText(i.name, 272, 58);
    let s = new CanvasTex(e);
    s.colorSpace = SRGB;
    let r = new Sprite(new SpriteMat({
      map: s,
      depthWrite: false,
      transparent: true,
      depthTest: false,
      color: new Color(1.15, 1.15, 1.15)
    }));
    r.renderOrder = 30;
    let o = Math.max(heightAt(i.at.x, i.at.z), 0) + 9;
    r.position.set(i.at.x, o, i.at.z), scene.add(r), _E.push({
      sp: r,
      s: i
    });
  }
}
function updateLabels() {
  for (let i of _E) {
    let e = camera.position.distanceTo(i.sp.position);
    i.sp.visible = e > 22 && e < 330;
    let t = mn.clamp(e * 0.045, 2.2, 9);
    i.sp.scale.set(t, t / 4, 1), i.sp.material.opacity = mn.clamp((e - 22) / 15, 0, 1);
  }
}
var net = UM({
    onStatus: i => {
      SE = i;
      let e = $("#netBadge");
      i.mode === "online" ? e.textContent = `🟢 ${i.room}번 방` : i.mode === "reconnecting" ? e.textContent = "🟡 다시 연결 중" : i.mode === "lobby" ? e.textContent = "🟢 온라인" : e.textContent = "⚪ 혼자 모드", e.title = i.mode === "solo" ? "claude.ai에 로그인해 이 페이지를 열면 친구와 같이 놀 수 있어요" : "", i.mode === "solo" && window.claude?.use ? $("#lobbyNet").innerHTML = '지금은 혼자 여행 모드예요. 로그인 없이 친구들과 함께하려면 <a href="https://jeju-hamkke.time-interview-server.workers.dev" target="_blank" rel="noopener" style="color:#ffd86b">함께하기 주소</a>로 들어오세요.' : $("#lobbyNet").textContent = i.mode === "solo" ? "지금은 혼자 여행 모드예요 (컴퓨터 친구들이 같이 다녀요)" : i.mode === "online" ? `${i.room}번 방에 들어왔어요` : "친구들과 같이 놀 수 있어요 · 접속한 모두가 같은 방", updateCount();
    },
    onPeers: i => syncRemotes(i)
  }),
  SE = {
    mode: "solo"
  },
  flagBits = () => (me?.swimming ? 2 : 0) | (riding ? 4 : 0) | (me && !me.onGround && !me.swimming && !me.gliding ? 1 : 0) | (me?.seat || me?.trip?.k === "mono" ? 8 : 0) | (me?.seat?.lie ? 16 : 0) | (me?.gliding ? 32 : 0) | (me?.dive ? 64 : 0),
  EA = i => ({
    s: i.skin,
    o: i.outfit,
    c: i.color,
    h: i.hair,
    hc: i.hairColor
  }),
  ux = (i, e, t) => e.includes(i) ? i : t;
function _A(i = {}) {
  return {
    skin: ux(i.s, SKINS, SKINS[1]),
    outfit: ux(i.o, Na, "tshirt"),
    color: /^#[0-9a-f]{6}$/i.test(i.c) ? i.c : "#2f6fb5",
    hair: ux(i.h, wc, "short"),
    hairColor: /^#[0-9a-f]{6}$/i.test(i.hc) ? i.hc : "#231915"
  };
}
function syncRemotes(i) {
  let e = /* @__PURE__ */new Set();
  for (let t of i) {
    let n = t.presence || {};
    if (!Array.isArray(n.p) || n.p.length !== 3 || !n.p.every(Number.isFinite)) continue;
    e.add(t.peer);
    let s = remotes.get(t.peer),
      r = niceName(n.n),
      o = JSON.stringify(n.l || {});
    if (!s || s.lk !== o || s.name !== r) {
      s && (scene.remove(s.doll.root), s.doll.dispose(), s.horse && scene.remove(s.horse.root));
      let l = createDoll(_A(n.l), r, "remote");
      scene.add(l.root), brighten(l.root), s = {
        doll: l,
        lk: o,
        name: r,
        pos: new Vec3(...n.p),
        target: new Vec3(...n.p),
        yaw: n.y || 0,
        tyaw: n.y || 0,
        speed: 0,
        f: 0,
        c: n.c?.i,
        e: n.e?.i,
        horse: null
      }, remotes.set(t.peer, s), started && sys(`🧳 ${r} 님이 제주에 왔어요`);
    }
    let a = n.a || {};
    if (rf(s.doll, {
      neck: COSTUMES.neck[a.n] ? a.n : null,
      balloon: COSTUMES.balloon[a.b] ? a.b : null
    }), brighten(s.doll.root), s.target.set(...n.p), s.tyaw = +n.y || 0, s.speed = +n.s || 0, s.f = +n.f || 0, s.k = n.k ?? 0, s.fx = String(a.x || "").slice(0, 40), false) ;
    n.e && n.e.i !== s.e && (s.e = n.e.i, playTalk(s.doll, n.e.k));
    s.g = cleanTrip(n.g), s.cid = /^[a-z0-9]{12}$/.test(n.i) ? n.i : "", s.q = Math.min(1e6, Math.max(0, Math.floor(+n.q || 0)));
  }
  for (let [t, n] of remotes) e.has(t) || (scene.remove(n.doll.root), n.doll.dispose(), n.horse && scene.remove(n.horse.root), remotes.delete(t), started && sys(`👋 ${n.name} 님이 떠났어요`));
  updateCount();
}
function updateRemotes(i) {
  for (let t of remotes.values()) {
    placeRemote(t) || (t.pos.distanceTo(t.target) > 15 ? t.pos.copy(t.target) : t.pos.lerp(t.target, Math.min(1, i * 8)));
    let s = t.tyaw - t.yaw;
    s = Math.atan2(Math.sin(s), Math.cos(s)), t.yaw += s * Math.min(1, i * 8);
    let r = me && Math.hypot(t.pos.x - me.pos.x, t.pos.z - me.pos.z) > (XR_LITE ? 70 : 170);
    if (t.doll.root.visible = !r, t.horse && (t.horse.root.visible = !r), r) continue;
    let o = !!(t.f & 4),
      a = RIDE_KINDS[t.k] || "horse";
    t.horse && (!o || t.horse.kind !== a) && (scene.remove(t.horse.root), t.horse = null), o && !t.horse && (t.horse = makeRide(a), t.horse.kind = a, scene.add(t.horse.root), brighten(t.horse.root)), t.doll.root.position.set(t.pos.x, t.pos.y + (o ? RIDE_INFO[a].seat : t.g?.[0] === "m" ? 0.3 : 0), t.pos.z), t.doll.root.scale.setScalar(fxScale(t.fx || "")), t.doll.root.rotation.y = t.yaw, t.doll.sitting = o || !!(t.f & 8), t.horse && (t.horse.flying = !!(t.f & 1)), t.doll.root.rotation.x = t.f & 16 ? -1.05 : t.f & 64 && !o ? 1.2 : 0, t.doll.root.rotation.order = "YXZ", tE(t.doll).visible = !!(t.f & 32), t.doll.update(i, o ? 0 : t.speed, !!(t.f & 1), !!(t.f & 2)), t.horse && (t.horse.root.position.copy(t.pos), t.horse.root.rotation.y = t.yaw, animateRide(t.horse, t.horse.kind, i, t.speed));
  }
  let e = Math.max(0, KM.length - remotes.size);
  people.filter(t => t.kind === "bot").forEach((t, n) => {
    t.doll.root.visible = n < e, t.hidden = n >= e;
  });
}
function updateCount() {
  let i = 1 + remotes.size;
  $("#count").textContent = SE.mode === "online" ? `제주에 ${i}명 · 모두 같은 방` : `제주에 ${i}명`;
}
function chipRow(i, e, t, n) {
  i.innerHTML = "";
  for (let [s, r] of e) {
    let o = document.createElement("button");
    o.className = "chip" + (s === t ? " on" : ""), o.innerHTML = r, o.onclick = () => n(s), i.appendChild(o);
  }
}
function drawSettings() {
  let i = Object.entries(QUALITY).map(([e, t]) => [e, t.label]);
  for (let e of ["#lobQuality", "#setQuality"]) chipRow($(e), i, settings.quality, t => {
    settings.quality = t, store.set("quality", t), applyQuality(), drawSettings();
  });
  for (let e of ["#lobView", "#setView"]) chipRow($(e), [["fp", "1인칭 <small>내 눈으로</small>"], ["tp", "3인칭 <small>뒤에서</small>"]], settings.view, QM);
  chipRow($("#setShadow"), [[true, "옅게"], [false, "끄기"]], settings.shadows, e => {
    settings.shadows = e, store.set("shadows", e), applyQuality(), drawSettings();
  }), chipRow($("#setMusic"), [[true, "켜기"], [false, "끄기"]], settings.music, e => {
    setMusic(e), drawSettings();
  }), chipRow($("#setSound"), [[true, "켜기"], [false, "끄기"]], !vol.mute, e => {
    vol.mute = !e, applyVol(), drawSettings();
  });
  for (let e of ["#lobSens", "#setSens"]) $(e).value = settings.sens;
}
for (let i of ["#lobSens", "#setSens"]) $(i).addEventListener("input", e => {
  settings.sens = +e.target.value, store.set("sens", settings.sens);
});
var myLook = Object.assign(dp(rand), store.get("look", {}));
wc.includes(myLook.hair) || (myLook.hair = "short");
Na.includes(myLook.outfit) || (myLook.outfit = "tshirt");
var myName = store.get("name", ""),
  zx = "여행자" + (1e3 + Math.floor(rand() * 9e3)),
  lobbyDoll = null,
  Gr = null;
function wA() {
  let i = [],
    e = [["yongduam", 34, -40], ["hamdeok", 30, -30], ["udo", 32, -36], ["seongsan", 40, -30], ["pyoseon", 28, 34], ["jeongbang", 30, 40], ["jusang", 26, 36], ["sanbang", 36, 34], ["hyeopjae", 30, -20], ["halla", 52, 0], ["airport", 36, -36]];
  for (let [t, n, s] of e) {
    let r = SPOT[t];
    if (!r) continue;
    let o = Math.atan2(r.z, r.x - 10),
      a = Math.cos(o) * Math.abs(s) * Math.sign(s || 1),
      l = Math.sin(o) * Math.abs(s) * Math.sign(s || 1),
      c = r.x + (s ? a : 0),
      h = r.z + (s ? l : 0),
      f = 0;
    for (let u = 0; u < 8; u++) {
      let d = u / 8 * Math.PI * 2;
      f = Math.max(f, heightAt(c + Math.cos(d) * 18, h + Math.sin(d) * 18), heightAt(c, h));
    }
    i.push({
      cam: new Vec3(c, Math.max(f, 0) + n, h),
      look: new Vec3(r.x, heightAt(r.x, r.z) + 2, r.z)
    });
  }
  return {
    cam: new ps(i.map(t => t.cam), true, "centripetal"),
    look: new ps(i.map(t => t.look), true, "centripetal"),
    t: 0,
    len: i.length
  };
}
var XM = new Vec3();
function bA(i) {
  Gr || (Gr = wA()), Gr.t = (Gr.t + i / (Gr.len * 8.5)) % 1, Gr.cam.getPointAt(Gr.t, camera.position), Gr.look.getPointAt((Gr.t + 0.012) % 1, XM), camera.up.set(0, 1, 0), camera.lookAt(XM);
}
var lobbyStage = {
  x: 0,
  z: 0,
  y: 0,
  yaw: 0,
  spin: 0,
  vel: 0
};
function TA() {
  let i = SPOT.hamdeok,
    e = null,
    t = 1e9;
  for (let a = -14; a <= 14; a++) for (let l = -4; l <= 14; l++) {
    let c = i.x + a * 2,
      h = i.z + l * 2,
      f = heightAt(c, h);
    if (f < 0.9 || f > 6) continue;
    let u = (m, g, y) => st.solids.every(v => Math.hypot(v.x - m, v.z - g) > y) && st.boxes.every(v => Math.hypot(v.x - m, v.z - g) > y + Math.max(v.hw, v.hd)) && _s.every(v => !v.ok || Math.hypot(v.x - m, v.z - g) > v.r + y);
    if (!u(c, h, 4) || !u(c, h + 4, 4) || world.trees.some(m => Math.hypot(m.x - c, m.z - h) < 4 || Math.hypot(m.x - c, m.z - h - 6) < 3)) continue;
    let d = 0;
    for (let m = 0; m < 8; m++) {
      let g = m / 8 * Math.PI * 2;
      d = Math.max(d, Math.abs(heightAt(c + Math.cos(g) * 3, h + Math.sin(g) * 3) - f));
    }
    for (let [m, g] of [[0, 3], [0, 6], [2, 6], [-2, 6]]) d = Math.max(d, Math.abs(heightAt(c + m, h + g) - f) * 0.7);
    let p = 99;
    for (let m = 2; m < 30; m += 2) if (heightAt(c, h - m) < 0) {
      p = m;
      break;
    }
    let x = d * 4 + p * 0.15 + (st.trees, 0);
    x < t && p < 30 && (t = x, e = {
      x: c,
      z: h,
      h: f
    });
  }
  e = e || {
    x: i.x,
    z: i.z + 8,
    h: heightAt(i.x, i.z + 8)
  }, Object.assign(lobbyStage, {
    x: e.x,
    z: e.z,
    y: e.h + 0.22
  });
  let n = new Group();
  n.position.set(e.x, e.h, e.z);
  let s = new Mesh(new CylGeo(1.05, 1.15, 0.22, 40), new StdMat({
    color: 2766164,
    roughness: 0.5,
    metalness: 0.2
  }));
  s.position.y = 0.11, n.add(s);
  let r = new Mesh(new on(1.08, 0.045, 10, 48), new StdMat({
    color: 16767083,
    emissive: new Color(0.6, 0.45, 0.1),
    metalness: 0.6,
    roughness: 0.3
  }));
  r.rotation.x = Math.PI / 2, r.position.y = 0.22, n.add(r);
  let o = new Mesh(new Ln(0.98, 40), new BasicMat({
    color: new Color(0.55, 0.62, 0.9)
  }));
  o.rotation.x = -Math.PI / 2, o.position.y = 0.225, n.add(o), scene.add(n), lobbyStage.stage = n;
  for (let a of animals.rides) if (a.kind !== "bike" && Math.hypot(a.x - e.x, a.z - e.z) < 30) for (let l = 0; l < 24; l++) {
    let c = l * 0.8,
      h = e.x + Math.cos(c) * (45 + l),
      f = e.z + Math.sin(c) * (45 + l);
    if (heightAt(h, f) > 1.5 && ti(h, f) > 2.5) {
      a.x = a.tx = h, a.z = a.tz = f, a.home = {
        x: h,
        z: f,
        r: 4
      };
      break;
    }
  }
}
function RA() {
  let i = innerWidth / innerHeight < 1.1,
    e = i ? 6.4 : 5.4;
  camera.position.set(lobbyStage.x + 0.3, lobbyStage.y + 1.25, lobbyStage.z + e);
  let t = 2 * e * Math.tan(mn.degToRad(camera.fov / 2)),
    n = t * camera.aspect;
  i ? camera.lookAt(lobbyStage.x + 0.3, lobbyStage.y + 0.9 - t * 0.27, lobbyStage.z) : camera.lookAt(lobbyStage.x + 0.3 + n * 0.22, lobbyStage.y + 0.9, lobbyStage.z);
}
function rebuildLobbyDoll() {
  lobbyDoll && (scene.remove(lobbyDoll.root), lobbyDoll.dispose()), lobbyStage.y || TA(), lobbyDoll = createDoll(myLook, "", "me"), lobbyDoll.tag.visible = false, scene.add(lobbyDoll.root), rf(lobbyDoll, bag.equip), brighten(lobbyDoll.root), lobbyDoll.root.position.set(lobbyStage.x, lobbyStage.y, lobbyStage.z), lobbyDoll.root.scale.setScalar(1), lobbyDoll.root.rotation.y = lobbyStage.spin;
}
{
  let i = $(".studio"),
    e = null;
  i.addEventListener("pointerdown", n => {
    e = {
      x: n.clientX
    }, lobbyStage.drag = true, i.setPointerCapture(n.pointerId), lobbyStage.vel = 0, $("#spinHint").style.opacity = 0;
  }), i.addEventListener("pointermove", n => {
    if (!e) return;
    let s = n.clientX - e.x;
    e.x = n.clientX, lobbyStage.spin += s * 0.012, lobbyStage.vel = s * 0.012 / 0.016;
  });
  let t = () => {
    e = null, lobbyStage.drag = false;
  };
  i.addEventListener("pointerup", t), i.addEventListener("pointercancel", t);
}
function Nx() {
  let i = (t, n, s, r) => {
      t.innerHTML = "", n.forEach(o => {
        let a = document.createElement("button");
        a.className = "sw" + (o === s ? " on" : ""), a.style.background = o, a.onclick = () => r(o), t.appendChild(a);
      });
    },
    e = t => n => {
      myLook[t] = n, store.set("look", myLook), rebuildLobbyDoll(), Nx(), tone(760, 0.05);
    };
  i($("#cSkin"), SKINS, myLook.skin, e("skin")), chipRow($("#cOutfit"), Na.map(t => [t, NM[t]]), myLook.outfit, e("outfit")), i($("#cColor"), ex, myLook.color, e("color")), chipRow($("#cHair"), wc.map(t => [t, Qg[t]]), myLook.hair, e("hair")), i($("#cHairColor"), ar, myLook.hairColor, e("hairColor"));
}
function lobbyStep(i) {
  document.querySelectorAll(".lstep").forEach(e => e.classList.toggle("show", +e.dataset.step === i)), document.querySelectorAll(".steps span").forEach(e => e.classList.toggle("on", +e.dataset.s === i)), $("#lobby").dataset.step = i;
}
$("#next1").onclick = () => {
  myName = niceName($("#name").value.trim() || zx), store.set("name", myName), lobbyStep(2), rebuildLobbyDoll();
};
$("#next2").onclick = () => lobbyStep(3);
$("#next3").onclick = () => {
  lobbyStep(4), $("#lobbyName").textContent = myName;
};
$("#rand").onclick = () => {
  Object.assign(myLook, dp(rand)), store.set("look", myLook), rebuildLobbyDoll(), Nx();
};
document.querySelectorAll(".steps span").forEach(i => i.onclick = () => {
  (+i.dataset.s <= +$("#lobby").dataset.step || myName) && (+i.dataset.s == 2 && rebuildLobbyDoll(), lobbyStep(+i.dataset.s));
});
$("#go").onclick = () => startGame();
async function startGame() {
  startAudio(), startMusic(), lobbyDoll && (scene.remove(lobbyDoll.root), lobbyDoll.dispose(), lobbyDoll = null), lobbyStage.stage && (scene.remove(lobbyStage.stage), lobbyStage.stage = null), myName = (myName || $("#name").value.trim() || zx).slice(0, 12);
  let i = -110 + (rand() - 0.5) * 3,
    e = AIRPORT.runwayZ + (rand() - 0.5) * 1.5;
  me = jM(myLook, myName, "me", i, e), me.yaw = Math.PI / 2, cam.yaw = -Math.PI / 2, me.doll.tag.visible = false, me.doll.root.visible = settings.view === "tp", $("#lobby").classList.add("gone"), $("#hud").classList.add("show"), started = true, stamps.includes("airport") || (stamps.push("airport"), store.set("stamps", stamps)), restoreWorld(), updateBook(), updatePoints(), applyCostume(), sys("✈️ 제주국제공항 활주로에 내렸어요! 비행기를 지나 터미널 앞 안내원 한라에게 가서 E를 눌러 보세요."), sys("👨‍🏫 공항 앞 길에 이주성 선생님이 걸어 다녀요. 국어·수학·사회·과학 문제를 내 줘요. 📚 공부(T)를 열면 혼자서도 공부하고 새 탈것도 얻을 수 있어요!"), !store.get("helpSeen", false) && !params.has("shot") && (modalOpen = true, $("#help").classList.add("show")), updateCount(), net.enter({
    n: myName,
    l: EA(myLook),
    a: {
      n: bag.equip.neck,
      b: bag.equip.balloon
    },
    p: [me.pos.x, me.pos.y, me.pos.z],
    y: me.yaw,
    s: 0,
    f: 0
  }).then(t => {
    t && sys(`🧳 ${t}번 방에 들어왔어요. 친구들과 같이 제주를 둘러봐요! (접속한 친구 모두가 같은 방이에요)`);
  });
}
var qM = new Nr(),
  cr = new Vec3(),
  AA = new Color(0.012, 0.03, 0.09),
  $M = false,
  lf = 0,
  elapsed = 0,
  fx = 0,
  dx = 0,
  mp = 0,
  px = 0,
  df = 0;
function frame() {
  qM.update();
  let i = Math.min(qM.getDelta(), 0.05);
  elapsed += i, skyU.uTime.value = elapsed;
  if (space.on) { spaceFrame(i), XR_ON || requestAnimationFrame(frame); return; }
  for (let s of people) if (s.kind === "bot" && !s.hidden) {
    if (XR_LITE && me) {
      let r = Math.hypot(s.pos.x - me.pos.x, s.pos.z - me.pos.z) > 60;
      if (s.doll.root.visible = !r, r) continue;
    }
    updateBot(s, i, elapsed);
  }
  animals.update(i, elapsed, me ? me.pos.x : 0, me ? me.pos.z : 0, XR_LITE ? 55 : 140), st.update(elapsed), camera.getWorldPosition(cr);
  let e = heightAt(cr.x, cr.z),
    t = started && !extras.room && cr.y > -60 && cr.y < 300 && e < -0.6 && cr.y < waveHeight(cr.x, cr.z, elapsed, -e) - 0.03;
  if (extras.update(i, elapsed, cr, started && me ? me.pos : null, t, !!me?.dive, XR_LITE ? 55 : 140, quiz.open), t !== $M && ($M = t, $("#uw").classList.toggle("on", t), t && tone(180, 0.25, "sine", 0.05)), XR_ON && renderer.xr.isPresenting && xrInput(i), started && me) {
    if (updateTransit(i), updateSocial(i), updateMe(i, elapsed), tA(i), iA(i), updateNpcs(i), updateRemotes(i), !window.__camOverride && !(XR_ON && renderer.xr.isPresenting) && (cine ? cineCam(i) : updateCamera(i)), updateLaunch(i), fx -= i, fx < 0 && (fx = 0.12, updateInteract(), checkPlaces()), extras.room ? $("#guide").classList.remove("show") : updateGuide(), updateMagnet(i), updateStudy(i), drawMinimap(i), net.send({
      p: [+me.pos.x.toFixed(2), +me.pos.y.toFixed(2), +me.pos.z.toFixed(2)],
      y: +me.yaw.toFixed(2),
      s: +me.speed.toFixed(1),
      f: flagBits(),
      k: riding ? RIDE_KINDS.indexOf(riding.kind || "horse") : -1,
      g: tripState(),
      i: cid,
      q: study.score
    }), net.flush(), Fa && settings.music) {
      let s = Math.max(0, 1 - Math.max(0, heightAt(me.pos.x, me.pos.z) - 1) / 12);
      Fa.gain.value = extras.room ? 0.012 : t ? 0.06 : 0.05 + 0.15 * s;
    }
    me.pos.y > 300 && !extras.room && leaveRoom(true);
  } else window.__camOverride || (lobbyStage.stage && (lobbyStage.stage.visible = $("#lobby").dataset.step === "2"), $("#lobby").dataset.step === "2" && lobbyDoll ? (RA(), lobbyStage.drag || (lobbyStage.vel = 0, lobbyStage.spin = Math.atan2(Math.sin(lobbyStage.spin), Math.cos(lobbyStage.spin)), lobbyStage.spin *= Math.pow(0.08, i)), lobbyDoll.root.rotation.y = lobbyStage.spin, lobbyDoll.root.position.set(lobbyStage.x, lobbyStage.y, lobbyStage.z), lobbyDoll.update(i, 0, false, false)) : bA(i));
  for (let s = floaters.length - 1; s >= 0; s--) {
    let r = floaters[s];
    r.t -= i, r.s.position.y += i * 0.8, r.s.material.opacity = Math.min(1, r.t), r.t <= 0 && (scene.remove(r.s), r.s.material.map.dispose(), floaters.splice(s, 1));
  }
  if (window.__camOverride) {
    let s = window.__camOverride;
    camera.position.set(...s.p), camera.lookAt(...s.t);
  }
  updateLabels();
  let n = started && me ? me.pos : camera.position;
  if (dx -= i, dx < 0 && (dx = 0.25, camera.getWorldPosition(af), veg.cull(af.x, af.z), st.cull?.(af.x, af.z, Q.drawFar || 1)), mp += i, px++, mp > 1.5 && !(XR_ON && renderer.xr.isPresenting)) {
    let s = px / mp;
    mp = 0, px = 0;
    let r = Math.min(devicePixelRatio || 1, Q.pr),
      o = df || r;
    s < 42 && o > 0.7 ? o = Math.max(0.7, o - 0.15) : s > 57 && o < r && (o = Math.min(r, o + 0.1)), o !== df && (df = o, renderer.setPixelRatio(o), renderer.setSize(innerWidth, innerHeight, false), post.setSize(innerWidth, innerHeight, o));
  }
  if (sky.update(camera, n, elapsed), ocean.update(camera, scene.fog), scene.fog.color.copy(skyU.uHorizon.value).multiplyScalar(0.95), t) {
    let s = Math.min(1, Math.max(0, -cr.y / 16));
    scene.fog.color.setRGB(0.1 - 0.08 * s, 0.52 - 0.32 * s, 0.62 - 0.26 * s), scene.fog.density = 0.05, lf += ((me?.cave ? 1 : 0) - lf) * Math.min(1, i * 2.5), lf > 0.01 && (scene.fog.color.lerp(AA, lf * 0.92), scene.fog.density = 0.05 + lf * 0.012);
  } else scene.fog.density = BASE_FOG;
  if (extras.room?.moon) scene.fog.color.setRGB(0.012, 0.014, 0.03), scene.fog.density = 5e-4;
  extras.sea.tint(scene.fog.color), XR_ON && renderer.xr.isPresenting ? (xrHud(i), renderer.render(scene, camera)) : post.render(i), XR_ON || requestAnimationFrame(frame);
}
(async () => {
  try {
    try {
      await Promise.race([Promise.all([document.fonts.load("40px Jua"), document.fonts.load('16px "Gowun Dodum"')]), new Promise(i => setTimeout(i, 2500))]);
    } catch {}
    await build(), spawnBots(), spawnNpcs(), makeLabels(), $("#name").value = myName || "", $("#name").placeholder = "이름을 적어 주세요", $("#nameHint").textContent = `그냥 넘기면 「${zx}」`, Nx(), drawSettings(), lobbyStep(1), $("#loading").classList.add("gone"), XR_ON ? (setupXR(), renderer.setAnimationLoop(frame)) : requestAnimationFrame(frame), net.init(), params.has("shot") && (myName = "나", startGame());
  } catch (i) {
    console.error(i.stack), $("#loadpct").textContent = "제주를 준비하지 못했어요: " + i.message;
  }
})();
window.__jeju = {
  THREE: THREE,
  scene: scene,
  camera: camera,
  renderer: renderer,
  people: people,
  npcs: npcs,
  remotes: remotes,
  settings: settings,
  SPOT: SPOT,
  get me() {
    return me;
  },
  get st() {
    return st;
  },
  get animals() {
    return animals;
  },
  get veg() {
    return veg;
  },
  get progress() {
    return progress;
  },
  shot(i, e) {
    window.__camOverride = {
      p: i,
      t: e
    };
  },
  free() {
    window.__camOverride = null;
  },
  look(i, e, t, n, s, r) {
    window.__camOverride = {
      p: [i, Math.max(heightAt(i, e), 0) + t, e],
      t: [n, Math.max(heightAt(n, s), 0) + r, s]
    };
  },
  heightAt: heightAt,
  setQuality(i) {
    settings.quality = i, applyQuality();
  },
  travel: i => travel(SPOT[i]),
  use: useNearest,
  openTalk: i => openTalk(npcs.find(e => e.spot.id === i)),
  openMap: openMap,
  openBook: openBook,
  mount: i => mount(typeof i == "string" ? animals.rides.find(e => e.kind === i) : animals.horses[i]),
  resorts: () => _s.map(i => [i.type, i.name, Math.round(i.x), Math.round(i.z), i.ok, +(i.yaw || 0).toFixed(2)]),
  npcAt: () => SPOTS.filter(i => i.npc).map(i => [i.id, Math.round(i.at.x), Math.round(i.at.z), +heightAt(i.at.x, i.at.z).toFixed(1)]),
  rides: () => animals.rides.map(i => [i.kind, Math.round(i.x), Math.round(i.z)]),
  fakeRemote(i) {
    syncRemotes(i);
  },
  get extras() {
    return extras;
  },
  groundAt: groundAt,
  bag: bag,
  quiz: quiz,
  summonRide: summonRide,
  tryChest: tryChest,
  talkGuard: talkGuard,
  caveProg: caveProg,
  freeSpot: freeSpot,
  giveSpecial: giveSpecial,
  cam: cam,
  openQuiz: openQuiz,
  answerQuiz: answerQuiz,
  nextQuiz: nextQuiz,
  dive: toggleDive,
  leave: () => leaveRoom(),
  openBag: openBag,
  tp(i, e, t) {
    me.pos.set(i, t ?? groundAt(i, e), e), me.vx = me.vz = me.vy = 0, camPos.set(0, 0, 0);
  },
  enter(i, e = 0) {
    let t = extras.doors.filter(n => n.room.id === i)[e];
    return t && enterRoom(t), t && [t.x, t.z, t.y];
  },
  give(i) {
    bag.abilities.includes(i) || bag.abilities.push(i), TOGGLES[i] && (bag.equip[i] = true);
  },
  glider() {
    bag.abilities.includes("glider") || bag.abilities.push("glider"), bag.equip.glider = true;
  },
  sitNear() {
    let i = null,
      e = 1e9;
    for (let t of st.seats) {
      let n = Math.hypot(t.x - me.pos.x, t.z - me.pos.z);
      n < e && (e = n, i = t);
    }
    return i && (me.pos.set(i.x, i.y, i.z), sitDown(i)), i && [i.x, i.y, i.z, i.lie];
  },
  key(i, e) {
    e ? (keys.add(i), i === "Space" && (jumpPress = true)) : keys.delete(i);
  },
  fillBag() {
    bag.items.push("tewak", "pig", "halla", "horse"), bag.abilities.push("flipper", "glider"), bag.neck.push("shell", "gyul"), bag.balloon.push("sun"), bag.equip.neck = "shell", bag.points = 245, openBag();
  },
  lineup(i, e) {
    let t = ["#2f6fb5", "#d94a3d", "#3d9b6e", "#f2a33a", "#8b6cc4", "#ef8fb0", "#58b8c9"],
      n = ["#231915", "#7a4a2a", "#e0be78", "#c43d5a", "#4a2d1d", "#6a7cc2", "#b07a45"];
    wc.forEach((s, r) => {
      let o = createDoll({
          skin: SKINS[r % 4],
          outfit: Na[r % Na.length],
          color: t[r % 7],
          hair: s,
          hairColor: n[r % 7]
        }, Qg[s].replace(/^\S+ /, ""), "me"),
        a = i + r % 7 * 1.1,
        l = e + Math.floor(r / 7) * 1.7;
      o.root.position.set(a, heightAt(a, l), l), scene.add(o.root), o.update(0.016, 0, false, false);
    });
  },
  sun: mc,
  xrDebug: XR_ON ? {
    get xr() {
      return xr;
    },
    frame: i => xrHud(i),
    input: i => xrInput(i),
    pads: i => {
      window.__fakePads = i;
    },
    menu: i => xrMenu(i),
    pick: i => {
      let e = xrPick(xr.ctrls[i]);
      return e && {
        bi: e.bi,
        dist: e.dist,
        panel: e.P === xr.menu ? "menu" : "win"
      };
    },
    camera: camera,
    THREE: THREE
  } : null
};
var xr = null,
  XR_W = 1024,
  XR_H = 720;
function rr(i, e, t, n, s, r) {
  i.beginPath(), i.moveTo(e + r, t), i.arcTo(e + n, t, e + n, t + s, r), i.arcTo(e + n, t + s, e, t + s, r), i.arcTo(e, t + s, e, t, r), i.arcTo(e, t, e + n, t, r), i.closePath();
}
function xrWrap(i, e, t, n, s, r, o = 5) {
  let a = "",
    l = 0;
  for (let c of [...e]) if (c === `
` || i.measureText(a + c).width > s) {
    if (i.fillText(a, t, n + l * r), l++, a = c === `
` ? "" : c, l >= o) return;
  } else a += c;
  a && i.fillText(a, t, n + l * r);
}
function xrPanel(i, e, t, n = {}) {
  let s = document.createElement("canvas");
  s.width = i, s.height = e;
  let r = new CanvasTex(s);
  r.colorSpace = SRGB, r.anisotropy = 4;
  let o = new Mesh(new Zt(t, t * e / i), new BasicMat({
    map: r,
    transparent: true,
    depthTest: !!n.depth,
    depthWrite: false,
    fog: false,
    side: Ct
  }));
  o.renderOrder = n.order || 999, o.frustumCulled = false;
  let a = {
    c: s,
    g: s.getContext("2d"),
    tex: r,
    m: o,
    w: i,
    h: e,
    buttons: [],
    hover: -1,
    key: ""
  };
  return o.userData.panel = a, a;
}
function xrButton(i, e, t, n, s, r, o, a = {}) {
  let l = i.g,
    c = i.buttons.length,
    h = i.hover === c;
  l.fillStyle = a.on ? "#2fbf71" : a.danger ? h ? "#ff8f7a" : "#e8806e" : h ? "#ffd86b" : a.dim ? "#2a3456" : "#3a4a7a", rr(l, e, t, n, s, Math.min(22, s / 3)), l.fill(), l.strokeStyle = h ? "#fff" : "#ffffff55", l.lineWidth = h ? 5 : 2, l.stroke(), l.fillStyle = h && !a.danger ? "#2a1d08" : "#fff", l.textAlign = "center", l.textBaseline = "middle", l.font = `${a.size || 34}px Jua, sans-serif`, l.fillText(r, e + n / 2, t + s / 2 + 2), l.textAlign = "left", l.textBaseline = "top", i.buttons.push({
    x: e,
    y: t,
    w: n,
    h: s,
    fn: o
  });
}
function xrBg(i, e) {
  let t = i.g;
  i.buttons = [], t.clearRect(0, 0, i.w, i.h), t.fillStyle = "rgba(14,20,38,0.93)", rr(t, 6, 6, i.w - 12, i.h - 12, 34), t.fill(), t.strokeStyle = "#d9b45a", t.lineWidth = 5, t.stroke(), t.textBaseline = "top", t.textAlign = "left", e && (t.fillStyle = "#ffd86b", t.font = "46px Jua, sans-serif", t.fillText(e, 40, 32));
}
function setupXR() {
  renderer.xr.enabled = true, renderer.xr.setReferenceSpaceType("local-floor"), renderer.xr.setFoveation?.(XR_LITE ? 0 : 1), XR_LITE && renderer.xr.setFramebufferScaleFactor?.(1);
  let i = new Group();
  i.name = "xrRig", scene.add(i);
  let e = xrPanel(1024, 300, 0.8);
  e.m.position.set(0, -0.32, -1.1);
  let t = xrPanel(512, 600, 0.17, {
      order: 1e3
    }),
    n = xrPanel(XR_W, XR_H, 1.25, {
      order: 1001
    });
  n.m.visible = false;
  let s = new _n({
      color: 16777215,
      transparent: true,
      opacity: 0.85,
      depthTest: false
    }),
    r = new BasicMat({
      color: 16777215,
      depthTest: false
    }),
    o = new _n({
      color: 8246268,
      transparent: true,
      opacity: 0.95,
      depthTest: false
    }),
    a = [0, 1].map(u => {
      let d = renderer.xr.getController(u),
        p = renderer.xr.getControllerGrip(u);
      i.add(d), i.add(p);
      let x = new Mesh(new CylGeo(0.018, 0.024, 0.11, 12), new StdMat({
        color: 14540253,
        roughness: 0.5
      }));
      x.rotation.x = Math.PI / 2 - 0.5, p.add(x);
      let m = new lt().setFromPoints([new Vec3(0, 0, 0), new Vec3(0, 0, -1)]),
        g = new oi(m, s);
      g.renderOrder = 1002, g.frustumCulled = false, d.add(g);
      let y = new Mesh(new SphereGeo(0.012, 10, 8), r);
      y.renderOrder = 1003, scene.add(y), y.visible = false;
      let v = new lt();
      v.setAttribute("position", new Gt(new Float32Array(192), 3));
      let E = new oi(v, o);
      E.frustumCulled = false, E.renderOrder = 1002, E.visible = false, scene.add(E);
      let _ = {
        i: u,
        ray: d,
        grip: p,
        body: x,
        laser: g,
        dot: y,
        arc: E,
        hand: "",
        gp: null,
        aiming: false,
        target: null,
        prev: {},
        hit: null
      };
      return d.addEventListener("connected", w => {
        _.hand = w.data.handedness, _.gp = w.data.gamepad || null, x.material = x.material.clone(), x.material.color.set(_.hand === "left" ? 15237230 : 3112897), _.hand === "left" && (p.add(t.m), t.m.position.set(0, 0.075, 0.03), t.m.rotation.set(-1, 0, 0));
      }), d.addEventListener("disconnected", () => {
        _.gp = null, _.dot.visible = false, _.arc.visible = false;
      }), _;
    }),
    l = new Mesh(new Lr(0.28, 0.4, 32), new BasicMat({
      color: 8246268,
      transparent: true,
      opacity: 0.9,
      depthTest: false,
      side: Ct
    }));
  l.rotation.x = -Math.PI / 2, l.renderOrder = 1002, l.visible = false, scene.add(l), xr = {
    rig: i,
    hud: e,
    menu: t,
    win: n,
    ctrls: a,
    ring: l,
    yaw: 0,
    turnLatch: false,
    mode: null,
    seatSet: null,
    menuT: 0,
    snap: Math.PI / 6,
    sessionOn: false
  };
  let c = document.createElement("button");
  c.className = "pill glass", c.id = "btnVR", c.textContent = "🥽 VR 모드로 하기", c.style.cssText = "background:linear-gradient(180deg,#7dd3fc,#2f7fc1);color:#fff;font-weight:700;border:2px solid #fff8;display:none;margin:4px 0 10px", $("#settings h3").after(c);
  let h = document.createElement("div");
  h.style.cssText = "margin-top:8px;font-size:14px;color:#9fe0ff", $("#lobbyNet")?.after(h);
  let f = "🥽 VR 모드는 퀘스트 같은 VR 기기의 브라우저에서 이 주소를 열면 할 수 있어요";
  navigator.xr ? navigator.xr.isSessionSupported("immersive-vr").then(u => {
    u && (c.style.display = "", $("#goVR").style.display = ""), h.textContent = u ? "🥽 VR 기기예요 · 캐릭터를 고르고 「🥽 VR 모드로 시작」을 누르면 바로 VR로 들어가요" : "🥽 VR 버전이에요 · 이 기기는 VR이 안 돼서 화면으로 놀 수 있어요";
  }).catch(() => {}) : h.textContent = "🥽 VR 버전이에요 · " + f.slice(3), $("#goVR").addEventListener("click", () => {
    let u = navigator.xr.requestSession("immersive-vr", {
      optionalFeatures: ["local-floor", "bounded-floor", "hand-tracking"]
    });
    $("#go").click(), u.then(async d => {
      await renderer.xr.setSession(d), XR_LITE && d.supportedFrameRates && d.updateTargetFrameRate && [...d.supportedFrameRates].includes(72) && d.updateTargetFrameRate(72).catch(() => {});
    }).catch(d => toast("🥽 VR을 시작하지 못했어요: " + (d.message || d) + " · 설정 창에서 다시 눌러 보세요"));
  }), c.addEventListener("click", async () => {
    if (closeModals(), !navigator.xr || !(await navigator.xr.isSessionSupported("immersive-vr").catch(() => false))) {
      toast(f);
      return;
    }
    if (renderer.xr.isPresenting) {
      renderer.xr.getSession()?.end();
      return;
    }
    try {
      let u = await navigator.xr.requestSession("immersive-vr", {
        optionalFeatures: ["local-floor", "bounded-floor", "hand-tracking"]
      });
      await renderer.xr.setSession(u), XR_LITE && u.supportedFrameRates && u.updateTargetFrameRate && [...u.supportedFrameRates].includes(72) && u.updateTargetFrameRate(72).catch(() => {});
    } catch (u) {
      toast("🥽 VR을 시작하지 못했어요: " + (u.message || u));
    }
  }), renderer.xr.addEventListener("sessionstart", () => {
    xr.sessionOn = true, c.textContent = "🥽 VR 나가기", closeModals(), $("#emotes").classList.remove("show"), xr.saved = {
      quality: settings.quality,
      shadows: settings.shadows
    }, settings.quality = XR_LITE ? "vr" : "low", settings.shadows = false, Q = QUALITY[settings.quality], renderer.shadowMap.enabled = false, sky.setShadow(Q.shadow, Q.range, false), groundU.uDetail.value = 0, xr.yaw = (me ? me.yaw : 0) + Math.PI, i.add(camera), camera.position.set(0, 0, 0), camera.rotation.set(0, 0, 0), camera.add(e.m), space.on && (e.m.visible = false, spaceFace(), setTimeout(() => xrOpen("space"), 300)), document.exitPointerLock?.(), xrSay("🥽 스틱을 앞으로 밀었다 놓으면 순간이동, 탈것을 타면 운전 · 왼손 메뉴는 오른손 레이저로 눌러요");
  }), renderer.xr.addEventListener("sessionend", () => {
    xr.sessionOn = false, c.textContent = "🥽 VR 모드로 하기", camera.remove(e.m), camera.remove(e.m), (space.on ? space.sc : scene).add(camera);
    for (let u of a) u.dot.visible = false, u.arc.visible = false;
    l.visible = false, me && (me.doll.root.visible = true), keys.clear(), stick.dx = stick.dy = 0, xr.saved && (settings.quality = xr.saved.quality, settings.shadows = xr.saved.shadows), applyQuality(), dispatchEvent(new Event("resize"));
  });
}
function xrSay(i) {
  lastSay = {
    text: i,
    t: performance.now()
  };
}
var cf = new Vec3(),
  gp = new Vec3();
function xrOpen(i) {
  if (!xr) return;
  xr.mode = i, xr.win.key = "", xr.win.hover = -1;
  let e = xr.win.m;
  camera.getWorldPosition(cf), camera.getWorldDirection(gp), gp.y = 0, gp.normalize(), scene.add(e), e.position.copy(cf).addScaledVector(gp, 1.3), e.position.y = cf.y - 0.12, e.lookAt(cf.x, e.position.y, cf.z), xr.rig.attach(e), e.visible = true, tone(760, 0.05);
}
function xrClose() {
  xr && (xr.mode = null, xr.win.m.visible = false);
}
function xrMenu(i) {
  if (xr.mode === i) {
    xrClose();
    return;
  }
  i === "map" && ME(), xrOpen(i);
}
function xrDrawWin() {
  let i = xr.win,
    e = i.g;
  if (talk.open && talk.npc && xr.mode !== "talk" && xrOpen("talk"), !talk.open && xr.mode === "talk") {
    xrClose();
    return;
  }
  if (quiz.open && xr.mode !== "quiz" && xrOpen("quiz"), !quiz.open && xr.mode === "quiz") {
    xrClose();
    return;
  }
  let t = xr.mode;
  if (!t) return;
  let n = [xr.mode, i.hover, $("#talkText").textContent, talk.i, stamps.length, bag.points, JSON.stringify(bag.equip), vol.music, vol.sfx, vol.mute, xr.snap, quiz.n, quiz.picked, xr.shopPage || 0, bag.abilities.length + bag.neck.length + bag.balloon.length + bag.rides.length, quiz.msg, riding ? riding.kind : "", xrExtraKey()].join("|") + (xr.mode === "map" ? Math.round(me.pos.x) + "," + Math.round(me.pos.z) : "");
  if (n === i.key) return;
  i.key = n;
  let s = () => xrButton(i, XR_W - 130, 26, 96, 70, "✕", () => {
    talk.open && closeTalk(), quiz.open && closeQuiz(), xrClose();
  }, {
    danger: true,
    size: 40
  });
  if (XR_EXTRA[t]) XR_EXTRA[t](i, e, s);else if (t === "talk") {
    let r = talk.npc,
      o = talk.lines || r.spot.talk || [];
    xrBg(i, `💬 ${r.spot.npc.name}`), e.fillStyle = "#9fe0ff", e.font = "30px Jua, sans-serif", e.fillText("📍 " + r.spot.name, 42, 96), e.fillStyle = "#fff", e.font = "40px Jua, sans-serif", xrWrap(e, $("#talkText").textContent, 42, 160, XR_W - 84, 58, 6), e.fillStyle = "#d9b45a", e.font = "28px Jua, sans-serif", e.fillText(o.map((a, l) => l === talk.i ? "●" : "○").join(" "), 42, XR_H - 120), xrButton(i, 40, XR_H - 84 - 20, 330, 84, "대화 종료하기", () => {
      closeTalk(), xrClose();
    }, {
      danger: true
    }), xrButton(i, XR_W - 380, XR_H - 84 - 20, 340, 84, talk.i >= o.length - 1 ? "고맙수다! 👋" : "다음 ▶", () => talkNext()), s();
  } else if (t === "map") {
    xrBg(i, `🗺 제주 지도 · 도장 ${stamps.length}/${SPOTS.length}`);
    let r = 40,
      o = 110,
      a = XR_W - 80,
      l = XR_H - 150,
      c = mapInfo.canvas,
      h = Math.min(a / c.width, l / c.height),
      f = c.width * h,
      u = c.height * h,
      d = r + (a - f) / 2,
      p = o + (l - u) / 2;
    e.drawImage(c, d, p, f, u);
    let x = $("#fogCanvas");
    x && e.drawImage(x, d, p, f, u);
    let m = (v, E) => {
      let [_, w] = mapXY(v, E);
      return [d + _ / 100 * f, p + w / 100 * u];
    };
    for (let v of SPOTS) {
      let [E, _] = m(v.at.x, v.at.z),
        w = stamps.includes(v.id),
        M = w || visited.includes(v.id);
      if (w ? xrButton(i, E - 24, _ - 24, 48, 48, "📍", () => {
        xrClose(), travel(v);
      }, {
        on: true,
        size: 26
      }) : (e.fillStyle = M ? "#e8806e" : "#8892a8", e.beginPath(), e.arc(E, _, 10, 0, 7), e.fill()), M) {
        e.font = "22px Jua, sans-serif";
        let S = e.measureText(v.name).width;
        e.fillStyle = "rgba(20,24,32,.78)", rr(e, E - S / 2 - 8, _ + 24, S + 16, 32, 14), e.fill(), e.fillStyle = "#fff", e.textAlign = "center", e.fillText(v.name, E, _ + 28), e.textAlign = "left";
      }
    }
    let [g, y] = m(me.pos.x, me.pos.z);
    e.fillStyle = "#ff3355", e.beginPath(), e.arc(g, y, 13, 0, 7), e.fill(), e.strokeStyle = "#fff", e.lineWidth = 4, e.stroke(), e.fillStyle = "#cfd8f5", e.font = "26px Jua, sans-serif", e.fillText("초록 📍(도장 받은 곳)을 가리키고 트리거를 누르면 바로 가요", 42, XR_H - 40), s();
  } else if (t === "book") xrBg(i, `📒 여행 수첩 · 미션 ${MISSIONS.filter(r => progress[r.id] >= r.goal).length}/${MISSIONS.length}`), MISSIONS.forEach((r, o) => {
    let a = progress[r.id] >= r.goal,
      l = 110 + o * 62;
    e.fillStyle = a ? "rgba(47,191,113,.35)" : "rgba(42,52,86,.8)", rr(e, 40, l, 520, 54, 14), e.fill(), e.fillStyle = a ? "#bff2cf" : "#fff", e.font = "30px Jua, sans-serif", e.fillText(`${r.icon} ${r.title}`, 56, l + 12), e.textAlign = "right", e.fillText(a ? "완료! ✔" : `${progress[r.id] || 0}/${r.goal}`, 546, l + 12), e.textAlign = "left";
  }), e.fillStyle = "#ffd86b", e.font = "30px Jua, sans-serif", e.fillText(`🗺 명소 도장 ${stamps.length}/${SPOTS.length}`, 600, 110), e.font = "24px Jua, sans-serif", SPOTS.forEach((r, o) => {
    let a = stamps.includes(r.id);
    e.fillStyle = a ? "#7ee2a0" : "#8892a8", e.fillText(`${a ? "✔" : "○"} ${r.name}`, 600 + o % 2 * 200, 156 + Math.floor(o / 2) * 50);
  }), s();else if (t === "bag") {
    xrBg(i, `🎒 가방 · 🪙 ${bag.points}`);
    let r = 120,
      o = (a, l, c) => {
        e.fillStyle = "#9fe0ff", e.font = "30px Jua, sans-serif", e.fillText(a, 42, r + 14);
        let h = 230;
        c.length || (e.fillStyle = "#8892a8", e.fillText("아직 없어요", h, r + 14));
        for (let f of c) {
          let u = COSTUMES[l][f],
            d = bag.equip[l] === f;
          if (xrButton(i, h, r, 140, 70, `${u.icon}`, () => {
            bag.equip[l] = d ? null : f, saveBag(), applyCostume(), tone(700, 0.08);
          }, {
            on: d,
            size: 40
          }), h += 156, h > XR_W - 160) break;
        }
        r += 100;
      };
    o("목걸이", "neck", bag.neck), o("풍선", "balloon", bag.balloon), e.fillStyle = "#9fe0ff", e.font = "30px Jua, sans-serif", e.fillText("능력", 42, r + 14);
    {
      let a = 230;
      for (let c of Object.keys(TOGGLES)) bag.abilities.includes(c) && (xrButton(i, a, r, 250, 70, `${ABILITIES[c].icon} ${c === "glider" ? "글라이더" : "물 위 걷기"}`, () => toggleAbility(c), {
        on: !!bag.equip[c],
        size: 30
      }), a += 266);
      let l = bag.abilities.filter(c => !TOGGLES[c]);
      e.fillStyle = l.length || a > 230 ? "#fff" : "#8892a8", e.font = "36px sans-serif", e.fillText(l.length ? l.map(c => ABILITIES[c].icon).join(" ") : a > 230 ? "" : "아직 없어요", a + 6, r + 12), e.font = "30px Jua, sans-serif";
    }
    if (r += 100, bag.rides.length) {
      e.fillStyle = "#ffe27a", e.fillText("탈것", 42, r + 14);
      let a = 230;
      for (let l of bag.rides) {
        let c = RIDE_INFO[l],
          h = !!(riding && riding.summoned && riding.kind === l);
        xrButton(i, a, r, 230, 70, `${c.icon} ${c.name}`, () => {
          summonRide(l), xrClose();
        }, {
          on: h,
          size: 28
        }), a += 244;
      }
      r += 100;
    }
    e.fillStyle = "#9fe0ff", e.fillText("기념품", 42, r + 14), e.fillStyle = "#fff", e.font = "40px sans-serif", e.fillText(bag.items.map(a => SOUVENIRS[a].icon).join(" ") || "", 230, r + 6), e.fillStyle = "#cfd8f5", e.font = "24px Jua, sans-serif", e.fillText("초록 버튼 = 착용 중", 42, XR_H - 46), xrButton(i, XR_W - 360, XR_H - 110, 320, 80, "🛍 상점 열기", () => {
      xr.shopPage = 0, xrOpen("shop");
    }, {
      size: 34
    }), s();
  } else if (t === "shop") {
    xrBg(i, `🛍 상점 · 🪙 ${bag.points}`);
    let r = 9,
      o = Math.ceil(SHOP.length / r),
      a = Math.min(xr.shopPage || 0, o - 1);
    SHOP.slice(a * r, a * r + r).forEach((l, c) => {
      let h = l.kind === "abilities" ? ABILITIES[l.id] : COSTUMES[l.kind][l.id],
        f = bag[l.kind].includes(l.id),
        u = 40 + c % 3 * 320,
        d = 110 + Math.floor(c / 3) * 150;
      xrButton(i, u, d, 304, 134, "", () => {
        f || buyItem(l);
      }, {
        on: f,
        dim: !f && bag.points < l.price
      }), e.textAlign = "center", e.fillStyle = i.hover === i.buttons.length - 1 && !f ? "#2a1d08" : "#fff", e.font = "44px sans-serif", e.fillText(h.icon, u + 152, d + 8), e.font = "26px Jua, sans-serif", e.fillText(h.name.length > 10 ? h.name.slice(0, 10) : h.name, u + 152, d + 62), e.font = "26px Jua, sans-serif", e.fillText(f ? "보유 ✔" : `🪙 ${l.price}`, u + 152, d + 96), e.textAlign = "left";
    }), xrButton(i, 40, XR_H - 100, 200, 74, "◀ 이전", () => {
      xr.shopPage = Math.max(0, a - 1);
    }, {
      dim: a === 0,
      size: 30
    }), e.fillStyle = "#cfd8f5", e.font = "28px Jua, sans-serif", e.fillText(`${a + 1} / ${o}`, 270, XR_H - 80), xrButton(i, 360, XR_H - 100, 200, 74, "다음 ▶", () => {
      xr.shopPage = Math.min(o - 1, a + 1);
    }, {
      dim: a >= o - 1,
      size: 30
    }), xrButton(i, XR_W - 300, XR_H - 100, 260, 74, "🎒 가방으로", () => xrOpen("bag"), {
      size: 30
    }), s();
  } else if (t === "quiz") {
    let r = quiz.q,
      o = !!quiz.ctx.single,
      a = r.s === "국어" ? "국어 높임말" : `${r.s} · ${r.t}`;
    if (xrBg(i, `${quiz.ctx.face} ${quiz.ctx.title}`), e.fillStyle = "#c9b6ff", e.font = "28px Jua, sans-serif", e.fillText(o ? `${a}   |   🪙 ${bag.points}` : `${quiz.n}번째 문제 · ${a}   |   맞힌 문제 ${quiz.right} · 연속 ${quiz.streak} · 🪙 ${bag.points}`, 42, 92), e.fillStyle = "#fff", e.font = "34px Jua, sans-serif", xrWrap(e, r.q, 42, 134, XR_W - 84, 44, 2), quiz.opts.forEach((l, c) => {
      let h = 232 + c * 66,
        f = quiz.picked >= 0;
      xrButton(i, 40, h, XR_W - 80, 58, `${"①②③④"[c]}  ${l.t}`, () => answerQuiz(c), {
        on: f && l.ok,
        danger: f && c === quiz.picked && !l.ok,
        dim: f && !l.ok && c !== quiz.picked,
        size: 30
      });
    }), quiz.picked >= 0) {
      let l = quizFeed().split(`
`);
      e.fillStyle = quiz.opts[quiz.picked].ok ? "#7ee2a0" : "#ffb0a0", e.font = "30px Jua, sans-serif", e.fillText(l[0], 42, 500), e.fillStyle = "#fff", e.font = "26px Jua, sans-serif", xrWrap(e, l[1] || "", 42, 542, XR_W - 84, 34, 2), o || xrButton(i, XR_W - 340, XR_H - 96, 300, 76, "다음 문제 ▶", () => {
        performance.now() >= quiz.lock && nextQuiz();
      }, {
        size: 32
      });
    }
    xrButton(i, 40, XR_H - 96, 240, 76, o ? "닫기" : "그만하기", () => {
      closeQuiz(), xrClose();
    }, {
      danger: true,
      size: 30
    }), s();
  } else if (t === "emote") xrBg(i, "😊 표정·인사"), [...document.querySelectorAll("[data-emote]")].forEach((o, a) => xrButton(i, 60 + a % 3 * 310, 140 + Math.floor(a / 3) * 140, 280, 110, o.textContent.trim(), () => {
    doEmote(o.dataset.emote), xrClose();
  }, {
    size: 38
  })), s();else if (t === "sound") {
    xrBg(i, "🔊 소리");
    let r = (o, a, l) => {
      e.fillStyle = "#fff", e.font = "36px Jua, sans-serif", e.fillText(o, 60, l + 20), xrButton(i, 300, l, 100, 84, "−", () => {
        vol[a] = Math.max(0, Math.round((vol[a] - 0.1) * 10) / 10), applyVol();
      }, {
        size: 52
      }), e.fillStyle = "#2a3456", rr(e, 420, l + 30, 300, 24, 12), e.fill(), e.fillStyle = "#ffd86b", rr(e, 420, l + 30, Math.max(24, 300 * vol[a]), 24, 12), e.fill(), xrButton(i, 740, l, 100, 84, "+", () => {
        vol[a] = Math.min(1, Math.round((vol[a] + 0.1) * 10) / 10), a === "music" && !settings.music && setMusic(true), applyVol();
      }, {
        size: 52
      }), e.fillStyle = "#fff", e.font = "32px Jua, sans-serif", e.fillText(Math.round(vol[a] * 100) + "", 866, l + 24);
    };
    r("🎵 배경음악", "music", 140), r("🔔 효과음", "sfx", 270), xrButton(i, 300, 430, 440, 100, vol.mute ? "🔊 소리 켜기" : "🔇 음소거", toggleMute, {
      danger: !vol.mute,
      on: vol.mute,
      size: 40
    }), e.fillStyle = "#cfd8f5", e.font = "26px Jua, sans-serif", e.fillText("효과음에는 파도·발소리·버튼 소리가 들어 있어요", 60, XR_H - 60), s();
  } else t === "settings" && (xrBg(i, "⚙️ 설정"), e.fillStyle = "#fff", e.font = "34px Jua, sans-serif", e.fillText("소리", 60, 160), xrButton(i, 360, 140, 420, 80, vol.mute ? "🔊 소리 켜기" : "🔇 음소거", toggleMute, {
    on: vol.mute
  }), e.fillStyle = "#fff", e.fillText("한 번에 돌기", 60, 280), xrButton(i, 360, 260, 200, 80, "30도", () => {
    xr.snap = Math.PI / 6;
  }, {
    on: Math.abs(xr.snap - Math.PI / 6) < 1e-3
  }), xrButton(i, 580, 260, 200, 80, "45도", () => {
    xr.snap = Math.PI / 4;
  }, {
    on: Math.abs(xr.snap - Math.PI / 4) < 1e-3
  }), xrButton(i, 360, 420, 420, 90, "🥽 VR 나가기", () => renderer.xr.getSession()?.end(), {
    danger: true
  }), s());
  i.tex.needsUpdate = true;
}
var XR_MENU = [["study", "📚", "공부"], ["map", "🗺", "지도"], ["book", "📒", "수첩"], ["bag", "🎒", "가방"], ["rank", "🏆", "순위"], ["emote", "😊", "소통"], ["sound", "🔊", "소리"], ["settings", "⚙️", "설정"]];
function xrDrawMenu() {
  let i = xr.menu,
    e = i.g,
    t = MISSIONS.filter(r => progress[r.id] >= r.goal).length,
    n = [i.hover, xr.mode, vol.mute, t, stamps.length].join("|");
  if (n === i.key) return;
  i.key = n, xrBg(i, ""), e.fillStyle = "#ffd86b", e.font = "34px Jua, sans-serif", e.fillText("메뉴", 30, 24), XR_MENU.forEach(([r, o, a], l) => {
    let c = 22 + l % 3 * 158,
      h = 72 + Math.floor(l / 3) * 118;
    xrButton(i, c, h, 146, 110, "", () => xrMenu(r), {
      on: xr.mode === r
    }), e.textAlign = "center", e.font = "46px sans-serif", e.fillText(o, c + 73, h + 10), e.font = "28px Jua, sans-serif", e.fillStyle = i.hover === l ? "#2a1d08" : "#fff", e.fillText(r === "sound" ? vol.mute ? "음소거" : "소리" : a, c + 73, h + 70), e.textAlign = "left";
  }), e.fillStyle = "#cfd8f5", e.font = "28px Jua, sans-serif", e.fillText(`📒 미션 ${t}/${MISSIONS.length}  ·  🗺 도장 ${stamps.length}/${SPOTS.length}`, 30, 430);
  let s = typeof nextGoal == "function" ? nextGoal() : null;
  s && (e.fillStyle = "#ffd86b", e.fillText("🧭 다음: " + s.name, 30, 480)), e.fillStyle = "#8892a8", e.font = "24px Jua, sans-serif", e.fillText("오른손 레이저로 가리키고 트리거", 30, 540), i.tex.needsUpdate = true;
}
var _ro = new Vec3(),
  _rd = new Vec3(),
  Rp = new Tn(),
  xx = new fo();
function zA(i) {
  if (window.__fakePads) return window.__fakePads[i.hand || (i.i ? "right" : "left")] || null;
  if (i.gp) return i.gp;
  let e = renderer.xr.getSession();
  if (!e) return null;
  for (let t of e.inputSources) if (t.handedness === i.hand && t.gamepad) return i.gp = t.gamepad;
  return null;
}
function RE(i) {
  return i.hand || (window.__fakePads ? i.i ? "right" : "left" : "");
}
function xrPick(i) {
  i.ray.updateMatrixWorld(), i.ray.getWorldPosition(_ro), i.ray.getWorldQuaternion(Rp), _rd.set(0, 0, -1).applyQuaternion(Rp), xx.set(_ro, _rd), xx.far = 8;
  let e = [xr.win.m, xr.menu.m].filter(a => a.visible && a.parent && !(a === xr.menu.m && RE(i) === "left")),
    t = xx.intersectObjects(e, false)[0];
  if (!t) return null;
  let n = t.object.userData.panel,
    s = t.uv.x * n.w,
    r = (1 - t.uv.y) * n.h,
    o = n.buttons.findIndex(a => s >= a.x && s <= a.x + a.w && r >= a.y && r <= a.y + a.h);
  return {
    P: n,
    bi: o,
    point: t.point,
    dist: t.distance
  };
}
function NA() {
  for (let i = 0.5; i < 40; i += 0.5) {
    let e = _ro.x + _rd.x * i,
      t = _ro.y + _rd.y * i,
      n = _ro.z + _rd.z * i;
    if (t < Math.max(heightAt(e, n), 0)) return i;
  }
  return 0;
}
var Wt = new Vec3();
function xrArc(i) {
  i.ray.getWorldPosition(_ro), i.ray.getWorldQuaternion(Rp), _rd.set(0, 0, -1).applyQuaternion(Rp);
  let e = i.arc.geometry.attributes.position,
    t = 9,
    n = 9.8,
    s = 0,
    r = null;
  if (me.dive) {
    for (let u = 0; u < 64; u++) {
      let d = u / 63 * 8;
      Wt.set(_ro.x + _rd.x * d, _ro.y + _rd.y * d, _ro.z + _rd.z * d), e.setXYZ(u, Wt.x, Wt.y, Wt.z);
    }
    e.needsUpdate = true, i.arc.geometry.setDrawRange(0, 64);
    let l = groundAt(Wt.x, Wt.z, Wt.y),
      c = waveHeight(Wt.x, Wt.z, elapsed, -l) - 1,
      h = l < -1.6;
    if (i.arc.material.color.set(h ? 8246268 : 16739179), !h) return null;
    let f = {
      x: Wt.x,
      y: Math.min(c, Math.max(l + 0.3, Wt.y - 1.4)),
      z: Wt.z,
      water: true,
      dive: true
    };
    if (me.cave) {
      let u = me.cave.near(f.x, f.z);
      me.cave.clamp(f, u, 0.5);
    }
    return f;
  }
  if (riding && RIDE_INFO[riding.kind || "horse"].fly) {
    for (let c = 0; c < 64; c++) {
      let h = c / 63 * 14;
      Wt.set(_ro.x + _rd.x * h, _ro.y + _rd.y * h, _ro.z + _rd.z * h), e.setXYZ(c, Wt.x, Wt.y, Wt.z);
    }
    e.needsUpdate = true, i.arc.geometry.setDrawRange(0, 64), i.arc.material.color.set(8246268);
    let l = Math.max(groundAt(Wt.x, Wt.z, Wt.y), 0);
    return {
      x: Wt.x,
      y: Math.min(me.pos.y > 300 ? ROOM_Y + 45 : 150, Math.max(l + 0.1, Wt.y - 1.6)),
      z: Wt.z,
      fly: true
    };
  }
  let o = riding ? !!RIDE_INFO[riding.kind || "horse"].water : false;
  for (let l = 0; l < 64; l++) {
    let c = l * 0.045;
    Wt.set(_ro.x + _rd.x * t * c, _ro.y + _rd.y * t * c - 0.5 * n * c * c, _ro.z + _rd.z * t * c), e.setXYZ(l, Wt.x, Wt.y, Wt.z), s = l + 1;
    let h = groundAt(Wt.x, Wt.z, Wt.y + 0.3);
    if (h < -1.15 && Wt.y <= 0.05 && Wt.y < 300) {
      r = {
        x: Wt.x,
        y: o ? RIDE_INFO[riding.kind].float : bag.equip.waterwalk && bag.abilities.includes("waterwalk") ? 0.05 : -1,
        z: Wt.z,
        water: true
      };
      break;
    }
    if (Wt.y <= h) {
      r = {
        x: Wt.x,
        y: h,
        z: Wt.z
      };
      break;
    }
  }
  for (let l = s; l < 64; l++) e.setXYZ(l, Wt.x, Wt.y, Wt.z);
  e.needsUpdate = true, i.arc.geometry.setDrawRange(0, s);
  let a = r && Math.hypot(r.x - me.pos.x, r.z - me.pos.z) < 30;
  return i.arc.material.color.set(a ? 8246268 : 16739179), a ? r : null;
}
function xrTeleport(i) {
  if (me.trip) return;
  me.seat && standUp();
  {
    let e = riding ? RIDE_INFO[riding.kind || "horse"] : null;
    e && !e.fly && !e.hover && !!e.water != !!i.water && dismount();
  }
  me.pos.set(i.x, i.y + (i.water ? 0 : 0.05), i.z), me.vx = me.vz = me.vy = 0, camPos.set(0, 0, 0), tone(880, 0.05, "sine", 0.05);
}
function xrInput(i) {
  if (!started || !me || !xr) return;
  stick.dx = stick.dy = 0, keys.delete("ShiftLeft"), keys.delete("KeyX"), me.tripDown = false;
  // 탈것을 타면 스틱은 순간이동이 아니라 운전: 밀면 보는 쪽으로, 끝까지 밀면 빠르게
  let drive = !!riding && !me.trip && !me.seat;
  for (let t of xr.ctrls) {
    let n = zA(t);
    if (!n) {
      t.dot.visible = false, t.arc.visible = false;
      continue;
    }
    let s = RE(t),
      r = f => !!(n.buttons[f] && n.buttons[f].pressed),
      o = (f, u) => {
        let d = t.prev[f];
        return t.prev[f] = u, u && !d;
      },
      a = n.axes[2] ?? n.axes[0] ?? 0,
      l = n.axes[3] ?? n.axes[1] ?? 0;
    me.trip && r(1) && (me.tripDown = true);
    drive && (Math.abs(l) > 0.2 && Math.abs(l) > Math.abs(stick.dy) && (stick.dy = l), s === "left" && Math.abs(a) > 0.25 && (stick.dx = a), Math.hypot(stick.dx, stick.dy) > 0.85 && keys.add("ShiftLeft"), r(1) && RIDE_INFO[riding.kind || "horse"].fly && keys.add("KeyX"), t.aiming = false, t.target = null, t.arc.visible = false);
    drive ? 0 : me.trip ? (t.aiming = false, t.arc.visible = false, Math.abs(l) > 0.25 && (stick.dy = l), s === "right" && (Math.abs(a) > 0.7 ? xr.turnLatch || (xr.turnLatch = true, xr.yaw -= Math.sign(a) * xr.snap) : Math.abs(a) < 0.3 && (xr.turnLatch = false))) : l < -0.6 ? (t.aiming = true, t.target = xrArc(t), t.arc.visible = true) : t.aiming && l > -0.3 && (t.aiming = false, t.arc.visible = false, t.target && xrTeleport(t.target), t.target = null), s === "right" && (Math.abs(a) > 0.7 && !t.aiming ? xr.turnLatch || (xr.turnLatch = true, xr.yaw -= Math.sign(a) * xr.snap) : Math.abs(a) < 0.3 && (xr.turnLatch = false));
    let c = t.aiming ? null : xrPick(t);
    for (let f of [xr.win, xr.menu]) f._by === t.i && (f.hover = -1, f._by = -1);
    if (c && c.bi >= 0 && (c.P.hover = c.bi, c.P._by = t.i), o("trig", r(0)) && (c && c.bi >= 0 ? (tone(900, 0.04), c.P.buttons[c.bi].fn(), c.P.key = "", xr.menu.key = "") : !c && s === "right" && !(drive && inter.cur?.use === dismount) && (talk.open ? talkNext() : me.seat && !inter.cur ? standUp() : useNearest())), t.aiming) t.laser.visible = false, t.dot.visible = false;else {
      let f = c ? c.dist : NA();
      t.laser.scale.z = f || 5, t.laser.visible = true, f ? (t.dot.visible = true, t.dot.position.copy(_ro).addScaledVector(_rd, f - 0.01), t.dot.scale.setScalar(c ? 1 : Math.min(4, 1 + f * 0.25))) : t.dot.visible = false;
    }
    if (s === "right") {
      let f = r(4);
      o("a", f) && (me.seat ? standUp() : jumpPress = true), f ? keys.add("Space") : keys.delete("Space"), o("b", r(5)) && (talk.open ? talkNext() : me.seat && !inter.cur ? standUp() : useNearest());
    } else s === "left" && (o("y", r(5)) || o("x", r(4))) && (talk.open && closeTalk(), quiz.open && closeQuiz(), xr.mode ? xrClose() : me.seat && standUp());
    o("grip", r(1)) && (me.dive || canDive()) && toggleDive();
  }
  let e = xr.ctrls.find(t => t.aiming && t.target);
  xr.ring.visible = !!e, e && xr.ring.position.set(e.target.x, e.target.y + 0.05, e.target.z), camera.getWorldDirection(hf), cam.yaw = Math.atan2(hf.x, hf.z) - Math.PI, drive ? cam.pitch = me.dive ? Math.asin(mn.clamp(hf.y, -1, 1)) : 0 : me.yaw = Math.atan2(hf.x, hf.z);
}
var hf = new Vec3();
function xrHud(i) {
  if (!xr || !me) return;
  let e = xr.rig;
  me.seat ? (xr.seatSet !== me.seat && (xr.seatSet = me.seat, xr.yaw = me.seat.yaw + Math.PI), e.position.set(me.seat.x, me.seat.y - (me.seat.lie ? 0.55 : 0.25), me.seat.z)) : (xr.seatSet = null, e.position.set(me.pos.x, me.pos.y, me.pos.z)), e.rotation.set(0, xr.yaw, 0), me.doll.root.visible = false, xrDrawWin(), xrDrawMenu();
  let t = xr.hud,
    n = t.g,
    s = performance.now(),
    r = [];
  if (!xr.mode) {
    let a = $("#guideText")?.textContent;
    a && r.push("🧭 " + a), inter.cur && r.push("👉 B·트리거: " + inter.cur.label), me.seat && r.push("🪑 둘러보며 쉬어요 · A·Y: 일어나기"), riding && r.push(RIDE_INFO[riding.kind || "horse"].fly ? "🕹 스틱: 보는 쪽으로 · A: 위로 · 그립: 아래로" : me.dive ? "🕹 스틱: 보는 쪽으로 헤엄 · A: 위로 · 그립: 물 위로" : "🕹 스틱을 밀면 달려요 · 끝까지 밀면 빠르게"), magnetTarget && bag.abilities.includes("magnet") && r.push(`🧲 ${magnetTarget.label} ${Math.round(Math.hypot(magnetTarget.x - me.pos.x, magnetTarget.z - me.pos.z))}m`), me.dive && !riding ? r.push(me.cave ? `🕳 ${me.cave.name} · 가리키고 스틱: 헤엄` : "🤿 잠수 중 · 가리키고 스틱: 헤엄 · A: 위로 · 그립: 물 위로" + (airCap() === 1 / 0 ? "" : ` · 🫧 ${Math.ceil(me.air)}초`)) : canDive() && r.push("🤿 그립(옆 버튼): 잠수하기"), s - lastSay.t < 4500 && lastSay.text && r.push("✨ " + lastSay.text);
  }
  XR_LITE && (xr.fps = (xr.fps || 72) * 0.95 + 1 / Math.max(i, 1e-3) * 0.05, r.push(`⏱ ${Math.round(xr.fps)} fps`));
  let o = r.join("|");
  if (o !== t.key) {
    if (t.key = o, n.clearRect(0, 0, 1024, 300), r.length) {
      let a = 24 + r.length * 62;
      n.fillStyle = "rgba(14,20,38,0.8)", rr(n, 8, 300 - a - 8, 1008, a, 26), n.fill(), n.strokeStyle = "#d9b45a", n.lineWidth = 4, n.stroke(), n.textBaseline = "top", n.font = "36px Jua, sans-serif", r.forEach((l, c) => {
        n.fillStyle = l.startsWith("👉") ? "#ffd86b" : "#fff", n.fillText(l.length > 36 ? l.slice(0, 35) + "…" : l, 34, 300 - a + 10 + c * 62);
      });
    }
    t.tex.needsUpdate = true;
  }
}