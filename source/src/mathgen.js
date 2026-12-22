// ================================================================== 3학년 수학 문제 만들기
// 부를 때마다 숫자와 이야기가 달라지는 문제. lv 1 기초 셈 · 2 생활 문장제 · 3 어려운 응용 · 4 아주아주 어려운 문제
const MNAMES = ['민지', '서준', '하율', '도윤', '지우', '예린', '준호', '수아', '은우', '다온'];
const mInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const mPick = (a) => a[Math.floor(Math.random() * a.length)];
// 받침에 따라 조사 고르기
function mg_jo(w, a, b) { const c = w.charCodeAt(w.length - 1); if (c < 0xac00 || c > 0xd7a3) return w + b; return w + ((c - 0xac00) % 28 ? a : b); }
const mg_jg = (w) => mg_jo(w, '이가', '가'), mg_jn = (w) => mg_jo(w, '이는', '는');   // 민준이가 / 민지가
// 숫자 뒤 조사: 41이 / 42가, 7로 / 6으로
const mg_nb = (n) => '013678'.includes(String(n).slice(-1));
const nj = (n, a, b) => `${n}${mg_nb(n) ? a : b}`, nro = (n) => `${n}${'036'.includes(String(n).slice(-1)) ? '으로' : '로'}`;
function two() { const a = mPick(MNAMES); let b = mPick(MNAMES); while (b === a) b = mPick(MNAMES); return [a, b]; }
// 정답 하나 + 그럴듯한 오답 셋 (겹치지 않게)
function mOpts(ans, wrong, f = (n) => `${n}`) {
  const out = [ans], add = (n) => { if (Number.isFinite(n) && n > 0 && n === Math.floor(n) && !out.includes(n) && out.length < 4) out.push(n); };
  wrong.forEach(add);
  for (const d of [1, -1, 10, -10, 2, -2, 5, 3, 4, 6, 7]) add(ans + d);
  return out.map(f);
}
const U = (u) => (n) => `${n}${u}`;
const mm2 = (n) => (n % 10 ? `${Math.floor(n / 10)} cm ${n % 10} mm` : `${n / 10} cm`);
const lml = (n) => (n >= 1000 ? `${Math.floor(n / 1000)} L` + (n % 1000 ? ` ${n % 1000} mL` : '') : `${n} mL`);
const kgg = (n) => (n >= 1000 ? `${Math.floor(n / 1000)} kg` + (n % 1000 ? ` ${n % 1000} g` : '') : `${n} g`);
const msec = (n) => (n >= 60 ? `${Math.floor(n / 60)}분` + (n % 60 ? ` ${n % 60}초` : '') : `${n}초`);
const mg_hm = (n) => `${Math.floor(n / 60)}시간` + (n % 60 ? ` ${n % 60}분` : '');
const clock = (n) => { n = ((n % 1440) + 1440) % 1440; const h = Math.floor(n / 60); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시` + (n % 60 ? ` ${n % 60}분` : ''); };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

const MATH1 = [
  () => { const a = mInt(125, 789), b = mInt(118, 689), s = a + b; return { t: '덧셈', q: `${a} + ${b} = ?`, a: mOpts(s, [s - 10, s + 100, s - 100]), why: `일의 자리부터 더하고, 10이 넘으면 윗자리로 받아올림해요. ${a} + ${b} = ${s}` }; },
  () => { const b = mInt(118, 489), s = mInt(105, 489), a = b + s; return { t: '뺄셈', q: `${a} − ${b} = ?`, a: mOpts(s, [s + 10, s - 10, s + 100]), why: `뺄 수 없으면 윗자리에서 10을 받아내림해요. ${a} − ${b} = ${s}` }; },
  () => { const b = mInt(3, 9), c = mInt(3, 9); return { t: '나눗셈', q: `${b * c} ÷ ${b} = ?`, a: mOpts(c, [c + 1, c - 1, b]), why: `${b} × ${c} = ${b * c} 이니까 ${b * c} ÷ ${b} = ${c}` }; },
  () => { const a = mInt(13, 89), b = mInt(3, 9), s = a * b; return { t: '곱셈', q: `${a} × ${b} = ?`, a: mOpts(s, [s - 10, s + 10, s + b]), why: `${Math.floor(a / 10) * 10} × ${b} = ${Math.floor(a / 10) * 10 * b}, ${a % 10} × ${b} = ${(a % 10) * b}, 더하면 ${s}` }; },
  () => { const a = mInt(112, 489), b = mInt(3, 8), s = a * b; return { t: '곱셈', q: `${a} × ${b} = ?`, a: mOpts(s, [s - 100, s - 10, s + b]), why: `백의 자리, 십의 자리, 일의 자리를 따로 곱해 더해요. ${a} × ${b} = ${s}` }; },
  () => { const a = mInt(12, 49), b = mInt(12, 39), s = a * b; return { t: '곱셈', q: `${a} × ${b} = ?`, a: mOpts(s, [s - a, s + 10, s + a]), why: `${a} × ${b % 10 ? `${b % 10} = ${a * (b % 10)}` : `0 = 0`}, ${a} × ${b - b % 10} = ${a * (b - b % 10)}, 더하면 ${s}` }; },
  () => { const b = mInt(3, 9), c = mInt(11, 29), r = mInt(1, b - 1), a = b * c + r; const f = (x) => `몫 ${x[0]}, 나머지 ${x[1]}`; return { t: '나눗셈', q: `${a} ÷ ${b} 의 몫과 나머지는?`, a: [[c, r], [c - 1, r + b], [c + 1, r], [c, r === 1 ? 2 : r - 1]].map(f), why: `${b} × ${c} = ${b * c}, ${b * c} + ${r} = ${a}. 나머지는 언제나 나누는 수 ${b}보다 작아야 해요.` }; },
  () => { const c = mInt(3, 19), m = mInt(1, 9), s = c * 10 + m; return { t: '길이', q: `${c} cm ${m} mm 는 몇 mm 일까요?`, a: mOpts(s, [c * 100 + m, c + m, s + 10], U(' mm')), why: `1 cm = 10 mm 이니까 ${c} cm = ${c * 10} mm, 여기에 ${m} mm 를 더하면 ${s} mm` }; },
  () => { const k = mInt(2, 9), m = mInt(1, 9) * 50, s = k * 1000 + m; return { t: '길이', q: `${k} km ${m} m 는 몇 m 일까요?`, a: mOpts(s, [k * 100 + m, k * 10 + m, s + 1000], U(' m')), why: `1 km = 1000 m 이니까 ${k} km = ${k * 1000} m, 여기에 ${m} m 를 더하면 ${s} m` }; },
  () => { const a = mInt(1, 5) * 60 + mInt(20, 55), b = mInt(1, 4) * 60 + mInt(20, 55), s = a + b; return { t: '시간', q: `${msec(a)} + ${msec(b)} = ?`, a: mOpts(s, [s - 60, s + 60, s + 10], msec), why: `초끼리 더해 60초가 넘으면 1분으로 바꿔요. 답은 ${msec(s)}` }; },
  () => { const n = mInt(3, 19) * 1 + 10; return { t: '소수', q: `0.1이 ${n}개이면 얼마일까요?`, a: [`${(n / 10).toFixed(1)}`, `${n}`, `0.${n}`, `${((n + 10) / 10).toFixed(1)}`], why: `0.1이 10개면 1이에요. 0.1이 ${n}개이면 ${(n / 10).toFixed(1)}` }; },
  () => { const r = mInt(4, 19); return { t: '원', q: `반지름이 ${r} cm인 원의 지름은 몇 cm일까요?`, a: mOpts(r * 2, [r, r * 3, r + 2], U(' cm')), why: `지름은 반지름의 2배예요. ${r} × 2 = ${r * 2} (cm)` }; },
  () => { const l = mInt(2, 8), m = mInt(1, 9) * 100, s = l * 1000 + m; return { t: '들이', q: `${l} L ${m} mL 는 몇 mL 일까요?`, a: mOpts(s, [l * 100 + m, l + m, s + 1000], U(' mL')), why: `1 L = 1000 mL 이니까 ${l * 1000} mL + ${m} mL = ${s} mL` }; },
  () => { const a = mInt(1, 4) * 1000 + mInt(3, 9) * 100, b = mInt(1, 3) * 1000 + mInt(3, 9) * 100, s = a + b; return { t: '무게', q: `${kgg(a)} + ${kgg(b)} = ?`, a: mOpts(s, [s - 1000, s + 100, s + 1000], kgg), why: `g끼리 더해 1000 g이 넘으면 1 kg으로 바꿔요. 답은 ${kgg(s)}` }; },
  () => { const d = mInt(3, 8), n = mInt(2, d - 1), k = mInt(2, 6), w = d * k, s = k * n; return { t: '분수', q: `${w}의 ${n}/${d}은 얼마일까요?`, a: mOpts(s, [k, w - s, s + k]), why: `${w}을 똑같이 ${d}묶음으로 나누면 한 묶음은 ${k}, 그중 ${n}묶음이니까 ${k} × ${n} = ${s}` }; },
  () => { const d = mInt(5, 12), a = mInt(1, d - 3), b = mInt(a + 2, d - 1); return { t: '분수', q: `${a}/${d} 보다 크고 ${b}/${d} 보다 작은 분수는?`, a: [`${a + 1}/${d}`, `${a}/${d + 1}`, `${b}/${d}`, `${b + 1}/${d + (b + 1 > d ? 0 : 0)}`], why: `분모가 같으면 분자가 클수록 큰 분수예요. ${a}과 ${b} 사이의 분자를 찾아요.` }; },
  () => { const s = [3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5).slice(0, 4).sort((x, y) => x - y); return { t: '분수', q: `다음 중 가장 큰 분수는?`, a: s.map(x => `1/${x}`), why: `1을 적게 나눌수록 한 조각이 커요. 분자가 1이면 분모가 작을수록 커요. 가장 큰 것은 1/${s[0]}` }; },
];
const SHAPES = [
  { q: '직각이 있는 삼각형을 무엇이라고 할까요?', a: ['직각삼각형', '정사각형', '직사각형', '원'], why: '한 각이 직각인 삼각형을 직각삼각형이라고 해요.' },
  { q: '네 각이 모두 직각이고, 네 변의 길이도 모두 같은 사각형은?', a: ['정사각형', '직각삼각형', '원', '선분'], why: '네 각이 직각이면 직사각형, 네 변까지 모두 같으면 정사각형이에요.' },
  { q: '직사각형 모양 종이 한 장에 직각은 모두 몇 개 있을까요?', a: ['4개', '1개', '2개', '3개'], why: '직사각형은 네 각이 모두 직각이에요.' },
  { q: '두 점을 곧게 이은 선을 무엇이라고 할까요?', a: ['선분', '반직선', '직선', '각'], why: '두 점을 곧게 이은 선은 선분, 한쪽으로 끝없이 늘이면 반직선이에요.' },
  { q: '한 점에서 시작해 한쪽으로 끝없이 늘인 곧은 선은?', a: ['반직선', '선분', '직선', '지름'], why: '한쪽으로만 끝없이 늘이면 반직선, 양쪽으로 늘이면 직선이에요.' },
  { q: '원 위의 두 점을 이은 선분 가운데 원의 중심을 지나는 것은?', a: ['지름', '반지름', '꼭짓점', '변'], why: '지름은 원 안에 그을 수 있는 가장 긴 선분이에요.' },
  { q: '한 원에서 반지름은 몇 개나 그을 수 있을까요?', a: ['셀 수 없이 많다', '1개', '2개', '4개'], why: '중심과 원 위의 점을 이으면 되니까 셀 수 없이 많이 그을 수 있어요.' },
  { q: '시계가 3시를 가리킬 때 긴바늘과 짧은바늘이 이루는 각은?', a: ['직각', '직각보다 큰 각', '직각보다 작은 각', '각이 없다'], why: '3시와 9시에는 두 바늘이 직각을 이뤄요.' },
];
MATH1.push(() => ({ t: '도형', ...mPick(SHAPES) }), () => ({ t: '도형', ...mPick(SHAPES) }));

const MATH2 = [
  () => { const n = mInt(12, 28), b = mInt(4, 9), u = mInt(15, 60), s = n * b - u; if (s < 5) return null; const w = mPick(MNAMES); return { t: '곱셈과 뺄셈', q: `귤이 한 상자에 ${n}개씩 ${b}상자 있어요. ${mg_jg(w)} 이웃에게 ${u}개를 나누어 주었다면 남은 귤은 몇 개일까요?`, a: mOpts(s, [n * b, n * b + u, s + 10], U('개')), h: '먼저 귤이 모두 몇 개인지 곱셈으로 구해요.', why: `전체는 ${n} × ${b} = ${n * b}개, ${n * b} − ${u} = ${s}개` }; },
  () => { const b = mInt(4, 8), g = mInt(6, 14), k = mInt(6, 15), x = b * g - k; if (x < 5) return null; return { t: '덧셈과 나눗셈', q: `남학생 ${x}명과 여학생 ${k}명이 한 모둠에 ${b}명씩 앉으려고 해요. 모둠은 모두 몇 개가 될까요?`, a: mOpts(g, [g + 1, g - 1, g + b], U('모둠')), h: '먼저 학생이 모두 몇 명인지 구해요.', why: `학생은 ${x} + ${k} = ${b * g}명, ${b * g} ÷ ${b} = ${g}모둠` }; },
  () => { const p = mInt(4, 9), c = mInt(5, 14), r = mInt(1, p - 1), n = p * c + r; return { t: '나머지', q: `${n}명이 배를 타고 우도에 가요. 배 한 척에 ${p}명까지 탈 수 있다면, 모두 타려면 배는 적어도 몇 척 필요할까요?`, a: mOpts(c + 1, [c, c + 2, r], U('척')), h: '나머지 사람들도 배에 타야 해요!', why: `${n} ÷ ${p} = ${c}…${r}. ${r}명이 남으니 한 척이 더 필요해서 ${c} + 1 = ${c + 1}척` }; },
  () => { const s = mInt(8, 15) * 60 + mInt(1, 11) * 5, d = mInt(1, 3) * 60 + mInt(4, 11) * 5, e = s + d; return { t: '시간', q: `${clock(s)}에 등산을 시작해서 ${mg_hm(d)} 동안 걸었어요. 도착한 시각은 언제일까요?`, a: mOpts(e, [e - 60, e + 60, e + 10], clock), h: '시간끼리, 분끼리 더하고 60분은 1시간으로 바꿔요.', why: `${clock(s)}에서 ${mg_hm(d)}이 지나면 ${clock(e)}` }; },
  () => { const a = mInt(3, 7) * 1000 + mInt(1, 8) * 100, b = mInt(1, 2) * 1000 + mInt(1, 9) * 100, c = mInt(3, 9) * 100, s = a - b - c; if (s < 200) return null; return { t: '들이', q: `물이 ${lml(a)} 있었어요. 요리하는 데 ${lml(b)}, 화분에 주는 데 ${lml(c)}를 썼다면 남은 물은 얼마일까요?`, a: mOpts(s, [a - b, s + 100, s + 1000, s - 100], lml), h: '쓴 물을 차례로 빼요. 1 L = 1000 mL', why: `${lml(a)} − ${lml(b)} = ${lml(a - b)}, 여기서 ${lml(c)}를 빼면 ${lml(s)}` }; },
  () => { const n = mInt(3, 8), w = mInt(12, 45) * 10, b = mInt(2, 6) * 100, s = n * w + b; return { t: '무게', q: `한 개에 ${w} g인 한라봉 ${n}개를 무게가 ${b} g인 바구니에 담았어요. 한라봉이 담긴 바구니의 무게는 얼마일까요?`, a: mOpts(s, [n * w, s + 100, s + w], kgg), h: '한라봉의 무게를 먼저 구하고 바구니 무게를 더해요.', why: `${w} × ${n} = ${n * w} g, ${n * w} + ${b} = ${s} g 이니까 ${kgg(s)}` }; },
  () => { const r = mInt(3, 9), n = mInt(3, 6), s = r * 2 * n; return { t: '원', q: `반지름이 ${r} cm인 동전 모양 과자 ${n}개를 한 줄로 맞닿게 놓았어요. 과자 줄의 전체 길이는 몇 cm일까요?`, a: mOpts(s, [r * n, r * 2 * (n + 1), s + r], U(' cm')), h: '과자 하나의 길이는 지름이에요. 지름 = 반지름 × 2', why: `지름은 ${r} × 2 = ${r * 2} cm, ${r * 2} × ${n} = ${s} cm` }; },
  () => { const d = mPick([3, 4, 5, 6, 8]), k = mInt(3, 8), n = mInt(1, d - 1), w = d * k, e = n * k, s = w - e; const p = mPick(MNAMES); return { t: '분수', q: `딸기가 ${w}개 있어요. ${mg_jg(p)} 전체의 ${n}/${d}을 먹었다면 남은 딸기는 몇 개일까요?`, a: mOpts(s, [e, w - n, s + k], U('개')), h: `${w}개를 똑같이 ${d}묶음으로 나눠 봐요.`, why: `한 묶음은 ${w} ÷ ${d} = ${k}개, 먹은 것은 ${k} × ${n} = ${e}개, 남은 것은 ${w} − ${e} = ${s}개` }; },
  () => { const a = mInt(12, 28), b = mInt(3, 9), c = mInt(3, 9), s = a * b + c; const p = mPick(MNAMES); return { t: '곱셈과 덧셈', q: `${mg_jg(p)} 동화책을 하루에 ${a}쪽씩 ${b}일 동안 읽었더니 ${c}쪽이 남았어요. 이 동화책은 모두 몇 쪽일까요?`, a: mOpts(s, [a * b - c, a * b, s + 10], U('쪽')), h: '읽은 쪽수와 남은 쪽수를 더해요.', why: `읽은 쪽수 ${a} × ${b} = ${a * b}, 남은 ${c}쪽을 더하면 ${s}쪽` }; },
  () => { const a = mInt(2, 5), b = mInt(1, 9), c = mInt(1, 4), d = mInt(1, 9), s = (a - c) * 10 + b - d; return { t: '자료', q: `그림그래프에서 큰 귤은 10상자, 작은 귤은 1상자를 나타내요. 가 마을은 큰 귤 ${a}개와 작은 귤 ${b}개, 나 마을은 큰 귤 ${c}개와 작은 귤 ${d}개예요. 두 마을의 귤은 모두 몇 상자일까요?`, a: mOpts((a + c) * 10 + b + d, [a + b + c + d, (a + c) * 10 + b, (a + c) * 10 + b + d + 10], U('상자')), h: '큰 귤 하나는 10상자예요.', why: `가 마을 ${a * 10 + b}상자, 나 마을 ${c * 10 + d}상자, 모두 ${(a + c) * 10 + b + d}상자` }; },
  () => { const s = mInt(5, 15), n = 4 * s; const w = mInt(s + 2, s + 9), h2 = n / 2 - w; if (h2 < 2) return null; return { t: '도형', q: `길이가 ${n} cm인 끈을 남김없이 써서 정사각형 하나를 만들었어요. 이 정사각형의 한 변은 몇 cm일까요?`, a: mOpts(s, [n / 2, s + 2, s * 2 + 1], U(' cm')), h: '정사각형은 네 변의 길이가 모두 같아요.', why: `네 변의 길이가 같으니까 ${n} ÷ 4 = ${s} cm` }; },
  () => { const a = mInt(245, 480), m = mInt(38, 145), b = a + m, s = a + b; return { t: '덧셈', q: `어제 미술관에 ${a}명이 왔고, 오늘은 어제보다 ${m}명 더 많이 왔어요. 이틀 동안 온 사람은 모두 몇 명일까요?`, a: mOpts(s, [b, a + m + m, s + 100], U('명')), h: '오늘 온 사람 수를 먼저 구해요.', why: `오늘은 ${a} + ${m} = ${b}명, 이틀 동안 ${a} + ${b} = ${s}명` }; },
];

const MATH3 = [
  () => { const m = mInt(4, 9), x = mInt(23, 78), w = x + m, s = x * m; return { t: '잘못 계산한 식', q: `어떤 수에 ${nj(m, '을', '를')} 곱해야 할 것을 잘못하여 더했더니 ${nj(w, '이', '가')} 되었어요. 바르게 계산하면 얼마일까요?`, a: mOpts(s, [w * m, x, s + m]), h: '거꾸로 생각해서 어떤 수부터 찾아요.', why: `어떤 수 = ${w} − ${m} = ${x}. 바른 계산은 ${x} × ${m} = ${s}` }; },
  () => { const n = mInt(4, 9), L = mInt(12, 30), d = mInt(2, 5), s = n * L - (n - 1) * d; return { t: '이어 붙이기', q: `길이가 ${L} cm인 색 테이프 ${n}장을 ${d} cm씩 겹치게 한 줄로 이어 붙였어요. 이어 붙인 색 테이프의 전체 길이는 몇 cm일까요?`, a: mOpts(s, [n * L, n * L - n * d, s + d * 2], U(' cm')), h: `${n}장을 이으면 겹친 부분은 몇 군데일까요?`, why: `겹친 부분은 ${n} − 1 = ${n - 1}군데. ${L} × ${n} = ${L * n}, 겹친 길이 ${d} × ${n - 1} = ${d * (n - 1)}, ${L * n} − ${d * (n - 1)} = ${s} cm` }; },
  () => { const d = mInt(4, 9), g = mInt(8, 24), L = d * g, s = (g + 1) * 2; return { t: '나무 심기', q: `길이가 ${L} m인 곧은 도로의 양쪽에 처음부터 끝까지 ${d} m 간격으로 나무를 심으려고 해요. 나무는 모두 몇 그루 필요할까요? (나무의 두께는 생각하지 않아요)`, a: mOpts(s, [g * 2, g + 1, g], U('그루')), h: '간격의 수보다 나무가 한 그루 더 많아요. 그리고 양쪽이에요!', why: `간격은 ${L} ÷ ${d} = ${g}군데, 한쪽에 ${g} + 1 = ${g + 1}그루, 양쪽이니까 ${g + 1} × 2 = ${s}그루` }; },
  () => { const n = mInt(5, 9), t = mInt(4, 9), r = mInt(1, 3), s = (n - 1) * t + (n - 2) * r; return { t: '통나무 자르기', q: `통나무를 ${n}도막으로 자르려고 해요. 한 번 자르는 데 ${t}분이 걸리고, 한 번 자를 때마다 ${r}분씩 쉬어요. 마지막으로 자른 뒤에는 쉬지 않는다면, 다 자를 때까지 모두 몇 분이 걸릴까요?`, a: mOpts(s, [n * t, n * t + (n - 1) * r, (n - 1) * (t + r)], U('분')), h: `${n}도막이 되려면 몇 번 잘라야 할까요? 마지막에 자른 뒤에는 쉬지 않아요.`, why: `자르는 횟수 ${n - 1}번 → ${n - 1} × ${t} = ${(n - 1) * t}분, 쉬는 횟수 ${n - 2}번 → ${(n - 2) * r}분, 모두 ${s}분` }; },
  () => { const c = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5).slice(0, 4).sort((a, b) => a - b), hi = c[3] * 100 + c[2] * 10 + c[1], lo = c[0] * 100 + c[1] * 10 + c[2], s = hi - lo; const sh = [...c].sort(() => Math.random() - 0.5); return { t: '수 카드', q: `수 카드 ${sh.join(', ')} 가운데 3장을 골라 한 번씩만 써서 세 자리 수를 만들어요. 가장 큰 수와 가장 작은 수의 차는 얼마일까요?`, a: mOpts(s, [hi + lo, s + 10, s - 10]), h: '가장 큰 수는 백의 자리부터 큰 숫자를, 가장 작은 수는 작은 숫자를 놓아요.', why: `가장 큰 수 ${hi}, 가장 작은 수 ${lo}, ${hi} − ${lo} = ${s}` }; },
  () => { const [A, B] = two(), x = mInt(21, 60), d = mInt(4, 18), sum = 2 * x + d; return { t: '합과 차', q: `${mg_jo(A, '이와', '와')} ${mg_jg(B)} 딱지를 모두 ${sum}장 가지고 있어요. ${mg_jg(A)} ${B}${(B.charCodeAt(B.length - 1) - 0xac00) % 28 ? '이' : ''}보다 ${d}장 더 많이 가지고 있다면 ${mg_jn(A)} 몇 장을 가지고 있을까요?`, a: mOpts(x + d, [x, sum / 2 | 0, x + 2 * d], U('장')), h: `더 많은 ${d}장을 먼저 빼고 똑같이 둘로 나눠 봐요.`, why: `${sum} − ${d} = ${sum - d}, 둘로 나누면 ${x}장. 많은 쪽은 ${x} + ${d} = ${x + d}장` }; },
  () => { const a = mInt(4, 9), k = mInt(12, 48), r = mInt(1, a - 1), lim = a * k + r; return { t: '□ 찾기', q: `□ × ${a} < ${lim} 일 때, □ 안에 들어갈 수 있는 자연수 가운데 가장 큰 수는?`, a: mOpts(k, [k + 1, k - 1, lim - a]), h: `${lim} ÷ ${a}를 해 봐요.`, why: `${k} × ${a} = ${k * a} 는 ${lim}보다 작고, ${k + 1} × ${a} = ${(k + 1) * a} 는 ${lim}보다 커요. 답은 ${k}` }; },
  () => { const b = mInt(5, 9), q2 = mInt(11, 28), s = b * q2 + b - 1; return { t: '나눗셈', q: `어떤 수를 ${nro(b)} 나누었더니 몫이 ${q2}이고 나머지가 있었어요. 어떤 수가 될 수 있는 수 가운데 가장 큰 수는?`, a: mOpts(s, [b * q2 + b, b * q2, s - 1]), h: `나머지는 ${b}보다 작아야 해요. 가장 큰 나머지는?`, why: `가장 큰 나머지는 ${b - 1}. ${b} × ${q2} + ${b - 1} = ${s}` }; },
  () => { const d = mPick([4, 5, 6, 7, 8, 9]), n = mInt(2, d - 1), k = mInt(3, 9), s = d * k; return { t: '분수', q: `어떤 끈의 ${n}/${d}이 ${n * k} cm예요. 이 끈의 전체 길이는 몇 cm일까요?`, a: mOpts(s, [n * k * d, k, n * k + d], U(' cm')), h: `${n}묶음이 ${n * k} cm이면 한 묶음은 몇 cm일까요?`, why: `한 묶음은 ${n * k} ÷ ${n} = ${k} cm, 전체는 ${d}묶음이니까 ${k} × ${d} = ${s} cm` }; },
  () => { const s = mInt(3, 9), d = mInt(5, 14), f = mInt(8, 10); const slow = s * d; return { t: '시각', q: `하루에 ${s}초씩 느려지는 시계가 있어요. 오늘 오전 ${f}시에 이 시계를 정확히 맞추었다면, ${d}일 뒤 오전 ${f}시에 이 시계는 몇 분 몇 초 느린 시각을 가리킬까요?`, a: mOpts(slow, [s + d, slow + 10, slow + 60, slow - s], msec), h: '하루에 느려지는 초에 날수를 곱해요. 60초 = 1분', why: `${s} × ${d} = ${slow}초 = ${msec(slow)}` }; },
  () => { const r1 = mInt(3, 8), r2 = mInt(4, 9), r3 = mInt(3, 7), s = (r1 + r2 + r3) * 2; return { t: '원', q: `반지름이 각각 ${r1} cm, ${r2} cm, ${r3} cm인 세 원이 서로 맞닿아 있어요. 세 원의 중심을 이어 만든 삼각형의 세 변의 길이의 합은 몇 cm일까요?`, a: mOpts(s, [r1 + r2 + r3, s + r1, s - r3], U(' cm')), h: '두 중심을 이은 변의 길이는 두 원의 반지름의 합이에요.', why: `세 변은 ${r1 + r2}, ${r2 + r3}, ${r1 + r3} cm. 더하면 ${s} cm (각 반지름이 두 번씩 들어가요)` }; },
  () => { const h = mInt(9, 13) * 60 + mInt(0, 11) * 5, c = 40, r = 10, n = mInt(3, 5), e = h + n * c + (n - 1) * r; return { t: '시간', q: `${clock(h)}에 1교시를 시작해요. 수업은 ${c}분씩 하고, 수업 사이마다 ${r}분씩 쉬어요. ${n}교시가 끝나는 시각은 언제일까요?`, a: mOpts(e, [e + r, h + n * c, e - c], clock), h: `수업은 ${n}번, 쉬는 시간은 ${n - 1}번이에요.`, why: `수업 ${n} × ${c} = ${n * c}분, 쉬는 시간 ${n - 1} × ${r} = ${(n - 1) * r}분, 모두 ${mg_hm(n * c + (n - 1) * r)} 뒤 ${clock(e)}` }; },
];

const MATH4 = [
  () => { const c = mInt(6, 15), r = mInt(5, 14), n = c + r, l = c * 2 + r * 4; return { t: '거북과 학', q: `목장에 닭과 돼지가 모두 ${n}마리 있어요. 다리를 세어 보니 모두 ${l}개였어요. 돼지는 몇 마리일까요?`, a: mOpts(r, [c, r + 1, r + 2], U('마리')), h: '모두 닭이라고 생각하면 다리가 몇 개일까요? 모자란 다리는 돼지 때문이에요.', why: `모두 닭이면 ${n} × 2 = ${n * 2}개. 실제보다 ${l - n * 2}개 적어요. 돼지는 다리가 2개 더 많으니 ${l - n * 2} ÷ 2 = ${r}마리` }; },
  () => { const a = mInt(4, 7), b = a + mInt(1, 3), n = (b - a) === 1 ? mInt(9, 24) : mInt(8, 16), l = mInt(2, 9); let m = n * b - (n * a + l); if (m <= 0) return null; const tot = n * a + l; return { t: '남고 모자람', q: `학생들에게 사탕을 나누어 주려고 해요. 한 명에게 ${a}개씩 주면 ${l}개가 남고, ${b}개씩 주면 ${m}개가 모자라요. 사탕은 모두 몇 개일까요?`, a: mOpts(tot, [n, n * b, tot + a], U('개')), h: `한 명에게 ${b - a}개씩 더 주려면 사탕이 몇 개 더 필요한지 생각해서 학생 수부터 구해요.`, why: `차이는 ${l} + ${m} = ${l + m}개, 한 명당 ${b - a}개 차이니까 학생은 ${l + m} ÷ ${b - a} = ${n}명. 사탕은 ${n} × ${a} + ${l} = ${tot}개` }; },
  () => { const up = mInt(4, 7), dn = mInt(1, up - 2), k = mInt(4, 9), H = (up - dn) * k + up, s = k + 1; return { t: '우물 달팽이', q: `달팽이가 깊이 ${H} m인 우물 바닥에 있어요. 낮에는 ${up} m 올라가고 밤에는 ${dn} m 미끄러져요. 달팽이가 우물 밖으로 처음 나오는 날은 며칠째일까요?`, a: mOpts(s, [Math.ceil(H / (up - dn)) === s ? s + 3 : Math.ceil(H / (up - dn)), k, s + 2], U('일째')), h: '마지막 날에는 밖으로 나오면 미끄러지지 않아요!', why: `하루에 ${up} − ${dn} = ${up - dn} m씩 올라가요. ${k}일이 지나면 ${(up - dn) * k} m, 다음 날 낮에 ${up} m 올라가면 ${H} m. 그래서 ${s}일째` }; },
  () => { const w = mInt(12, 32) * 10, b = mInt(15, 45) * 10, x = mInt(3, 5), y = x + mInt(2, 4); return { t: '빈 바구니 무게', q: `똑같은 사과 ${x}개를 담은 바구니의 무게는 ${kgg(b + w * x)}이고, 같은 바구니에 똑같은 사과 ${y}개를 담으면 ${kgg(b + w * y)}이에요. 빈 바구니의 무게는 몇 g일까요?`, a: mOpts(b, [w, b + w, b + 100], U(' g')), h: `사과 ${y - x}개의 무게부터 구할 수 있어요.`, why: `사과 ${y - x}개가 ${w * (y - x)} g이니 1개는 ${w} g. 사과 ${x}개는 ${w * x} g, 바구니는 ${b + w * x} − ${w * x} = ${b} g` }; },
  () => { const h = mInt(4, 9) * 100, b = mInt(2, 6) * 50, full = b + 2 * h, half = b + h; return { t: '반만 마신 주스', q: `주스가 가득 든 병의 무게는 ${kgg(full)}이에요. 주스를 절반 마시고 무게를 재었더니 ${kgg(half)}이었어요. 빈 병의 무게는 몇 g일까요?`, a: mOpts(b, [h, half, b + 100], U(' g')), h: '줄어든 무게는 주스 절반의 무게예요.', why: `주스 절반은 ${full} − ${half} = ${h} g. 빈 병은 ${half} − ${h} = ${b} g` }; },
  () => { const a = mInt(5, 7), b = mPick([4, 6, 8, 9].filter(x => x !== a)); if (gcd(a, b) > 1) return null; const r1 = mInt(1, a - 1), r2 = mInt(1, b - 1); let s = 0; for (let n = 10; n < 100; n++) if (n % a === r1 && n % b === r2) { s = n; break; } if (!s) return null; const near = [s + a, s + b, s - a > 9 ? s - a : s + 2 * a].filter(n => !(n % a === r1 && n % b === r2)); return { t: '조건에 맞는 수', q: `${nro(a)} 나누면 나머지가 ${r1}이고, ${nro(b)} 나누면 나머지가 ${r2}인 두 자리 수 가운데 가장 작은 수는?`, a: mOpts(s, near), h: `${nro(b)} 나누어 나머지가 ${r2}인 수를 차례로 써 보고, ${nro(a)}도 나눠 봐요.`, why: `${s} ÷ ${a} = ${Math.floor(s / a)}…${r1}, ${s} ÷ ${b} = ${Math.floor(s / b)}…${r2}. 두 조건에 모두 맞는 가장 작은 두 자리 수예요.` }; },
  () => { const n = mInt(12, 40), sq = Math.random() < 0.5, s = sq ? n * 3 + 1 : n * 2 + 1; return { t: '규칙 찾기', q: `성냥개비로 ${sq ? '정사각형' : '삼각형'}을 옆으로 이어 붙여 만들어요. 1개를 만들 때 ${sq ? 4 : 3}개, 2개를 만들 때 ${sq ? 7 : 5}개, 3개를 만들 때 ${sq ? 10 : 7}개가 필요해요. ${n}개를 만들려면 성냥개비는 몇 개 필요할까요?`, a: mOpts(s, [n * (sq ? 4 : 3), n * (sq ? 3 : 2), s + (sq ? 3 : 2)], U('개')), h: '하나씩 늘어날 때마다 성냥개비가 몇 개씩 더 필요한지 봐요.', why: `처음 1개에서 시작해 ${sq ? 3 : 2}개씩 늘어나요. 1 + ${sq ? 3 : 2} × ${n} = ${s}개` }; },
  () => { const m = mInt(15, 60), n = mPick([3, 5]), sum = m * n, ans = m + (n - 1) / 2; return { t: '연속한 수', q: `연속하는 자연수 ${n}개를 더했더니 ${nj(sum, '이', '가')} 되었어요. 이 가운데 가장 큰 수는 얼마일까요? (예: 4, 5, 6처럼 이어지는 수)`, a: mOpts(ans, [m, ans + 1, ans - n]), h: '가운데 수를 생각해 봐요. 양쪽을 짝지으면 모두 가운데 수와 같아져요.', why: `가운데 수는 ${sum} ÷ ${n} = ${m}. 가장 큰 수는 ${m} + ${(n - 1) / 2} = ${ans}` }; },
  () => { const [A, B] = two(), a = mInt(52, 75), b = mInt(45, 70), t = mInt(6, 15), s = (a + b) * t; return { t: '호수 둘레', q: `${mg_jo(A, '이와', '와')} ${mg_jg(B)} 호수의 같은 곳에서 서로 반대 방향으로 동시에 걷기 시작했어요. ${mg_jn(A)} 1분에 ${a} m, ${mg_jn(B)} 1분에 ${b} m를 걸어 ${t}분 뒤에 처음 만났어요. 호수의 둘레는 몇 m일까요?`, a: mOpts(s, [a * t, Math.abs(a - b) * t || a + b, s + a], U(' m')), h: '두 사람이 만날 때까지 걸은 거리를 합하면 호수 한 바퀴예요.', why: `1분에 두 사람이 ${a} + ${b} = ${a + b} m를 걸어요. ${a + b} × ${t} = ${s} m` }; },
  () => { const k = mInt(3, 5), y = mInt(3, 9), c = mInt(5, 11), d = k * (c + y) - y; if (d < 25 || d > 60) return null; return { t: '나이', q: `올해 아버지는 ${d}살이고 동생은 ${c}살이에요. 아버지의 나이가 동생 나이의 ${k}배가 되는 때는 몇 년 뒤일까요?`, a: mOpts(y, [y + 1, y + 3, k], U('년 뒤')), h: '1년이 지날 때마다 두 사람 모두 한 살씩 많아져요. 표를 만들어 봐요.', why: `${y}년 뒤 동생은 ${c + y}살, 아버지는 ${d + y}살. ${c + y} × ${k} = ${d + y}` }; },
  () => { const r = mInt(3, 8), n = mInt(4, 8), s = (r * 2 * n + r * 2) * 2; return { t: '원과 직사각형', q: `직사각형 안에 반지름이 ${r} cm인 똑같은 원 ${n}개가 한 줄로 꼭 맞게 들어 있어요. 이 직사각형의 네 변의 길이의 합은 몇 cm일까요?`, a: mOpts(s, [r * 2 * n + r * 2, r * (n + 1) * 2, s + r * 4], U(' cm')), h: '가로는 지름의 몇 배일까요? 세로는?', why: `지름 ${r * 2} cm. 가로 ${r * 2} × ${n} = ${r * 2 * n} cm, 세로 ${r * 2} cm. (${r * 2 * n} + ${r * 2}) × 2 = ${s} cm` }; },
  () => { const x = mInt(24, 60), a = mInt(3, 6), b = mInt(11, 40), m = x * a - b, s = x * b; return { t: '거꾸로 풀기', q: `어떤 수에 ${nj(a, '을', '를')} 곱한 다음 ${nj(b, '을', '를')} 뺐더니 ${nj(m, '이', '가')} 되었어요. 어떤 수와 ${b}의 곱은 얼마일까요?`, a: mOpts(s, [x, m * b > 99999 ? s + 10 : m * a, s + b, s - b]), h: '마지막 계산부터 거꾸로 되돌려요. 빼기의 반대는 더하기!', why: `${m} + ${b} = ${m + b}, ${m + b} ÷ ${a} = ${x}. ${x} × ${b} = ${s}` }; },
  () => { const p = mInt(3, 6), d = mInt(6, 12), q2 = p + mInt(1, 3), tot = p * q2 * d; void tot; const w = p * d * q2, s = w / q2; return { t: '일의 양', q: `우주선 연료 통을 ${p}대의 로봇이 함께 채우면 ${d * q2}시간이 걸려요. 로봇이 하는 일의 빠르기가 모두 같을 때, 로봇 ${p * q2}대가 함께 채우면 몇 시간이 걸릴까요?`, a: mOpts(d, [d * q2 * q2, d * q2 - p, d + q2, s], U('시간')), h: `로봇이 ${q2}배로 늘어나면 시간은 어떻게 될까요?`, why: `로봇이 ${p * q2} ÷ ${p} = ${q2}배가 되면 시간은 ${nro(q2)} 나눠요. ${d * q2} ÷ ${q2} = ${d}시간` }; },
];
const MATHS = [null, MATH1, MATH2, MATH3, MATH4];
const lastMath = [];
function genMath(lv = 1) {
  lv = Math.max(1, Math.min(4, Math.round(lv)));
  const bank = MATHS[lv];
  for (let k = 0; k < 60; k++) {
    const i = Math.floor(Math.random() * bank.length);
    if (lastMath.includes(lv * 100 + i) && k < 40) continue;
    const q = bank[i](); if (!q || new Set(q.a).size !== 4) continue;
    lastMath.push(lv * 100 + i); if (lastMath.length > 7) lastMath.shift();
    return { s: '수학', lv, ...q };
  }
  return { s: '수학', lv: 1, ...MATH1[0]() };
}
