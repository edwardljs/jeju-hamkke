// 제주도 함께가기 묶기: src/ 의 조각들을 한 함수 안에 이어 붙여 HTML 한 장으로
import fs from 'fs'; import { transformSync } from 'esbuild';
const R = (f) => fs.readFileSync(new URL('./src/' + f, import.meta.url), 'utf8');
const parts = ['engine.js', 'world.js', 'quizbank.js', 'main.js', 'mathgen.js', 'quizmore.js', 'study.js', 'rides2.js', 'solar.js', 'moon.js', 'launch.js', 'transit.js', 'social.js'].filter(f => fs.existsSync(new URL('./src/' + f, import.meta.url)));
fs.mkdirSync('dist', { recursive: true });
for (const [out, title, lite] of [['index.html', '제주도 함께가기', null], ['vr.html', '제주도 함께가기 VR', null], ['vr2.html', '제주도 함께가기 VR 시험판', true]]) {
  let js = '(()=>{' + parts.map(R).join('\n') + (process.argv.includes('--dev') ? '\nwindow.__ev = (c) => eval(c);' : '') + '\n})();';
  if (lite) { if (!js.includes('XR_LITE = IS_HEADSET')) throw new Error('lite'); js = js.replace('XR_LITE = IS_HEADSET', 'XR_LITE = true'); }
  const code = transformSync(js, { minify: !process.argv.includes('--dev'), target: 'es2020' }).code;
  fs.writeFileSync('dist/' + out, R('head.html').replace(/<title>.*?<\/title>/, `<title>${title}</title>`) + code.replace(/<\/script/g, '<\\/script') + R('tail.html'));
}
console.log('ok', fs.statSync('dist/index.html').size);
