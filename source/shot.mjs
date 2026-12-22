// 사용: node shot.mjs <파일> <화질> '<json views>'  (views: name, js, wait)
import puppeteer from 'puppeteer-core'; import fs from 'fs';
const [,, file='index.html', q='low', views='[]', W='1280', H='800'] = process.argv; fs.mkdirSync('shots',{recursive:true});
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'], protocolTimeout: 600000 });
const p = await b.newPage(); await p.setViewport({ width:+W, height:+H });
let pe=0; p.on('pageerror', e => ++pe<4 && console.log('PAGEERR', e.message, (e.stack||'').split('\n').slice(1,4).join(' ')));
p.on('console', m => { if (m.type()==='error' && !/ERR_|Failed to load|WebSocket/.test(m.text())) console.log('CONSOLE', m.text().slice(0,900)); });
await p.goto(`file:///home/claude/jeju/dist/${file}?shot&q=${q}`, { waitUntil:'load' });
await p.waitForFunction(() => window.__jeju && window.__jeju.me, { timeout: 240000 }); console.log('ready');
for (const v of JSON.parse(fs.existsSync(views)?fs.readFileSync(views,'utf8'):views)) { if (v.js) { const r = await p.evaluate(v.js); if (r !== undefined) console.log(v.name, JSON.stringify(r)); } await new Promise(r=>setTimeout(r, v.wait ?? 1500)); if (v.name && !v.noshot) await p.screenshot({ path:`shots/${v.name}.jpg`, type:'jpeg', quality:82 }); }
await b.close();
