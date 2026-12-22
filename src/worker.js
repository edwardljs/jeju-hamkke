// 제주도 함께가기 — 실시간 중계 서버 (Cloudflare Worker + Durable Object)
// 게임 화면(index.html)은 public 폴더에서 그대로 보내 주고, /ws 로 들어온 웹소켓은 Hub 하나가 받아서
// 접속한 모두를 같은 방(1번)에 넣고, 같은 방 사람들의 상태(위치·모습·말풍선)를 서로에게 전해 준다. 
// 저장하는 것은 리더보드(별명·점수·기기마다 만든 임의 번호)뿐이다. LB_SEASON 을 바꾸면 순위가 처음부터 다시 시작된다.
import { DurableObject } from 'cloudflare:workers';

const ROOM = 1;          // 방을 나누지 않는다
const IDLE_MS = 45000;   // 45초 동안 소식이 없으면(창을 닫았는데 연결만 남은 경우) 정리
const MAX_STATE = 4096;
const LB_SEASON = 's1';
const LB_KEEP = 300;        // 이만큼만 기억한다
const LB_DAYS = 90;         // 90일 동안 오지 않으면 지운다
const BAD = /씨발|시발|씨팔|ㅅㅂ|병신|ㅂㅅ|개새|새끼|ㅅㄲ|지랄|ㅈㄹ|좆|존나|졸라|닥쳐|꺼져|죽어|미친|변태|섹스|자지|보지|fuck|shit|sex/i;
const niceName = (n) => { n = String(n || '').trim().slice(0, 12); return !n || BAD.test(n.replace(/[\s.\-_*~!0-9]/g, '')) ? '여행자' : n; };

export class Hub extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.n = 0; this.lb = new Map(); this.sent = ''; this.sentAt = 0;
    ctx.blockConcurrencyWhile(async () => { this.lb = new Map(Object.entries((await ctx.storage.get('lb:' + LB_SEASON)) || {})); });
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  async fetch(req) {
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('websocket only', { status: 426 });
    const [client, server] = Object.values(new WebSocketPair());
    const peer = crypto.randomUUID().replace(/-/g, '').slice(0, 16);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ peer, room: 0, s: {} });
    return new Response(null, { status: 101, webSocket: client });
  }
  all() { return this.ctx.getWebSockets().map(ws => ({ ws, a: ws.deserializeAttachment() || {} })); }
  inRoom(room) { return this.all().filter(x => x.a.room === room); }
  send(ws, obj) { try { ws.send(JSON.stringify(obj)); } catch {} }
  async webSocketMessage(ws, msg) {
    if (typeof msg !== 'string' || msg.length > MAX_STATE + 200) return;
    let m; try { m = JSON.parse(msg); } catch { return; }
    const a = ws.deserializeAttachment() || {};
    if (m.t === 'join' && !a.room) {
      this.prune();
      const k = ROOM;
      a.room = k; a.s = clean(m.s); a.seen = Date.now(); ws.serializeAttachment(a);
      const others = this.inRoom(k).filter(x => x.ws !== ws);
      this.send(ws, { t: 'room', room: k, peers: others.map(x => ({ peer: x.a.peer, s: x.a.s })) });
      for (const x of others) this.send(x.ws, { t: 'up', peer: a.peer, s: a.s });
      this.score(a.s); this.send(ws, { t: 'lb', list: this.top() }); this.tellBoard();
    } else if (m.t === 'p' && a.room) {
      a.s = clean(m.s); a.seen = Date.now(); ws.serializeAttachment(a);
      if (this.score(a.s) || this.dirty) this.tellBoard();
      if (++this.n % 200 === 0) this.prune();
      const out = JSON.stringify({ t: 'up', peer: a.peer, s: a.s });
      for (const x of this.inRoom(a.room)) if (x.ws !== ws) { try { x.ws.send(out); } catch {} }
    }
  }
  // 리더보드: 문제를 맞혀 모은 점수. 점수는 올라가기만 한다
  score(s) {
    const i = s.i, q = Math.floor(+s.q); if (typeof i !== 'string' || !/^[a-z0-9]{12}$/.test(i) || !(q > 0) || q > 1e6) return false;
    const n = niceName(s.n), o = this.lb.get(i); if (o && o.s >= q && o.n === n) return false;
    this.lb.set(i, { n, s: Math.max(q, o?.s || 0), t: Date.now() });
    if (this.lb.size > LB_KEEP) { const old = Date.now() - LB_DAYS * 864e5; const L = [...this.lb].filter(e => e[1].t > old).sort((a, b) => b[1].s - a[1].s).slice(0, LB_KEEP); this.lb = new Map(L); }
    this.ctx.storage.put('lb:' + LB_SEASON, Object.fromEntries(this.lb)); return true;
  }
  top() { return [...this.lb].sort((a, b) => b[1].s - a[1].s || a[1].t - b[1].t).slice(0, 10).map(([i, e]) => ({ i, n: e.n, s: e.s })); }
  tellBoard() {
    const now = Date.now(); if (now - this.sentAt < 1000) { this.dirty = true; return; }
    this.dirty = false; const list = this.top(), k = JSON.stringify(list); if (k === this.sent) return; this.sent = k; this.sentAt = now;
    for (const x of this.inRoom(ROOM)) this.send(x.ws, { t: 'lb', list });
  }
  prune() {
    const now = Date.now();
    for (const x of this.all()) if (x.a.room && now - (x.a.seen || now) > IDLE_MS) this.leave(x.ws);
  }
  async webSocketClose(ws) { this.leave(ws); }
  async webSocketError(ws) { this.leave(ws); }
  leave(ws) {
    const a = ws.deserializeAttachment() || {};
    if (!a.room) return;
    for (const x of this.inRoom(a.room)) if (x.ws !== ws) this.send(x.ws, { t: 'left', peer: a.peer });
    a.room = 0; ws.serializeAttachment(a);
    try { ws.close(); } catch {}
  }
}
function clean(s) {
  if (!s || typeof s !== 'object') return {};
  delete s.c; // 채팅은 주고받지 않는다
  const txt = JSON.stringify(s);
  return txt.length > MAX_STATE ? {} : s;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/ws') return env.HUB.get(env.HUB.idFromName('jeju')).fetch(req);
    return env.ASSETS.fetch(req);
  },
};
