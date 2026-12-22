# 제주도 함께가기 (Jeju Together)

로그인 없이 친구들과 함께 제주를 걸어 다니는 3D 웹게임입니다.
게임 화면은 `public/index.html`, 실시간 중계 서버는 `src/worker.js`(Cloudflare Worker + Durable Object)입니다.
모두 같은 방에서 만납니다. 채팅은 없습니다. 서버에는 리더보드(별명·점수·임의 번호)만 저장됩니다. 순위를 처음부터 다시 시작하려면 `src/worker.js`의 `LB_SEASON` 값을 바꿉니다.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/edwardljs/jeju-together)

## 고치는 방법
`source/src/`가 게임 원본입니다. `source/`에서 `npm install && node build.mjs`를 하면 `source/dist/`에 `index.html`, `vr.html`, `vr2.html`이 생기고, 각각 `public/index.html`, `public/vr/index.html`, `public/vr2/index.html`로 복사합니다.
- 문제: `mathgen.js`(수학), `quizbank.js`·`quizmore.js`(사회·과학·국어·우주)
- 보상·기간·도전 탑: `study.js` / 태양계: `solar.js` / 달: `moon.js` / 발사장: `launch.js` / 모노레일·열기구: `transit.js` / 리더보드·말풍선: `social.js`
