var Xv = i => i * i * (3 - 2 * i);
function qv(i, e) {
  let t = Math.floor(i),
    n = Math.floor(e),
    s = i - t,
    r = e - n,
    o = Q0(t, n),
    a = Q0(t + 1, n),
    l = Q0(t, n + 1),
    c = Q0(t + 1, n + 1),
    h = Xv(s),
    f = Xv(r);
  return (o * (1 - h) + a * h) * (1 - f) + (l * (1 - h) + c * h) * f;
}
function vo(i, e, t = 5) {
  let n = 0,
    s = 0.5,
    r = 1,
    o = 0;
  for (let a = 0; a < t; a++) n += s * (qv(i * r + a * 17.3, e * r - a * 9.1) * 2 - 1), o += s, s *= 0.5, r *= 2.03;
  return n / o;
}
function ep(i, e, t = 4) {
  let n = 0,
    s = 0.5,
    r = 1,
    o = 0;
  for (let a = 0; a < t; a++) {
    let l = 1 - Math.abs(qv(i * r + 31.7 * a, e * r + 11.3 * a) * 2 - 1);
    n += s * l * l, o += s, s *= 0.5, r *= 2.1;
  }
  return n / o;
}
var At = (i, e, t) => {
    let n = Math.min(1, Math.max(0, (t - i) / (e - i)));
    return n * n * (3 - 2 * n);
  },
  tp = (i, e, t) => Math.min(t, Math.max(e, i)),
  Aa = (i, e, t) => i + (e - i) * t;
var x3 = (i, e) => ({
    x: (i - 126.56) * 558,
    z: -(e - 33.385) * 666
  }),
  Yu = [[-222, 60], [-217, 42], [-201, 22], [-185, 6], [-179, -7], [-166, -19], [-151, -35], [-133, -78], [-123, -89], [-114, -89], [-103, -89], [-92, -89], [-79, -89], [-67, -89], [-50, -89], [-31, -88], [-14, -91], [7, -94], [28, -99], [49, -105], [71, -111], [95, -117], [117, -119], [134, -117], [151, -107], [166, -95], [181, -85], [193, -73], [201, -61], [209, -54], [215, -49], [211, -39], [200, -29], [189, -17], [179, -2], [169, 17], [161, 34], [148, 46], [131, 57], [112, 66], [89, 76], [61, 85], [33, 92], [8, 97], [-17, 99], [-42, 99], [-67, 99], [-89, 98], [-112, 102], [-128, 106], [-142, 115], [-152, 123], [-166, 118], [-183, 110], [-198, 97], [-211, 82], [-219, 70]],
  Kt = {
    x: -15,
    z: 15,
    h: 70
  },
  rr$o = [{
    x: 56,
    z: -100,
    r: 22,
    name: "함덕"
  }, {
    x: -182,
    z: -8,
    r: 20,
    name: "협재"
  }, {
    x: 155,
    z: 41,
    r: 18,
    name: "표선"
  }, {
    x: -82,
    z: 96,
    r: 10,
    name: "중문"
  }, {
    x: 112,
    z: -116,
    r: 12,
    name: "김녕"
  }],
  $v = [{
    x0: -100,
    x1: 12,
    z: 100
  }],
  np = [{
    x: 145,
    z: -60,
    r: 16,
    h: 14,
    c: 5,
    name: "다랑쉬오름"
  }, {
    x: 160,
    z: -45,
    r: 12,
    h: 9,
    c: 3
  }, {
    x: 86,
    z: -50,
    r: 15,
    h: 10,
    c: 3,
    name: "거문오름"
  }, {
    x: 74,
    z: -26,
    r: 17,
    h: 8,
    c: 6,
    name: "산굼부리"
  }, {
    x: -113,
    z: 14,
    r: 16,
    h: 13,
    c: 0,
    name: "새별오름"
  }, {
    x: 118,
    z: 2,
    r: 10,
    h: 8,
    c: 2
  }, {
    x: 40,
    z: -60,
    r: 11,
    h: 8,
    c: 2
  }, {
    x: -70,
    z: -40,
    r: 12,
    h: 9,
    c: 3
  }, {
    x: -160,
    z: 30,
    r: 11,
    h: 8,
    c: 2
  }, {
    x: 100,
    z: 40,
    r: 10,
    h: 7,
    c: 0
  }, {
    x: -40,
    z: 70,
    r: 11,
    h: 9,
    c: 3
  }, {
    x: 180,
    z: 0,
    r: 10,
    h: 7,
    c: 2
  }, {
    x: -150,
    z: 104,
    r: 12,
    h: 11,
    c: 4,
    name: "송악산"
  }],
  Es = {
    x: -137,
    z: 90,
    r: 15,
    h: 30
  },
  wn = {
    x: 228,
    z: -47,
    r: 18,
    h: 24,
    crater: 9
  },
  ei = {
    x: 242,
    z: -94,
    rx: 15,
    rz: 10
  },
  Mo = {
    x: -214,
    z: -24,
    r: 8,
    h: 7
  },
  AIRPORT = {
    x0: -128,
    x1: -38,
    z0: -84,
    z1: -30,
    h: 3.6,
    runwayZ: -76,
    apronZ: -63,
    terminal: {
      x: -84,
      z: -40
    }
  },
  Yv = [{
    w: 3.2,
    pts: [[-12, -80], [0, -50], [16, -18], [22, 4], [20, 40], [14, 66], [6, 74]]
  }, {
    w: 2.4,
    pts: [[22, 4], [8, 9], [-4, 12], [-15, 15]]
  }, {
    w: 3,
    pts: [[-84, -56], [-60, -66], [-30, -76], [-12, -80]]
  }, {
    w: 2.6,
    pts: [[134, -3], [150, 16], [168, 24]]
  }, {
    w: 2.6,
    pts: [[98, 17], [60, 10], [22, 4]]
  }, {
    w: 2.4,
    pts: [[-151, 52], [-170, 70]]
  }, {
    w: 2.4,
    pts: [[138, -69], [128, -86]]
  }, {
    w: 2.4,
    pts: [[34, 76], [30, 88]]
  }, {
    w: 2.8,
    pts: [[4, 96.5], [4, 88]]
  }, {
    w: 2.2,
    pts: [[226, -36], [228, -47]]
  }],
  fc = {
    x: 4,
    zB: 80,
    zM: 97,
    hw: 7,
    f0: 1.7,
    f1: 1.2
  },
  MISSIONS = [{
    id: "harubang",
    icon: "🗿",
    title: "돌하르방 찾기",
    goal: 5,
    text: "섬 곳곳의 돌하르방 5개를 찾아 인사해요"
  }, {
    id: "pig",
    icon: "🐖",
    title: "흑돼지 만나기",
    goal: 3,
    text: "성읍민속마을 돗통시의 흑돼지 3마리를 쓰다듬어요"
  }, {
    id: "horse",
    icon: "🐎",
    title: "조랑말 타기",
    goal: 3,
    text: "가시리 목장에서 조랑말을 타고 깃발 3개를 지나요"
  }, {
    id: "gyul",
    icon: "🍊",
    title: "감귤 따기",
    goal: 5,
    text: "효돈 감귤밭에서 귤 5개를 따요"
  }, {
    id: "haenyeo",
    icon: "🐚",
    title: "해녀 체험",
    goal: 3,
    text: "하도 바다에 들어가 소라 3개를 주워요"
  }, {
    id: "sunrise",
    icon: "🌅",
    title: "성산일출봉 오르기",
    goal: 1,
    text: "일출봉 꼭대기 분화구까지 올라가요"
  }, {
    id: "halla",
    icon: "⛰️",
    title: "한라산 정상",
    goal: 1,
    text: "한라산 꼭대기 백록담에 도착해요"
  }],
  Qn = (i, e, t, n, s) => ({
    id: i,
    name: e,
    ...x3(t, n),
    ...s
  }),
  SPOTS = [Qn("airport", "제주국제공항", 126.493, 33.507, {
    at: {
      x: -86,
      z: -51
    },
    npc: {
      name: "안내원 한라",
      role: "guide",
      look: "guide"
    },
    desc: "제주의 하늘 문이에요. 서울에서 비행기로 한 시간쯤 날아오면 도착해요. 여기서 제주 여행을 시작해요!",
    talk: ["혼저옵서예! 제주에 온 걸 환영해요. 「혼저옵서예」는 제주말로 「어서 오세요」라는 뜻이에요.", "제주는 화산이 만든 섬이에요. 가운데 한라산이 있고, 그 둘레에 「오름」이라는 작은 화산이 360개가 넘게 있어요.", "위쪽 「🗺 지도」를 누르거나 M 키를 누르면 가고 싶은 명소로 바로 갈 수 있어요.", "「📒 수첩」에 미션이 7개 있어요. 돌하르방부터 찾아볼까요? 공항 앞에도 한 분 서 계세요!"]
  }), Qn("yongduam", "용두암", 126.512, 33.516, {
    at: {
      x: -24,
      z: -86
    },
    npc: {
      name: "용수 삼촌",
      role: "local",
      look: "local"
    },
    desc: "바닷가 바위가 용의 머리처럼 생겨서 용두암(龍頭巖)이라고 불러요. 용암이 굳은 바위를 파도와 바람이 오랫동안 깎아 만들었어요.",
    talk: ["반갑수다! 제주에서는 동네 어른을 남자든 여자든 「삼촌」이라고 불러요.", "옛날에 용 한 마리가 한라산 신령의 구슬을 몰래 물고 하늘로 올라가려다 화살을 맞고 바다에 떨어졌대요.", "그 용의 머리가 바위로 굳은 게 바로 저 용두암이라는 이야기가 있어요. 입을 벌린 용처럼 보이지요?"]
  }), Qn("city", "제주시 동문시장", 126.527, 33.512, {
    at: {
      x: -8,
      z: -74
    },
    npc: {
      name: "귤 할망",
      role: "local",
      look: "granny"
    },
    desc: "제주에서 가장 오래된 시장 가운데 하나예요. 귤, 오메기떡, 갈치, 흑돼지 같은 제주 먹거리가 가득해요.",
    talk: ["어서 옵서! 「할망」은 할머니라는 제주말이우다.", "귤 하나 먹고 갑서. 제주 귤은 바닷바람과 햇볕을 많이 받아서 새콤달콤해요.", "오메기떡은 차조로 만든 떡이에요. 옛날 제주는 논이 적어서 쌀 대신 조와 보리를 많이 길렀어요."]
  }), Qn("halla", "한라산 백록담", 126.533, 33.362, {
    doneTalk: ["백록담까지 오르다니 정말 대단해요! 기념 백록담 배지를 받았지요?", "한라산은 날씨가 금방 바뀌어요. 내려갈 때도 천천히, 조심조심!"],
    mission: "halla",
    at: {
      x: -3,
      z: 13
    },
    tp: {
      x: 24,
      z: 6
    },
    npc: {
      name: "해설사 백록",
      role: "guide",
      look: "ranger"
    },
    desc: "한라산은 높이 1,947 m로 남한에서 가장 높은 산이에요. 꼭대기의 분화구 호수가 백록담이에요. 2007년 유네스코 세계자연유산이 되었어요.",
    talk: ["여기까지 올라오다니 대단해요! 숨 한번 크게 쉬어 봐요.", "「백록담」은 하얀 사슴(白鹿)이 물을 마시던 연못이라는 뜻이에요. 신선들이 흰 사슴을 타고 내려왔다는 전설이 있어요.", "산 아래에서 꼭대기까지 날씨와 나무가 달라져요. 꼭대기 근처에는 한국에만 사는 구상나무가 자라요."]
  }), Qn("hamdeok", "함덕해수욕장", 126.669, 33.543, {
    at: {
      x: 52,
      z: -100
    },
    npc: {
      name: "안전요원 바당",
      role: "guide",
      look: "lifeguard"
    },
    desc: "하얀 모래와 에메랄드빛 바다가 아름다운 해수욕장이에요. 바로 옆 동쪽 언덕은 서우봉이에요.",
    talk: ["「바당」은 제주말로 바다예요. 함덕 바당은 물이 얕고 맑아서 바닥 모래까지 보여요.", "물빛이 초록빛 파랑으로 보이는 건 하얀 모래 위에 맑은 물이 얕게 깔려 있기 때문이에요.", "바다에 들어갈 때는 꼭 어른이랑 같이, 구명조끼 입기! 약속해요."]
  }), Qn("manjang", "만장굴", 126.771, 33.528, {
    at: {
      x: 112,
      z: -90
    },
    npc: {
      name: "동굴 해설사",
      role: "guide",
      look: "ranger"
    },
    desc: "용암이 흐르면서 만든 용암동굴이에요. 길이가 약 7.4 km나 되고, 세계자연유산 「거문오름 용암동굴계」에 속해요.",
    talk: ["뜨거운 용암이 흐를 때 겉은 먼저 식어 굳고, 안쪽 용암은 계속 흘러 빠져나가요. 그 빈 자리가 동굴이 된 거예요.", "동굴 안에는 용암이 떨어져 쌓인 커다란 「용암석주」가 있어요. 세계에서 손꼽히게 큰 크기래요.", "굴 안은 한여름에도 서늘해요. 겉옷을 챙겨야 해요!"]
  }), Qn("bija", "비자림", 126.807, 33.489, {
    at: {
      x: 132,
      z: -74
    },
    npc: {
      name: "숲 해설사",
      role: "guide",
      look: "ranger"
    },
    desc: "오래된 비자나무 2,800여 그루가 모여 사는 숲이에요. 수백 년 된 나무들이 많아 「천년의 숲」이라고 불러요.",
    talk: ["비자나무 잎은 한자 「非(비)」 자처럼 양쪽으로 갈라져 나서 비자나무라는 이름이 붙었대요.", "숲길 바닥의 붉은 흙은 「송이」라는 화산 돌가루예요. 밟으면 사각사각 소리가 나요.", "숲에서는 천천히 걸으면서 나무 냄새를 맡아 봐요. 마음이 편안해져요."]
  }), Qn("hado", "하도 해녀의 집", 126.885, 33.517, {
    at: {
      x: 176,
      z: -90
    },
    npc: {
      name: "해녀 순덕 삼촌",
      role: "haenyeo",
      look: "haenyeo"
    },
    doneTalk: ["소라를 세 개나 찾았수다? 고맙수다! 이제 진짜 해녀 같아요.", "해녀들은 바다를 「바당 밭」이라고 불러요. 아끼고 가꿔야 계속 먹을 걸 내어 준대요.", "선물로 준 오리발을 신으면 바다에서 훨씬 빨리 헤엄칠 수 있어요. 숨비소리 한번 내 볼까요? 호오이~"],
    mission: "haenyeo",
    desc: "해녀는 산소통 없이 숨을 참고 바다에 들어가 소라·전복·성게를 캐는 사람이에요. 제주 해녀 문화는 2016년 유네스코 인류무형문화유산이 되었어요.",
    talk: ["물질하러 갈 참이우다! 「물질」은 해녀가 바다에서 일하는 걸 말해요.", "물 위로 올라와 참았던 숨을 「호오이~」 하고 내쉬는 소리를 「숨비소리」라고 해요.", "주황색 동그란 건 「테왁」이에요. 물에 띄워 놓고 쉬기도 하고 잡은 걸 망사리에 담아요.", "미션! 바다에 들어가서 반짝이는 소라 3개를 주워 와 봐요. 욕심내지 않고 필요한 만큼만 캐는 게 해녀의 약속이에요."]
  }), Qn("udo", "우도", 126.952, 33.506, {
    at: {
      x: 238,
      z: -92
    },
    npc: {
      name: "우도 삼촌",
      role: "local",
      look: "local"
    },
    desc: "소가 누워 있는 모양이라서 우도(牛島, 소섬)라고 불러요. 땅콩이 유명하고, 등대에서 바라보는 바다가 멋져요.",
    talk: ["배 타고 잘 왔수다! 우도는 섬 속의 섬이에요.", "우도 땅콩은 알이 작고 고소해요. 땅콩 아이스크림도 꼭 먹어 봐요.", "하얀 등대는 밤바다 배들에게 길을 알려 줘요."]
  }), Qn("seongsan", "성산일출봉", 126.942, 33.458, {
    at: {
      x: 207,
      z: -30
    },
    tp: {
      x: 205,
      z: -26
    },
    npc: {
      name: "해설사 해돋이",
      role: "guide",
      look: "guide"
    },
    doneTalk: ["꼭대기까지 다녀왔군요! 분화구 봤어요? 왕관처럼 둥글지요?", "분화구 안은 옛날에 밭으로도 썼고, 지금은 억새 같은 풀과 들짐승의 보금자리가 됐어요.", "해돋이 풍선은 기념이에요. 새해 첫날 해 뜨는 모습을 떠올리며 들고 다녀요!"],
    mission: "sunrise",
    desc: "약 5천 년 전 얕은 바닷속에서 화산이 터져 만들어진 응회구예요. 높이 180 m, 꼭대기에 지름 약 600 m의 커다란 분화구가 있고, 해돋이 명소로 유명해요. 세계자연유산이에요.",
    talk: ["뜨거운 마그마가 차가운 바닷물을 만나 「펑!」 하고 터지면서 화산재가 쌓여 이 봉우리가 됐어요.", "꼭대기 분화구는 왕관처럼 둥글게 바위가 둘러싸고 있어요. 새해 첫날 해돋이를 보러 많은 사람들이 와요.", "미션! 계단을 따라 꼭대기 분화구까지 올라가 봐요."]
  }), Qn("seongeup", "성읍민속마을", 126.8, 33.389, {
    at: {
      x: 122,
      z: -4
    },
    npc: {
      name: "돌쇠 삼촌",
      role: "local",
      look: "local"
    },
    doneTalk: ["흑돼지들이 좋아서 꿀꿀거렸어요. 살살 쓰다듬어 줘서 고맙수다!", "제주 흑돼지는 털이 까맣고 몸집이 작아요. 옛날부터 제주 사람들과 함께 살아 온 귀한 돼지예요.", "흑돼지 인형은 잘 챙겼지요? 가방(I)에서 볼 수 있어요."],
    mission: "pig",
    desc: "조선 시대 정의현의 마을 모습이 남아 있는 민속마을이에요. 돌담과 초가집, 정낭, 돗통시를 볼 수 있어요.",
    talk: ["제주 초가집 지붕은 바람에 날아가지 않게 줄을 그물처럼 엮어 꽁꽁 묶었어요.", "집 앞에 나무막대 세 개 걸린 거 보이지요? 「정낭」이에요. 막대가 다 걸려 있으면 「멀리 나갔어요」, 다 내려져 있으면 「집에 있어요」라는 뜻이에요.", "「돗통시」는 옛날 화장실 겸 돼지우리예요. 거기서 제주 흑돼지를 키웠어요.", "미션! 돗통시에 있는 흑돼지 3마리를 찾아 쓰다듬어 줘요. 살살요!"]
  }), Qn("ranch", "가시리 조랑말 목장", 126.735, 33.36, {
    at: {
      x: 86,
      z: 20
    },
    npc: {
      name: "말테우리 삼촌",
      role: "local",
      look: "rancher"
    },
    doneTalk: ["말을 정말 잘 타네요! 이제 말테우리 해도 되겠수다.", "제주마는 오래 걸어도 쉽게 지치지 않아서 옛날엔 짐도 나르고 밭도 갈았어요.", "길에서 다른 탈것(멧돼지, 양, 자전거)을 만나도 E를 눌러 타 볼 수 있어요!"],
    mission: "horse",
    desc: "제주마(조랑말)는 키는 작지만 튼튼하고 오래 달려요. 천연기념물이에요. 제주는 옛날부터 말을 많이 키웠어요.",
    talk: ["「말테우리」는 제주말로 말 돌보는 사람이에요.", "「사람은 나면 서울로 보내고, 말은 나면 제주로 보내라」는 옛말이 있을 만큼 제주는 말의 고장이었어요.", "미션! 조랑말 옆에서 E를 눌러 올라타고, 목장의 깃발 3개를 지나가 봐요. 내릴 때도 E!"]
  }), Qn("pyoseon", "표선해수욕장", 126.84, 33.325, {
    at: {
      x: 146,
      z: 40
    },
    npc: null,
    desc: "물이 빠지면 둥글고 넓은 하얀 모래밭이 드러나는 해수욕장이에요."
  }), Qn("gyul", "효돈 감귤밭", 126.62, 33.26, {
    at: {
      x: 26,
      z: 72
    },
    npc: {
      name: "농부 귤순이",
      role: "local",
      look: "farmer"
    },
    doneTalk: ["귤 따느라 수고했수다! 하나 까서 먹어 봐요, 새콤달콤!", "귤은 늦가을부터 겨울까지 따요. 상자에 담아 바다 건너 육지로도 보낸답니다.", "귤 목걸이 잘 어울려요! 가방에서 다른 코스튬으로 바꿀 수도 있어요."],
    mission: "gyul",
    desc: "서귀포는 따뜻해서 감귤이 잘 자라요. 밭 둘레의 돌담과 키 큰 삼나무가 거센 바닷바람을 막아 줘요.",
    talk: ["귤 따러 왔수꽈? 겨울이 되면 밭이 온통 주황색이 돼요.", "삼나무를 줄지어 심은 건 「방풍림」이에요. 바람을 막아서 귤나무가 다치지 않게 지켜 줘요.", "미션! 반짝이는 귤 5개를 따 봐요. 가위로 꼭지를 짧게 자르는 게 요령이에요."]
  }), Qn("jeongbang", "정방폭포·천지연폭포", 126.572, 33.245, {
    at: {
      x: 7,
      z: 90
    },
    npc: {
      name: "해설사 물빛",
      role: "guide",
      look: "guide"
    },
    desc: "정방폭포는 물줄기가 바다로 바로 떨어지는 폭포로 유명해요. 바로 옆 천지연폭포는 높이 22 m로, 숲 속 골짜기로 떨어져요.",
    talk: ["절벽 위에서 물이 바다로 곧장 떨어지는 폭포는 아주 드물어요. 시원한 소리를 들어 봐요!", "천지연은 「하늘과 땅이 만나는 연못」이라는 뜻이에요.", "폭포 앞 바위들도 모두 화산 돌이에요. 제주는 어디를 봐도 화산 이야기가 숨어 있어요."]
  }), Qn("jusang", "중문 대포 주상절리대", 126.425, 33.238, {
    at: {
      x: -78,
      z: 92
    },
    npc: {
      name: "해설사 기둥",
      role: "guide",
      look: "guide"
    },
    desc: "육각형 돌기둥이 줄지어 서 있는 해안이에요. 뜨거운 용암이 바닷물을 만나 빨리 식으면서 거북등처럼 갈라져 생겼어요.",
    talk: ["진흙이 마르면 바닥이 쩍쩍 갈라지지요? 용암도 식으면서 줄어들어 육각형으로 갈라졌어요.", "그래서 위에서 보면 벌집처럼, 옆에서 보면 연필을 세워 놓은 것처럼 보여요."]
  }), Qn("sanbang", "산방산", 126.314, 33.239, {
    at: {
      x: -126,
      z: 78
    },
    npc: {
      name: "설문대 이야기꾼",
      role: "local",
      look: "granny"
    },
    desc: "종을 엎어 놓은 모양의 산이에요(높이 395 m). 산 중턱 동굴에 절(산방굴사)이 있어요.",
    talk: ["옛날에 한 사냥꾼이 한라산에서 사슴을 쏘다가 그만 하늘 옥황상제의 엉덩이를 건드렸대요.", "화가 난 옥황상제가 한라산 꼭대기를 쑥 뽑아 던졌는데, 그게 떨어진 곳이 산방산이고, 뽑힌 자리가 백록담이 됐대요.", "그래서 산방산을 백록담에 거꾸로 넣으면 꼭 맞는다는 이야기가 있어요. 재밌지요?"]
  }), Qn("osulloc", "오설록 녹차밭", 126.289, 33.306, {
    at: {
      x: -142,
      z: 46
    },
    npc: {
      name: "차밭 언니",
      role: "local",
      look: "farmer"
    },
    desc: "넓은 들판에 녹차나무가 줄지어 자라는 차밭이에요. 녹차 아이스크림이 인기예요.",
    talk: ["제주는 비가 넉넉하고 화산 흙이 물이 잘 빠져서 차나무가 잘 자라요.", "봄에 나온 여린 잎을 따서 덖고 말리면 녹차가 돼요."]
  }), Qn("hyeopjae", "협재해수욕장", 126.24, 33.394, {
    at: {
      x: -172,
      z: -4
    },
    npc: {
      name: "안전요원 비양",
      role: "guide",
      look: "lifeguard"
    },
    desc: "하얀 모래와 맑은 에메랄드 바다, 그리고 바다 건너 동그란 비양도가 보이는 해수욕장이에요.",
    talk: ["바다 건너 작은 섬이 비양도예요. 「날아온 섬」이라는 전설이 있어요.", "모래에 조개껍데기 가루가 섞여서 이렇게 하얗게 반짝여요."]
  })],
  y3 = {
    airport: "제주국제공항",
    yongduam: "용두암",
    city: "동문재래시장",
    halla: "한라산",
    hamdeok: "함덕해수욕장",
    manjang: "만장굴",
    bija: "비자림",
    hado: "하도 해녀",
    udo: "우도",
    seongsan: "성산일출봉",
    seongeup: "성읍민속마을",
    ranch: "가시리 조랑말",
    pyoseon: "표선해수욕장",
    gyul: "효돈 감귤",
    jeongbang: "정방폭포",
    jusang: "대포 주상절리",
    sanbang: "산방산",
    osulloc: "오설록",
    hyeopjae: "협재해수욕장"
  };
for (let i of SPOTS) i.photo = "https://www.visitjeju.net/kr/search?q=" + encodeURIComponent(y3[i.id] || i.name);
var ROUTE = ["airport", "yongduam", "city", "hamdeok", "manjang", "bija", "hado", "udo", "seongsan", "seongeup", "ranch", "pyoseon", "gyul", "jeongbang", "jusang", "sanbang", "osulloc", "hyeopjae", "halla"],
  SPOT = Object.fromEntries(SPOTS.map(i => [i.id, i])),
  Zv = [{
    x: -100,
    z: -52,
    mission: true
  }, {
    x: 126,
    z: 4,
    mission: true
  }, {
    x: -30,
    z: -80,
    mission: true
  }, {
    x: 208,
    z: -30,
    mission: true
  }, {
    x: -70,
    z: 88,
    mission: true
  }, {
    x: -91,
    z: -44
  }],
  _s = [{
    type: "pension",
    x: 6,
    z: -72,
    name: "귤빛 펜션",
    roof: "orange"
  }, {
    type: "cafe",
    x: -2,
    z: -86,
    name: "탑동 바당 카페"
  }, {
    type: "villa",
    x: 18,
    z: -64,
    name: "하늘 스테이",
    sub: "ROOFTOP STAY"
  }, {
    type: "pension",
    x: 44,
    z: -88,
    name: "함덕 펜션",
    roof: "blue"
  }, {
    type: "cafe",
    x: 76,
    z: -92,
    name: "함덕 바당 카페"
  }, {
    type: "pension",
    x: -174,
    z: -22,
    name: "협재 펜션",
    roof: "dark"
  }, {
    type: "cafe",
    x: -176,
    z: 10,
    name: "비양도 뷰 카페"
  }, {
    type: "hotel",
    x: -46,
    z: 82,
    name: "함께 리조트 제주",
    sub: "JEJU RESORT & SPA",
    alts: [[-30, 90], [-62, 88], [150, 18], [60, -84], [-150, -12], [-160, 40]]
  }, {
    type: "villa",
    x: 138,
    z: 30,
    name: "표선 바다 스테이",
    sub: "OCEAN STAY"
  }, {
    type: "villa",
    x: 196,
    z: -14,
    name: "일출 스테이",
    sub: "SUNRISE STAY"
  }, {
    type: "cafe",
    x: 234,
    z: -86,
    name: "우도 땅콩 카페"
  }, {
    type: "villa",
    x: -139,
    z: -47,
    name: "애월 스테이",
    sub: "AEWOL STAY",
    nearAirport: true,
    back: true,
    near: 12,
    fixedYaw: Math.PI
  }, {
    type: "pension",
    x: 160,
    z: -80,
    name: "해녀 마을 펜션",
    roof: "blue"
  }, {
    type: "cafe",
    x: 110,
    z: 56,
    name: "남원 큰엉 카페"
  }];
var Vt = 320;
function Kv(i, e, t, n, s, r) {
  let o = s - t,
    a = r - n,
    l = tp(((i - t) * o + (e - n) * a) / (o * o + a * a), 0, 1);
  return Math.hypot(i - t - o * l, e - n - a * l);
}
function Zu(i, e) {
  let t = 1e9,
    n = false,
    s = Yu.length;
  for (let r = 0, o = s - 1; r < s; o = r++) {
    let [a, l] = Yu[r],
      [c, h] = Yu[o];
    t = Math.min(t, Kv(i, e, a, l, c, h)), l > e != h > e && i < (c - a) * (e - l) / (h - l) + a && (n = !n);
  }
  return n ? t : -t;
}
function jv(i, e, t, n = "r") {
  let s = 0;
  for (let r of i) {
    let o = Math.hypot(e - r.x, t - r.z);
    s = Math.max(s, 1 - At(r[n] * 0.55, r[n], o));
  }
  return s;
}
function ip(i, e) {
  return jv(rr$o, i, e);
}
function v3(i, e) {
  let t = 0;
  for (let n of $v) t = Math.max(t, At(n.x0 - 8, n.x0 + 6, i) * (1 - At(n.x1 - 6, n.x1 + 8, i)) * At(n.z - 40, n.z - 15, e));
  return t * (1 - jv(rr$o, i, e));
}
function M3(i, e, t, n, s, r, o) {
  let a = Math.hypot(i - t, e - n) / s;
  if (a > 1.25) return -1e9;
  let l = r * (1 - At(0.1, 1.15, a)) ** 1.2;
  return o > 0 && (l -= o * (1 - At(0, 0.42, a))), l;
}
var E3 = Qv;
function Qv(i, e) {
  let t = Zu(i, e) + vo(i * 0.035, e * 0.035, 3) * 5,
    n = ip(i, e),
    s = v3(i, e),
    r;
  if (t >= 0) {
    let l = 3.2 * At(-2, 12, t) - 0.5 + (ep(i * 0.2, e * 0.2, 2) - 0.5) * 1.4 * (1 - At(0, 8, t)),
      c = 0.9 * At(0, 5, t) + 1.3 * At(14, 36, t),
      h = 10 * At(-1, 3.5, t) + 1,
      f = Aa(l, c, n);
    f = Aa(f, h, s);
    let u = (i - Kt.x) / 205,
      d = (e - Kt.z) / 110,
      p = Math.sqrt(u * u + d * d),
      x = p < 0.12 ? 0.06 * (p / 0.12) * (p / 0.12) : p - 0.06,
      m = Kt.h * Math.pow(Math.max(0, 1 - x), 2.6) + 3 * Math.pow(Math.max(0, 1 - x * 0.8), 2),
      g = At(0, 55, t),
      y = 0.3 + 0.7 * At(0.25, 0.6, 1 - x);
    r = f + m * g + (vo(i * 0.02, e * 0.02, 4) * 1.6 + (ep(i * 0.05, e * 0.05, 3) - 0.45) * 1.1) * g * y;
    let v = Math.hypot(i - Kt.x, e - Kt.z);
    {
      let E = Math.min(1, v / 11);
      r -= 9 * (1 - E * E) * (1 - At(10, 12, v));
      let _ = Math.atan2(e - Kt.z, i - Kt.x),
        w = 1 + 0.18 * Math.sin(_ * 5 + 1.3) + 0.08 * Math.sin(_ * 11) + 0.25 * Math.max(0, Math.cos(_ - Math.PI));
      r += 6.5 * w * At(7, 10.5, v) * (1 - At(11.5, 19, v));
    }
  } else {
    let l = -t,
      c = -0.9 - 5.5 * At(0, 9, l) - 14 * At(9, 40, l),
      h = -0.3 - 2.2 * At(0, 45, l) - 15 * At(45, 95, l),
      f = -2.5 - 15 * At(5, 45, l);
    r = Aa(Aa(c, h, n), f, s) + vo(i * 0.05, e * 0.05, 3) * 0.6;
  }
  for (let l of np) {
    let c = M3(i, e, l.x, l.z, l.r, l.h, l.c);
    c > -1e8 && (r = Math.max(r, r + c * At(-6, 4, t)));
  }
  {
    let l = Math.hypot(i - Es.x, e - Es.z) / Es.r;
    l < 1.3 && (r = Math.max(r, r * 0.3 + Es.h * Math.pow(Math.max(0, 1 - l * l), 0.55) + vo(i * 0.3, e * 0.3, 2) * 1.5));
  }
  {
    let l = Math.hypot(i - wn.x, e - wn.z),
      c = wn.r;
    if (l < c * 1.8) {
      let h = Math.atan2(e - wn.z, i - wn.x),
        f = c * (1 + 0.05 * Math.sin(h * 7 + 1) + 0.03 * Math.sin(h * 13)),
        u = wn.h * (1 - At(f * 0.78, f * 1.02, l));
      u -= 3.2 * (1 - At(wn.crater * 0.2, wn.crater * 1.15, l)), u += (ep(h * 4 + 9, 3.1, 2) - 0.5) * 1.6 * At(wn.crater * 1.1, f * 0.85, l) * (1 - At(f * 0.85, f, l));
      let d = Math.atan2(-36 - wn.z, 226 - wn.x),
        p = Math.cos(h - d),
        x = wn.h * Math.max(0, Math.min(1, (c * 1.75 - l) / (c * 1.75 - f * 0.8))) * At(0.86, 0.97, p);
      u = Math.max(u, x), r = Math.max(r, u - 1);
    }
  }
  {
    let l = eM,
      c = 1e9,
      h = 0;
    for (let f = 0; f < l.length - 1; f++) {
      let [u, d, p] = l[f],
        [x, m, g] = l[f + 1],
        y = x - u,
        v = m - d,
        E = y * y + v * v,
        _ = Math.max(0, Math.min(1, ((i - u) * y + (e - d) * v) / E)),
        w = Math.hypot(i - u - y * _, e - d - v * _);
      w < c && (c = w, h = p + (g - p) * _);
    }
    if (c < 10) {
      let f = 1 - At(3.5, 10, c);
      r = r + (h - r) * f;
    }
  }
  {
    let l = fc,
      c = Math.abs(i - l.x);
    if (c < l.hw + 13 && e > l.zB - 13 && e < l.zM) {
      let h = Math.max(c - l.hw, l.zB - e, 0),
        f = (1 - At(3.5, 11, h)) * (1 - At(l.zM - 9, l.zM - 3, e));
      r = Math.max(r, r + (11.5 - r) * f);
    }
    if (c < l.hw + 3 && e > l.zB - 3 && e < l.zM + 6) {
      let h = Math.max(0, Math.min(1, (e - l.zB) / (l.zM - l.zB))),
        f = l.f0 + (l.f1 - l.f0) * h,
        u = (1 - At(l.hw - 1.4, l.hw + 0.6, c)) * At(l.zB - 1.2, l.zB + 0.6, e) * (1 - At(l.zM + 1, l.zM + 5, e));
      r = r + (f - r) * u;
      let d = Math.max(c / 4.2, Math.abs(e - (l.zB + 3.2)) / 2.8);
      r -= 1.1 * (1 - At(0.7, 1, d)) * u;
    }
  }
  {
    let l = Math.hypot(i - pc.x, e - pc.z) / pc.r;
    l < 1.2 && (r = Math.max(r, r + pc.h * Math.pow(Math.max(0, 1 - l * l), 1.3)));
  }
  {
    let l = So.x,
      c = So.z0,
      h = So.z1,
      f = Math.max(0, Math.min(1, (e - c) / (h - c))),
      u = Math.hypot(i - l, e - (c + (h - c) * f));
    if (u < 9) {
      let d = So.h - f * 1.5;
      r = Math.max(r, d * (1 - At(1.6, 3, u)) - (e > c + 2 ? 4 * At(3, 6, u) : 99));
    }
  }
  {
    let l = (i - ei.x) / ei.rx,
      c = (e - ei.z) / ei.rz,
      h = Math.sqrt(l * l + c * c) + vo(i * 0.08, e * 0.08, 2) * 0.12,
      f = 3.2 * (1 - At(0.7, 1, h)) - 3.5 * At(1, 1.6, h) + 4 * Math.max(0, 1 - Math.hypot(i - ei.x, e - (ei.z + 7)) / 6);
    h < 1.7 && (r = Math.max(r, f));
  }
  {
    let l = Math.hypot(i - Mo.x, e - Mo.z) / Mo.r;
    l < 1.7 && (r = Math.max(r, Mo.h * (1 - At(0.2, 1, l)) - 3.5 * At(1, 1.6, l) + 0.2));
  }
  let o = AIRPORT,
    a = At(o.x0 - 14, o.x0, i) * (1 - At(o.x1, o.x1 + 18, i)) * At(o.z0 - 6, o.z0, e) * (1 - At(o.z1 + 14, o.z1 + 40, e));
  a > 0 && (r = Aa(r, o.h, a));
  for (let [l, c, h] of [["seongeup", 22, 1], ["ranch", 30, 1], ["gyul", 16, 1], ["osulloc", 20, 0.8], ["city", 16, 1], ["hado", 8, 0.7]]) {
    let f = SPOT[l],
      u = (1 - At(c * 0.6, c, Math.hypot(i - f.x, e - f.z))) * h;
    u > 0 && kg[l] != null && (r = Aa(r, kg[l], u));
  }
  return r;
}
var kg = {},
  qA = fc.x + fc.hw - 2,
  eM = [[29.8, 79.4, 2.9], [24, 92, 2.7], [14, 96.5, 1.9], [4, 96.5, 1.3], [-8, 97, 2.6], [-20, 96, 5], [-32, 92.5, 8], [-45, 89.5, 10.6], [-59, 88.7, 11.3]],
  pc = {
    x: 113.5,
    z: -102.5,
    r: 12,
    h: 5.5
  },
  So = {
    x: -76,
    z0: 96,
    z1: 112,
    h: 8
  };
function tM(i) {
  for (let e of i) {
    let t = 0,
      n = 0;
    for (let h = 0; h < 16; h++) {
      let f = (h % 2 ? 0.4 : 0.8) * e.r,
        u = h * 0.7;
      t += _o(e.x + Math.cos(u) * f, e.z + Math.sin(u) * f), n++;
    }
    let s = Math.max(t / n, 1.8),
      r = e.r + 7,
      o = Math.max(0, Math.floor((e.x - r + Vt) / Ns)),
      a = Math.min(Ki - 1, Math.ceil((e.x + r + Vt) / Ns)),
      l = Math.max(0, Math.floor((e.z - r + Vt) / Ns)),
      c = Math.min(Ki - 1, Math.ceil((e.z + r + Vt) / Ns));
    for (let h = l; h <= c; h++) for (let f = o; f <= a; f++) {
      let u = -Vt + f * Ns,
        d = -Vt + h * Ns,
        p = Math.hypot(u - e.x, d - e.z),
        x = 1 - At(e.r, r, p);
      if (x <= 0) continue;
      let m = h * Ki + f;
      wo[m] = wo[m] + (s - wo[m]) * x;
    }
  }
}
function nM(i, e) {
  let n = Zu(i + 3, e) - Zu(i - 3, e),
    s = Zu(i, e + 3) - Zu(i, e - 3);
  return Math.atan2(-n, -s);
}
var Ns = 1,
  Ki = Vt * 2 / Ns + 1,
  wo = new Float32Array(Ki * Ki);
function iM() {
  for (let i of ["seongeup", "ranch", "gyul", "osulloc", "city", "hado"]) {
    let e = SPOT[i],
      t = 0;
    for (let n = 0; n < 8; n++) t += Qv(e.x + Math.cos(n) * 6, e.z + Math.sin(n) * 6) / 8;
    kg[i] = Math.max(t, 2.4);
  }
  for (let i = 0; i < Ki; i++) {
    let e = -Vt + i * Ns;
    for (let t = 0; t < Ki; t++) wo[i * Ki + t] = E3(-Vt + t * Ns, e);
  }
}
function _o(i, e) {
  if (Math.abs(i) > Vt || Math.abs(e) > Vt) return -20;
  let t = tp((i + Vt) / Ns, 0, Ki - 1.001),
    n = tp((e + Vt) / Ns, 0, Ki - 1.001),
    s = Math.floor(t),
    r = Math.floor(n),
    o = t - s,
    a = n - r,
    l = wo[r * Ki + s],
    c = wo[r * Ki + s + 1],
    h = wo[(r + 1) * Ki + s],
    f = wo[(r + 1) * Ki + s + 1];
  return (l * (1 - o) + c * o) * (1 - a) + (h * (1 - o) + f * o) * a;
}
var Eo = 0,
  Jv = 0;
function sM(i) {
  Jv = Math.round(Vt * 2 / i), Eo = Vt * 2 / Jv;
}
function heightAt(i, e) {
  if (!Eo || Math.abs(i) >= Vt || Math.abs(e) >= Vt) return _o(i, e);
  let t = (i + Vt) / Eo,
    n = (e + Vt) / Eo,
    s = Math.floor(t),
    r = Math.floor(n),
    o = t - s,
    a = n - r,
    l = -Vt + s * Eo,
    c = -Vt + r * Eo,
    h = l + Eo,
    f = c + Eo,
    u = _o(l, c),
    d = _o(l, f),
    p = _o(h, f),
    x = _o(h, c);
  return o + a <= 1 ? u + (x - u) * o + (d - u) * a : p + (d - p) * (1 - o) + (x - p) * (1 - a);
}
function sp(i, e) {
  return Math.hypot(heightAt(i + 1.5, e) - heightAt(i - 1.5, e), heightAt(i, e + 1.5) - heightAt(i, e - 1.5)) / (2 * 1.5);
}
var Fr = Yu.map(([i, e]) => {
  let s = 10 - i,
    r = 0 - e,
    o = Math.hypot(s, r);
  return [i + s / o * 13, e + r / o * 13];
});
{
  let i = Fr.findIndex(([t, n]) => Math.hypot(t - 29.8, n - 79.4) < 3),
    e = Fr.findIndex(([t, n]) => Math.hypot(t + 59, n - 88.7) < 3);
  i >= 0 && e > i && Fr.splice(i + 1, e - i - 1, ...eM.slice(1, -1).map(([t, n]) => [t, n]));
}
var rM = [{
  w: 3.4,
  pts: [...Fr, Fr[0]]
}, ...Yv];
function ti(i, e) {
  let t = 1e9;
  for (let n of rM) for (let s = 0; s < n.pts.length - 1; s++) {
    let [r, o] = n.pts[s],
      [a, l] = n.pts[s + 1];
    t = Math.min(t, Kv(i, e, r, o, a, l) - n.w * 0.5);
  }
  return t;
}
function oM(i = 512) {
  let e = new Uint16Array(i * i);
  for (let n = 0; n < i; n++) for (let s = 0; s < i; s++) {
    let r = -Vt + (s + 0.5) / i * Vt * 2,
      o = -Vt + (n + 0.5) / i * Vt * 2;
    e[n * i + s] = Pl.toHalfFloat(heightAt(r, o));
  }
  let t = new fi(e, i, i, ba, kn);
  return t.minFilter = t.magFilter = En, t.needsUpdate = true, t;
}
function aM(i = 2048) {
  let e = document.createElement("canvas");
  e.width = e.height = i;
  let t = e.getContext("2d");
  t.fillStyle = "#000", t.fillRect(0, 0, i, i);
  let n = i / (Vt * 2),
    s = (a, l) => [(a + Vt) * n, (l + Vt) * n];
  t.lineCap = t.lineJoin = "round", t.globalCompositeOperation = "lighter", t.filter = "blur(1px)";
  for (let a of rM) t.strokeStyle = "rgb(255,0,0)", t.lineWidth = a.w * n, t.beginPath(), a.pts.forEach(([l, c], h) => {
    let [f, u] = s(l, c);
    h ? t.lineTo(f, u) : t.moveTo(f, u);
  }), t.stroke();
  t.filter = "blur(5px)", t.fillStyle = "rgb(0,255,0)";
  let r = (a, l, c, h, f = 0) => {
    let [u, d] = s(a, l);
    t.beginPath(), t.ellipse(u, d, c * n, h * n, f, 0, Math.PI * 2), t.fill();
  };
  r(SPOT.seongeup.x, SPOT.seongeup.z, 16, 13), r(SPOT.city.x, SPOT.city.z, 13, 9), r(-84, -50, 16, 7), r(SPOT.hado.x, SPOT.hado.z, 6, 4), t.filter = "blur(10px)", t.fillStyle = "rgb(0,0,255)";
  for (let a of rr$o) {
    let [l, c] = s(a.x, a.z);
    t.beginPath(), t.arc(l, c, a.r * 1.05 * n, 0, Math.PI * 2), t.fill();
  }
  {
    let [a, l] = s(ei.x - 2, ei.z - 9);
    t.beginPath(), t.arc(a, l, 6 * n, 0, Math.PI * 2), t.fill();
  }
  let o = new CanvasTex(e);
  return o.colorSpace = ai, o.flipY = false, o;
}
function lM(i = 640) {
  let e = document.createElement("canvas");
  e.width = e.height = i;
  let t = e.getContext("2d"),
    n = t.createImageData(i, i),
    s = -260,
    r = 270,
    o = -150,
    a = 150;
  e.height = Math.round(i * (a - o) / (r - s));
  let l = e.height,
    c = t.createImageData(i, l);
  for (let h = 0; h < l; h++) for (let f = 0; f < i; f++) {
    let u = s + (f + 0.5) / i * (r - s),
      d = o + (h + 0.5) / l * (a - o),
      p = heightAt(u, d),
      x,
      m,
      g;
    if (p < 0) {
      let v = Math.min(1, -p / 12);
      x = 40 + 80 * (1 - v), m = 150 + 70 * (1 - v), g = 200 + 30 * (1 - v);
    } else if (p < 2.5 && ip(u, d) > 0.3) x = 238, m = 228, g = 200;else {
      let v = Math.min(1, p / 80);
      x = 120 - 50 * v + (p > 60 ? 60 : 0), m = 170 - 60 * v + (p > 60 ? 30 : 0), g = 90 - 30 * v + (p > 60 ? 50 : 0);
    }
    p > 0 && ti(u, d) < 0.6 && (x = 235, m = 225, g = 200);
    let y = (h * i + f) * 4;
    c.data[y] = x, c.data[y + 1] = m, c.data[y + 2] = g, c.data[y + 3] = 255;
  }
  return t.putImageData(c, 0, 0), {
    canvas: e,
    X0: s,
    X1: r,
    Z0: o,
    Z1: a
  };
}
var Gg = mn.degToRad(31),
  cM = mn.degToRad(248),
  mc = new Vec3(Math.sin(cM) * Math.cos(Gg), Math.sin(Gg), -Math.cos(cM) * Math.cos(Gg)).normalize(),
  skyU = {
    uSunDir: {
      value: mc.clone()
    },
    uSunColor: {
      value: new Color(1, 0.86, 0.68).multiplyScalar(1)
    },
    uZenith: {
      value: new Color(0.028, 0.115, 0.52).multiplyScalar(1.5)
    },
    uHorizon: {
      value: new Color(0.42, 0.6, 0.88).multiplyScalar(1.3)
    },
    uTime: {
      value: 0
    },
    uCloudCover: {
      value: 0.33
    }
  },
  Ju = `
float hash12( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }
float vnoise( vec2 p ) {
  vec2 i = floor( p ), f = fract( p );
  vec2 u = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( hash12( i ), hash12( i + vec2( 1.0, 0.0 ) ), u.x ), mix( hash12( i + vec2( 0.0, 1.0 ) ), hash12( i + vec2( 1.0, 1.0 ) ), u.x ), u.y );
}
float fbm4( vec2 p ) { float s = 0.0, a = 0.5; for ( int i = 0; i < 4; i ++ ) { s += a * vnoise( p ); p = p * 2.03 + vec2( 17.1, 9.3 ); a *= 0.5; } return s / 0.9375; }
float fbm6( vec2 p ) { float s = 0.0, a = 0.5; for ( int i = 0; i < 6; i ++ ) { s += a * vnoise( p ); p = mat2( 1.6, 1.2, - 1.2, 1.6 ) * p + vec2( 3.1, 7.7 ); a *= 0.5; } return s / 0.984; }
`,
  Wg = `
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform float uTime;
uniform float uCloudCover;
// 맑은 하늘의 빛 (구름·해 원반 제외). 해 쪽으로 갈수록 빛이 더해져 밝고 따뜻해진다.
vec3 skyBase( vec3 d ) {
  float y = d.y;
  float t = clamp( y, 0.0, 1.0 );
  vec3 col = mix( uHorizon, uZenith, pow( t, 0.42 ) );
  col = mix( col, uHorizon * vec3( 0.86, 0.9, 0.95 ), smoothstep( 0.0, - 0.25, y ) );
  float mu = max( dot( d, uSunDir ), 0.0 );
  col += uSunColor * ( 0.025 * pow( mu, 3.0 ) + 0.12 * pow( mu, 22.0 ) + 1.2 * pow( mu, 260.0 ) );
  col += vec3( 1.0, 0.97, 0.92 ) * 0.16 * exp( - abs( y ) * 18.0 );
  return col;
}
`,
  Vg = `
varying vec3 vDir;
${Ju}
${Wg}
float cloudField( vec2 p ) {
  p += vec2( uTime * 0.006, 0.0 );
  float base = fbm4( p * 0.32 + vec2( 3.0, 1.0 ) );
  vec2 q = vec2( fbm4( p * 0.9 ), fbm4( p * 0.9 + vec2( 5.2, 1.3 ) ) );
  float det = fbm6( p * 1.5 + q * 0.8 );
  // 뭉게구름: 큰 덩어리 위에 몽글몽글한 잔무늬
  return base * 0.62 + ( 1.0 - abs( det * 2.0 - 1.0 ) ) * 0.22 + det * 0.18;
}
void main() {
  vec3 d = normalize( vDir );
  vec3 col = skyBase( d );
  float mu = dot( d, uSunDir );
  col += uSunColor * 60.0 * smoothstep( 0.99965, 0.99985, mu );
  if ( d.y > 0.0 ) {
    vec2 p = d.xz / ( d.y + 0.12 ) * 0.9;
    float f = cloudField( p );
    float cover = 1.0 - uCloudCover;
    float dens = smoothstep( cover, cover + 0.12, f );
    // 해 쪽으로 조금 옮겨 다시 재어 그늘을 만든다
    float f2 = cloudField( p + normalize( uSunDir.xz ) * 0.12 );
    float shade = smoothstep( cover - 0.02, cover + 0.3, f2 ) * 0.9 + ( 1.0 - smoothstep( cover, cover + 0.35, f ) ) * - 0.2;
    vec3 lit = uSunColor * 2.4 + uHorizon * 0.5;
    vec3 dark = uHorizon * 0.62 + uZenith * 0.25;
    vec3 ccol = mix( lit, dark, shade * 0.85 );
    // 해 둘레 구름 가장자리는 빛이 비친다
    ccol += uSunColor * pow( max( mu, 0.0 ), 10.0 ) * ( 1.0 - dens ) * 3.0;
    float fade = smoothstep( 0.0, 0.16, d.y );
    col = mix( col, ccol, dens * fade * 0.97 );
  }
  gl_FragColor = vec4( col, 1.0 );
}
`;
function hM(i, e, t = false) {
  let n = new xn({
      uniforms: skyU,
      vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        gl_Position = p.xyww;
      }`,
      fragmentShader: t ? Vg.replace(/vec2 q = vec2\( fbm4\( p \* 0\.9 \), fbm4\( p \* 0\.9 \+ vec2\( 5\.2, 1\.3 \) \) \);\s*float det = fbm6\( p \* 1\.5 \+ q \* 0\.8 \);/, "float det = fbm4( p * 1.5 );").replace("float f2 = cloudField( p + normalize( uSunDir.xz ) * 0.12 );", "float f2 = f + 0.06;") : Vg,
      side: On,
      depthWrite: false,
      depthTest: true,
      fog: false
    }),
    s = new Mesh(new SphereGeo(4e3, 48, 24), n);
  s.frustumCulled = false, s.renderOrder = -10, i.add(s);
  let r = new ya(new Color(1, 0.9, 0.76), 4.3);
  r.castShadow = true, r.shadow.bias = -4e-4, r.shadow.normalBias = 0.04, r.shadow.intensity = 0.38, i.add(r, r.target);
  let o = new ma(new Color(0.62, 0.78, 1), new Color(0.95, 0.88, 0.72), 0.95);
  i.add(o);
  let a = new Rr(),
    l = new Mesh(new SphereGeo(100, 48, 24), n.clone());
  l.material.fragmentShader = Vg.replace("col += uSunColor * 60.0", "col += uSunColor * 6.0"), l.material.uniforms = skyU, a.add(l);
  let c = new Mesh(new Ln(100, 32), new BasicMat({
    color: new Color(0.55, 0.52, 0.4)
  }));
  c.rotation.x = -Math.PI / 2, c.position.y = -8, a.add(c);
  let f = new Ra(e).fromScene(a, 0.02, 0.1, 500);
  i.environment = f.texture, i.environmentIntensity = 0.9;
  let u = 70;
  return {
    dome: s,
    sun: r,
    hemi: o,
    setShadow(d, p, x) {
      r.castShadow = x, u = p, r.shadow.mapSize.set(d, d);
      let m = r.shadow.camera;
      m.left = -p, m.right = p, m.top = p, m.bottom = -p, m.near = 1, m.far = 600, m.updateProjectionMatrix(), r.shadow.map && (r.shadow.map.dispose(), r.shadow.map = null);
    },
    update(d, p, x) {
      skyU.uTime.value = x, d.getWorldPosition(s.position);
      let m = u * 2 / r.shadow.mapSize.x,
        g = Math.round(p.x / m) * m,
        y = Math.round(p.z / m) * m;
      r.target.position.set(g, p.y, y), r.position.set(g + mc.x * 250, p.y + mc.y * 250, y + mc.z * 250);
    }
  };
}
function Xg(i) {
  let t = document.createElement("canvas");
  t.width = t.height = 1024;
  let n = t.getContext("2d"),
    s = i === "grass" ? 7 : i === "road" ? 13 : 29,
    r = () => (s = s * 16807 % 2147483647) / 2147483647;
  n.fillStyle = i === "grass" ? "rgb(95,95,95)" : i === "road" ? "rgb(150,150,150)" : "rgb(185,185,185)", n.fillRect(0, 0, 1024, 1024);
  let o = l => {
    for (let c of [-1024, 0, 1024]) for (let h of [-1024, 0, 1024]) n.save(), n.translate(c, h), l(), n.restore();
  };
  if (i === "grass") for (let l = 0; l < 42e3; l++) {
    let c = r() * 1024,
      h = r() * 1024,
      f = 6 + r() * 16,
      u = -Math.PI / 2 + (r() - 0.5) * 1.3,
      d = 110 + r() * 145 | 0;
    o(() => {
      n.strokeStyle = `rgb(${d},${d},${d})`, n.lineWidth = 1.2 + r() * 1.4, n.beginPath(), n.moveTo(c, h), n.lineTo(c + Math.cos(u) * f, h + Math.sin(u) * f), n.stroke();
    });
  } else if (i === "road") {
    for (let l = 0; l < 16e4; l++) {
      let c = r() * 1024,
        h = r() * 1024,
        f = 1 + r() * 2.4,
        u = 70 + r() * 185 | 0;
      n.fillStyle = `rgb(${u},${u},${u})`, n.fillRect(c, h, f, f);
    }
    for (let l = 0; l < 10; l++) {
      let c = r() * 1024,
        h = r() * 1024;
      n.strokeStyle = "rgba(90,90,90,.45)", n.lineWidth = 1.2, n.beginPath(), n.moveTo(c, h);
      for (let f = 0; f < 8; f++) c += (r() - 0.5) * 30, h += (r() - 0.5) * 30, n.lineTo(c, h);
      n.stroke();
    }
  } else for (let l = 0; l < 15e4; l++) {
    let c = r() * 1024,
      h = r() * 1024,
      f = 1 + r() * 1.8,
      u = 120 + r() * 135 | 0;
    n.fillStyle = `rgb(${u},${u},${u})`, n.fillRect(c, h, f, f);
  }
  let a = new CanvasTex(t);
  return a.wrapS = a.wrapT = Yn, a.anisotropy = 8, a.colorSpace = ai, a;
}
var Ku = {
  uMask: {
    value: null
  },
  uDetG: {
    value: null
  },
  uDetR: {
    value: null
  },
  uDetS: {
    value: null
  },
  uTime: skyU.uTime,
  uSunDirT: skyU.uSunDir
};
function uM(i, e, t = 1.5, n = false) {
  Ku.uMask.value = e, Ku.uDetG.value = Xg("grass"), Ku.uDetR.value = Xg("road"), Ku.uDetS.value = Xg("sand"), sM(t);
  let s = Math.round(Vt * 2 / t),
    r = new Zt(Vt * 2, Vt * 2, s, s);
  r.rotateX(-Math.PI / 2);
  let o = r.attributes.position;
  for (let h = 0; h < o.count; h++) o.setY(h, _o(o.getX(h), o.getZ(h)));
  r.computeVertexNormals(), r.computeBoundingSphere();
  let a = new StdMat({
    color: 16777215,
    roughness: 0.92,
    metalness: 0
  });
  a.onBeforeCompile = h => {
    Object.assign(h.uniforms, Ku), h.vertexShader = h.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vWorldT;
varying vec3 vNormT;`).replace("#include <worldpos_vertex>", `#include <worldpos_vertex>
        vWorldT = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
        vNormT = normalize( mat3( modelMatrix ) * objectNormal );`), h.fragmentShader = h.fragmentShader.replace("#include <common>", `#include <common>
        varying vec3 vWorldT;
        varying vec3 vNormT;
        uniform sampler2D uMask;
        uniform sampler2D uDetG;
        uniform sampler2D uDetR;
        uniform sampler2D uDetS;
        uniform float uTime;
        uniform vec3 uSunDirT;
        ${Ju}
        float wetAmt;
        float causticAmt;
        vec2 bumpW;`).replace("#include <color_fragment>", `#include <color_fragment>
        {
          vec2 p = vWorldT.xz;
          float h = vWorldT.y;
          float slope = 1.0 - clamp( vNormT.y, 0.0, 1.0 );
          float fadeD = ${n ? "0.45 * ( 1.0 - smoothstep( 3.0, 22.0, length( cameraPosition - vWorldT ) ) )" : "1.0 - smoothstep( 22.0, 95.0, length( cameraPosition - vWorldT ) )"};   // VR: 가까운 곳에만 약하게 (고개 돌릴 때 무늬가 떨리지 않게)
          float n1 = ${n ? "vnoise( p * 0.045 )" : "fbm4( p * 0.045 )"};
          float n2 = vnoise( p * 0.55 );
          float n3 = vnoise( p * 3.1 );
          float n4 = ${n ? "n3" : "vnoise( p * 11.0 )"};
          vec4 mk = texture2D( uMask, ( p + ${Vt.toFixed(1)} ) / ${(Vt * 2).toFixed(1)} );

          vec3 sandDry = vec3( 0.84, 0.77, 0.62 );
          vec3 sandWet = vec3( 0.50, 0.44, 0.33 );
          vec3 sandSea = vec3( 0.82, 0.78, 0.64 );
          vec3 basalt = vec3( 0.12, 0.115, 0.11 );
          vec3 grassLush = vec3( 0.15, 0.28, 0.05 );
          vec3 grassMid = vec3( 0.25, 0.36, 0.08 );
          vec3 grassDry = vec3( 0.46, 0.42, 0.18 );
          vec3 forest = vec3( 0.14, 0.21, 0.08 );
          vec3 alpine = vec3( 0.30, 0.31, 0.20 );
          vec3 rock = vec3( 0.20, 0.19, 0.18 );
          vec3 dirt = vec3( 0.42, 0.34, 0.26 );
          vec3 road = vec3( 0.24, 0.24, 0.25 );

          float beach = smoothstep( 0.25, 0.7, mk.b + ( n3 - 0.5 ) * 0.2 );
          vec3 grass = mix( grassMid, grassLush, smoothstep( 0.55, 0.35, n1 ) );
          grass = mix( grass, grassDry, smoothstep( 0.58, 0.78, n1 ) * 0.7 );
          grass *= 0.9 + 0.1 * n2 + 0.08 * n3 + 0.05 * n4;
          // 밭: 돌담으로 나뉜 조각보 (낮은 들판)
          vec2 fp = mat2( 0.96, 0.28, - 0.28, 0.96 ) * p / 13.0 + vec2( n1 * 0.7, n1 * 0.4 );
          vec2 cell = floor( fp ), fr = fract( fp );
          float ht = hash12( cell );
          vec3 field = ht < 0.3 ? vec3( 0.20, 0.33, 0.07 ) : ht < 0.5 ? vec3( 0.36, 0.25, 0.16 ) : ht < 0.62 ? vec3( 0.62, 0.55, 0.06 ) : ht < 0.8 ? vec3( 0.30, 0.40, 0.11 ) : vec3( 0.17, 0.24, 0.06 );
          field *= 0.88 + 0.2 * n3 + 0.08 * sin( ( fr.x + fr.y * 0.2 ) * 40.0 );
          float wallLine = 1.0 - smoothstep( 0.0, 0.035, min( min( fr.x, 1.0 - fr.x ), min( fr.y, 1.0 - fr.y ) ) );
          field = mix( field, basalt * 1.6, wallLine * 0.85 );
          float fieldW = smoothstep( 4.0, 6.5, h ) * ( 1.0 - smoothstep( 20.0, 28.0, h + ( n1 - 0.5 ) * 10.0 ) ) * step( 0.25, hash12( floor( p / 70.0 ) + 3.0 ) ) * ( 1.0 - smoothstep( 0.32, 0.6, slope ) );
          vec3 col = mix( grass, field, fieldW );
          // 가까운 땅: 촘촘한 잔디 결 (두 크기를 겹쳐 반복이 덜 보이게) — 산·바위에도 쓴다
          float dg = ${n ? "0.77 + ( texture2D( uDetG, p * 0.6 ).r - 0.77 ) * 0.5" : "texture2D( uDetG, p * 0.9 ).r * 0.65 + texture2D( uDetG, p * 3.1 ).r * 0.35"};
          // 숲 띠와 한라산 위
          col = mix( col, forest * ( 0.8 + 0.4 * n2 ), smoothstep( 24.0, 34.0, h + ( n1 - 0.5 ) * 14.0 ) * ( 1.0 - smoothstep( 52.0, 60.0, h ) ) );
          col = mix( col, alpine * ( 0.8 + 0.4 * n3 ), smoothstep( 54.0, 62.0, h + ( n2 - 0.5 ) * 6.0 ) );
          // 백록담 안쪽: 초록 풀밭 그릇, 바깥 화구벽은 밝은 회색 바위
          float dH = length( p - vec2( ${Kt.x.toFixed(1)}, ${Kt.z.toFixed(1)} ) );
          col = mix( col, vec3( 0.30, 0.45, 0.13 ) * ( 0.85 + 0.3 * n3 ), ( 1.0 - smoothstep( 7.0, 9.5, dH + ( n2 - 0.5 ) * 2.0 ) ) * 0.9 );
          col = mix( col, vec3( 0.52, 0.50, 0.45 ) * ( 0.8 + 0.35 * n3 ), smoothstep( 9.0, 10.5, dH ) * ( 1.0 - smoothstep( 13.0, 16.0, dH ) ) * smoothstep( 0.35, 0.6, slope ) );
          // 바닷가: 해변은 하얀 모래, 그 밖은 검은 현무암
          float shoreW = 1.0 - smoothstep( 1.6, 3.6, h + ( n3 - 0.5 ) * 1.2 );
          vec3 shore = mix( basalt * ( 0.7 + 0.7 * n3 ) * ( 0.8 + 0.4 * n4 ), sandDry * ( 0.9 + 0.14 * n3 ) * ( 0.93 + 0.12 * n4 ), beach );
          col = mix( col, shore, max( shoreW, beach * ( 1.0 - smoothstep( 2.6, 4.5, h ) ) ) );
          float sandW = beach * ( 1.0 - smoothstep( 2.6, 4.5, h ) );
          col *= mix( 1.0, 0.45 + 0.75 * ${n ? "texture2D( uDetS, p * 0.9 ).r" : "( texture2D( uDetS, p * 1.4 ).r * 0.6 + texture2D( uDetS, p * 4.5 ).r * 0.4 )"}, max( sandW, shoreW * 0.6 ) * ${n ? "fadeD" : "( 0.5 + 0.5 * fadeD )"} );
          float rockW = smoothstep( 0.45, 0.7, slope + ( n2 - 0.5 ) * 0.22 ) * smoothstep( 3.0, 6.0, h );
          col = mix( col, rock * ( 0.75 + 0.5 * n3 ), rockW );
          col *= mix( 1.0, 0.3 + 1.05 * dg, ${n ? "fadeD" : "( 0.55 + 0.4 * fadeD )"} * ( 1.0 - beach ) );
          float path = smoothstep( 0.25, 0.7, mk.r + ( n3 - 0.5 ) * 0.2 );
          col = mix( col, mix( road, dirt, smoothstep( 40.0, 50.0, h ) ) * ( 0.9 + 0.15 * n4 ), path );
          // 길: 아스팔트 알갱이
          float dr = ${n ? "0.7 + ( texture2D( uDetR, p * 0.8 ).r - 0.7 ) * 0.5" : "texture2D( uDetR, p * 1.2 ).r * 0.65 + texture2D( uDetR, p * 4.0 ).r * 0.35"};
          col = mix( col, col * ( 0.35 + 1.05 * dr ), path * ${n ? "fadeD" : "( 0.5 + 0.5 * fadeD )"} );
          float lane = path * smoothstep( 0.9, 0.98, mk.r ) * step( 0.5, fract( ( p.x + p.y ) * 0.25 ) ) * ( 1.0 - smoothstep( 30.0, 40.0, h ) );
          float yard = smoothstep( 0.2, 0.8, mk.g + ( n2 - 0.5 ) * 0.4 ) * ( 1.0 - path );
          col = mix( col, mix( dirt, vec3( 0.36, 0.35, 0.33 ), 0.5 ) * ( 0.85 + 0.25 * n3 ), yard * 0.85 );
          float ripArg = dot( p, vec2( 0.8, 0.6 ) ) * 2.6 + n2 * 6.0 + n1 * 9.0;
          // 젖은 모래: 파도가 닿는 띠
          float swash = 0.32 + 0.12 * sin( uTime * 0.55 + p.x * 0.05 ) + ( n2 - 0.5 ) * 0.2;
          wetAmt = ( 1.0 - smoothstep( swash - 0.15, swash + 0.35, h ) );
          col = mix( col, mix( sandWet, sandSea * 0.6, smoothstep( 0.0, - 0.4, h ) ), wetAmt * sandW );
          col = mix( col, basalt * 0.6, wetAmt * ( 1.0 - sandW ) * shoreW * 0.6 );

          // 물속: 빛이 깊이에 따라 줄고 일렁이는 물빛 무늬
          float depth = max( - h, 0.0 );
          causticAmt = 0.0;
          if ( h < 0.05 ) {
            col = mix( col, mix( basalt * ( 0.8 + 0.6 * n3 ) + vec3( 0.03, 0.05, 0.03 ) * n2, sandSea * ( 0.9 + 0.15 * n3 ), max( beach, smoothstep( - 6.0, - 12.0, h ) * 0.6 ) ), smoothstep( 0.0, - 1.0, h ) );
            vec2 cp = p * 0.55;
            float r1 = 1.0 - abs( vnoise( cp + vec2( uTime * 0.31, uTime * 0.12 ) ) * 2.0 - 1.0 );
            float r2 = 1.0 - abs( vnoise( cp * 1.37 + vec2( - uTime * 0.22, uTime * 0.27 ) + 7.3 ) * 2.0 - 1.0 );
            float c = pow( r1 * r2, 7.0 );
            causticAmt = c * 2.2 * smoothstep( 0.0, 0.6, depth ) * exp( - depth * 0.12 );
            col *= exp( - depth * vec3( 1.5, 0.16, 0.11 ) );
          }
          diffuseColor.rgb = col;
          // 모래 물결·풀 결: 법선을 조금 흔든다 (가까울수록)
          float fadeB = 1.0 - smoothstep( 20.0, 70.0, length( cameraPosition - vWorldT ) );
          vec2 gr = vec2( 0.8, 0.6 ) * cos( ripArg ) * 0.16 * sandW * ( 1.0 - wetAmt * 0.7 );
          ${n ? "// (VR 시험판: 잔 울퉁불퉁 계산 생략)" : "gr += ( vec2( vnoise( p * 3.1 + vec2( 0.3, 0.0 ) ), vnoise( p * 3.1 + vec2( 0.0, 0.3 ) ) ) - n3 ) * 0.55 * ( 1.0 - sandW * 0.6 );"}
          bumpW = gr * fadeB;
        }`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        normal = normalize( normal - ( viewMatrix * vec4( bumpW.x, 0.0, bumpW.y, 0.0 ) ).xyz );`).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
        roughnessFactor = mix( roughnessFactor, 0.38, wetAmt * 0.85 );`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3( 1.0, 0.97, 0.88 ) * causticAmt * diffuseColor.rgb;`);
  };
  let l = new Mesh(r, a);
  l.receiveShadow = true, l.castShadow = true, i.add(l);
  let c = new Mesh(new Zt(9e3, 9e3).rotateX(-Math.PI / 2), new BasicMat({
    color: new Color(5e-3, 0.03, 0.06)
  }));
  return c.position.y = -22, i.add(c), {
    mesh: l,
    material: a
  };
}
var groundU = {
    ...skyU,
    uHeight: {
      value: null
    },
    uFogColor: {
      value: new Color()
    },
    uFogDensity: {
      value: 1e-3
    },
    uDetail: {
      value: 1
    }
  },
  S3 = `
uniform sampler2D uHeight;
uniform float uTime;
varying vec3 vWorld;
float groundAt( vec2 p ) {
  vec2 uv = ( p + ${Vt.toFixed(1)} ) / ${(Vt * 2).toFixed(1)};
  if ( uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 ) return - 20.0;
  return texture2D( uHeight, uv ).r;
}
void main() {
  vec4 w = modelMatrix * vec4( position, 1.0 );
  float depth = max( - groundAt( w.xz ), 0.0 );
  float amp = clamp( depth / 5.0, 0.05, 1.0 );
  float t = uTime;
  float y = 0.0;
  y += sin( dot( w.xz, vec2( 0.94, 0.34 ) ) * 0.11 - t * 1.05 ) * 0.16;
  y += sin( dot( w.xz, vec2( 0.62, - 0.78 ) ) * 0.17 - t * 1.3 + 1.7 ) * 0.09;
  y += sin( dot( w.xz, vec2( - 0.2, 0.98 ) ) * 0.23 - t * 1.6 + 4.1 ) * 0.05;
  w.y = y * amp;
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
  fM = `
uniform sampler2D uHeight;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uDetail;
varying vec3 vWorld;
${Ju}
${Wg}
float groundAt( vec2 p ) {
  vec2 uv = ( p + ${Vt.toFixed(1)} ) / ${(Vt * 2).toFixed(1)};
  if ( uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 ) return - 20.0;
  return texture2D( uHeight, uv ).r;
}
float ripples( vec2 p ) {
  float t = uTime;
  float s = vnoise( p * 0.32 + vec2( t * 0.32, t * 0.11 ) ) * 0.55;
  s += vnoise( p * 0.83 + vec2( - t * 0.41, t * 0.37 ) + 4.7 ) * 0.3;
  s += vnoise( p * 2.1 + vec2( t * 0.9, - t * 0.6 ) + 9.1 ) * 0.15 * uDetail;
  s += vnoise( p * 4.7 + vec2( - t * 1.2, t * 1.1 ) + 2.3 ) * 0.07 * uDetail;
  return s;
}
void main() {
  vec3 P = vWorld;
  vec3 toCam = cameraPosition - P;
  float dist = length( toCam );
  vec3 V = toCam / dist;
  float ground = groundAt( P.xz );
  float depth = max( P.y - ground, 0.0 );

  // 큰 물결(정점과 같은 파) + 잔물결 노이즈 기울기
  float t = uTime;
  float amp = clamp( depth / 5.0, 0.05, 1.0 );
  vec2 g = vec2( 0.0 );
  g += vec2( 0.94, 0.34 ) * 0.11 * cos( dot( P.xz, vec2( 0.94, 0.34 ) ) * 0.11 - t * 1.05 ) * 0.16;
  g += vec2( 0.62, - 0.78 ) * 0.17 * cos( dot( P.xz, vec2( 0.62, - 0.78 ) ) * 0.17 - t * 1.3 + 1.7 ) * 0.09;
  g += vec2( - 0.2, 0.98 ) * 0.23 * cos( dot( P.xz, vec2( - 0.2, 0.98 ) ) * 0.23 - t * 1.6 + 4.1 ) * 0.05;
  g *= amp;
  float e = 0.12;
  float r0 = ripples( P.xz );
  vec2 rg = vec2( ripples( P.xz + vec2( e, 0.0 ) ) - r0, ripples( P.xz + vec2( 0.0, e ) ) - r0 ) / e;
  float detail = 0.42 / ( 1.0 + dist * 0.012 );
  detail *= mix( 0.45, 1.0, smoothstep( 0.0, 2.5, depth ) );
  g += rg * detail;
  vec3 N = normalize( vec3( - g.x, 1.0, - g.y ) );

  float NdV = max( dot( N, V ), 0.0 );
  float F = 0.02 + 0.98 * pow( 1.0 - NdV, 5.0 );
  F = min( F, 0.9 ) * mix( 0.6, 1.0, smoothstep( 0.5, 4.0, depth ) );
  vec3 R = reflect( - V, N );
  R.y = abs( R.y ) + 0.02;
  R = normalize( R );
  vec3 refl = skyBase( R ) * 0.9;

  // 해 반짝임
  float sd = max( dot( R, uSunDir ), 0.0 );
  vec3 spec = uSunColor * ( pow( sd, 1400.0 ) * 30.0 + pow( sd, 120.0 ) * 0.7 + pow( sd, 12.0 ) * 0.04 );

  // 물 자체의 빛 (깊을수록 짙은 파랑, 해가 비쳐 청록)
  float sunUp = max( uSunDir.y, 0.0 );
  vec3 deepCol = vec3( 0.004, 0.07, 0.17 ) * ( 0.55 + 1.6 * sunUp );
  vec3 midCol = vec3( 0.02, 0.5, 0.52 ) * ( 0.55 + 1.6 * sunUp );
  vec3 body = mix( midCol, deepCol, smoothstep( 2.0, 14.0, depth ) );
  float a = 1.0 - exp( - depth * 0.55 );
  a = clamp( a + ( 1.0 - NdV ) * 0.25, 0.0, 1.0 );

  // 물가 거품: 물가를 따라 밀려왔다 빠지는 띠 + 얕은 곳의 하얀 물결 줄
  float fn = vnoise( P.xz * 1.6 + vec2( t * 0.4, - t * 0.3 ) ) * 0.6 + vnoise( P.xz * 4.0 - t * 0.5 ) * 0.4;
  // 밀려왔다 빠지는 얇은 거품 줄
  float swash = 0.05 + 0.05 * sin( t * 0.7 + P.x * 0.04 + P.z * 0.03 );
  float shore = smoothstep( 0.05, 0.0, abs( depth - swash ) - 0.015 + ( fn - 0.5 ) * 0.04 ) * smoothstep( 0.0, 0.02, depth );
  float bands = smoothstep( 0.85, 1.0, sin( depth * 7.0 - t * 1.6 + fn * 3.0 ) ) * smoothstep( 0.7, 0.15, depth ) * 0.6;
  float foam = clamp( shore * 0.8 + bands * 0.4, 0.0, 1.0 ) * smoothstep( 0.3, 0.65, fn + shore * 0.3 );
  vec3 foamCol = vec3( 1.0, 0.99, 0.96 ) * ( 0.35 + 1.1 * sunUp ) * 1.05;

  vec3 col = body * a * ( 1.0 - F ) + refl * F + spec * ( 1.0 - foam );
  float outA = clamp( a * ( 1.0 - F ) + F, 0.0, 1.0 );
  col = mix( col, foamCol, foam );
  outA = mix( outA, 1.0, foam );

  float f = 1.0 - exp( - uFogDensity * uFogDensity * dist * dist );
  col = mix( col, uFogColor * outA, f );
  gl_FragColor = vec4( col, outA );
}`;
function dM(i, e, t = 400, n = false) {
  groundU.uHeight.value = e;
  let s = new Zt(4e3, 4e3, t, t).rotateX(-Math.PI / 2),
    r = s.attributes.position;
  for (let l = 0; l < r.count; l++) {
    let c = r.getX(l),
      h = r.getZ(l),
      f = Math.hypot(c, h) / 2e3,
      u = f > 0 ? Math.pow(f, 1.8) / f : 0;
    r.setX(l, c * u), r.setZ(l, h * u);
  }
  let o = new xn({
      uniforms: groundU,
      vertexShader: S3,
      fragmentShader: n ? fM.replace(/float r0 = ripples\( P\.xz \);\s*vec2 rg = [^;]+;/, "vec2 rg = vec2( cos( P.x * 1.7 + t * 1.3 ) + 0.6 * cos( P.x * 0.9 + P.z * 1.1 - t ), cos( P.z * 1.5 - t * 1.1 ) + 0.6 * cos( P.z * 0.8 - P.x * 1.2 + t * 0.9 ) ) * 0.35;").replace("float fn = vnoise( P.xz * 1.6 + vec2( t * 0.4, - t * 0.3 ) ) * 0.6 + vnoise( P.xz * 4.0 - t * 0.5 ) * 0.4;", "float fn = vnoise( P.xz * 1.6 + vec2( t * 0.4, - t * 0.3 ) );") : fM,
      transparent: true,
      depthWrite: true,
      blending: ru,
      blendSrc: Kl,
      blendDst: _a,
      blendSrcAlpha: Kl,
      blendDstAlpha: _a
    }),
    a = new Mesh(s, o);
  return a.frustumCulled = false, a.renderOrder = 5, i.add(a), {
    mesh: a,
    update(l, c) {
      a.position.set(Math.round(l.position.x / 8) * 8, 0, Math.round(l.position.z / 8) * 8), groundU.uFogColor.value.copy(c.color), groundU.uFogDensity.value = c.density;
    }
  };
}
function waveHeight(i, e, t, n) {
  let s = Math.min(Math.max(n / 5, 0.05), 1),
    r = Math.sin((i * 0.94 + e * 0.34) * 0.11 - t * 1.05) * 0.16;
  return r += Math.sin((i * 0.62 - e * 0.78) * 0.17 - t * 1.3 + 1.7) * 0.09, r += Math.sin((-i * 0.2 + e * 0.98) * 0.23 - t * 1.6 + 4.1) * 0.05, r * s;
}
function Ri(i, e = false) {
  let t = i[0].index !== null,
    n = new Set(Object.keys(i[0].attributes)),
    s = new Set(Object.keys(i[0].morphAttributes)),
    r = {},
    o = {},
    a = i[0].morphTargetsRelative,
    l = new lt();
  l.morphTargetsRelative = a;
  let c = 0;
  for (let h = 0; h < i.length; ++h) {
    let f = i[h],
      u = 0,
      d = 0;
    if (t !== (f.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (let p in f.attributes) {
      if (!n.has(p)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + '. All geometries must have compatible attributes; make sure "' + p + '" attribute exists among all geometries, or in none of them.'), null;
      r[p] === void 0 && (r[p] = []), r[p].push(f.attributes[p]), u++;
    }
    if (u !== n.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". Make sure all geometries have the same number of attributes."), null;
    if (a !== f.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (let p in f.morphAttributes) {
      if (!s.has(p)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ".  .morphAttributes must be consistent throughout all geometries."), null;
      if (f.morphAttributes[p].length !== i[0].morphAttributes[p].length) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + '. All geometries must have the same number of morph targets for the "' + p + '" morph attribute.'), null;
      o[p] === void 0 && (o[p] = []), o[p].push(f.morphAttributes[p]), d++;
    }
    if (d !== s.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". Make sure all geometries have the same number of morph attributes."), null;
    if (e) {
      let p;
      if (t) p = f.index.count;else if (f.attributes.position !== void 0) p = f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". The geometry must have either an index or a position attribute"), null;
      l.addGroup(c, p, h), c += p;
    }
  }
  if (t) {
    let h = 0,
      f = [];
    for (let u = 0; u < i.length; ++u) {
      let d = i[u].index;
      for (let p = 0; p < d.count; ++p) f.push(d.getX(p) + h);
      h += i[u].attributes.position.count;
    }
    l.setIndex(f);
  }
  for (let h in r) {
    let f = pM(r[h]);
    if (!f) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " attribute."), null;
    l.setAttribute(h, f);
  }
  for (let h in o) {
    let f = o[h][0].length;
    if (f !== 0) {
      l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[h] = [];
      for (let u = 0; u < f; ++u) {
        let d = [];
        for (let x = 0; x < o[h].length; ++x) d.push(o[h][x][u]);
        let p = pM(d);
        if (!p) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " morphAttribute."), null;
        l.morphAttributes[h].push(p);
      }
    }
  }
  return l;
}
function pM(i) {
  let e,
    t,
    n,
    s = -1,
    r = 0;
  for (let c = 0; c < i.length; ++c) {
    let h = i[c];
    if (e === void 0 && (e = h.array.constructor), e !== h.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (t === void 0 && (t = h.itemSize), t !== h.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (n === void 0 && (n = h.normalized), n !== h.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (s === -1 && (s = h.gpuType), s !== h.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    r += h.count * t;
  }
  let o = new e(r),
    a = new Gt(o, t, n),
    l = 0;
  for (let c = 0; c < i.length; ++c) {
    let h = i[c];
    if (h.isInterleavedBufferAttribute) {
      let f = l / t;
      for (let u = 0, d = h.count; u < d; u++) for (let p = 0; p < t; p++) {
        let x = h.getComponent(u, p);
        a.setComponent(u + f, p, x);
      }
    } else o.set(h.array, l);
    l += h.count * t;
  }
  return s !== void 0 && (a.gpuType = s), a;
}
function qg(i, e = 1e-4) {
  e = Math.max(e, Number.EPSILON);
  let t = {},
    n = i.getIndex(),
    s = i.getAttribute("position"),
    r = n ? n.count : s.count,
    o = 0,
    a = Object.keys(i.attributes),
    l = [],
    c = /* @__PURE__ */new Map(),
    h = [],
    f = ["getX", "getY", "getZ", "getW"],
    u = e * 0.5,
    d = Math.log10(1 / e),
    p = Math.pow(10, d),
    x = u * p;
  for (let g = 0; g < r; g++) {
    let y = n ? n.getX(g) : g,
      v = "";
    for (let E = 0, _ = a.length; E < _; E++) {
      let w = a[E],
        M = i.getAttribute(w),
        S = M.itemSize;
      for (let I = 0; I < S; I++) v += `${Math.trunc(M[f[I]](y) * p + x)},`;
    }
    v in t ? h.push(t[v]) : (l.push(y), t[v] = o, h.push(o), o++);
  }
  let m = i.clone();
  for (let g in i.attributes) m.setAttribute(g, mM(i.attributes[g], l, c));
  for (let g in i.morphAttributes) m.morphAttributes[g] = i.morphAttributes[g].map(y => mM(y, l, c));
  return m.setIndex(h), m;
}
function mM(i, e, t = /* @__PURE__ */new Map()) {
  let n = i.isInterleavedBufferAttribute,
    s = n ? i.data : i,
    r = n ? s.stride : i.itemSize,
    o = n ? t.get(s) : void 0;
  if (o === void 0) {
    let l = new s.array.constructor(e.length * r);
    for (let c = 0; c < e.length; c++) for (let h = 0; h < r; h++) l[c * r + h] = s.array[e[c] * r + h];
    o = n ? new s.constructor(l, r, s.meshPerAttribute) : new i.constructor(l, i.itemSize, i.normalized, i.meshPerAttribute), o.setUsage(s.usage), n && t.set(s, o);
  }
  let a = n ? new i.constructor(o, i.itemSize, i.offset, i.normalized) : o;
  return a.name = i.name, n || (a.gpuType = i.gpuType), a;
}
function xc(i, e) {
  let t = document.createElement("canvas");
  return t.width = i, t.height = e, [t, t.getContext("2d")];
}
function ju(i, e = true, t = false) {
  let n = new CanvasTex(i);
  return n.colorSpace = e ? SRGB : ai, n.anisotropy = 8, t && (n.wrapT = Yn), n;
}
function w3() {
  let [i, e] = xc(1024, 256),
    t = rng(7);
  e.lineCap = "round";
  for (let n = 16; n < 1004; n += 6.5) {
    let s = n / 1024,
      r = 118 * Math.pow(Math.sin(Math.PI * Math.min(1, s * 1.04)), 0.55) * (0.85 + t() * 0.25);
    for (let o of [-1, 1]) {
      if (t() < 0.06) continue;
      let a = 26 + t() * 10,
        l = 78 + t() * 22,
        c = 22 + t() * 14 + s * 6,
        h = e.createLinearGradient(n, 128, n + a, 128 + o * r);
      h.addColorStop(0, `hsl(${l},62%,${c}%)`), h.addColorStop(0.75, `hsl(${l - 4},58%,${c + 8}%)`), h.addColorStop(1, `hsl(${l - 18},55%,${c + 16}%)`), e.strokeStyle = h, e.lineWidth = 5.5 - s * 2, e.beginPath(), e.moveTo(n, 128), e.quadraticCurveTo(n + a * 0.4, 128 + o * r * 0.55, n + a, 128 + o * r), e.stroke();
    }
  }
  return e.strokeStyle = "#b9a75d", e.lineWidth = 6, e.beginPath(), e.moveTo(0, 128), e.lineTo(1010, 128), e.stroke(), ju(i);
}
function b3() {
  let [i, e] = xc(128, 256);
  e.fillStyle = "#8a7c66", e.fillRect(0, 0, 112, 256);
  let t = rng(3);
  for (let n = 0; n < 900; n++) {
    let s = 90 + t() * 70;
    e.fillStyle = `rgba(${s},${s * 0.9},${s * 0.75},${0.25 + t() * 0.3})`, e.fillRect(t() * 112, t() * 256, 2 + t() * 6, 1 + t() * 2);
  }
  for (let n = 0; n < 256; n += 21 + t() * 4) e.fillStyle = "rgba(60,48,36,0.55)", e.fillRect(0, n, 112, 3 + t() * 2), e.fillStyle = "rgba(190,175,150,0.35)", e.fillRect(0, n + 4, 112, 2);
  return e.fillStyle = "#6b5a2a", e.fillRect(112, 0, 16, 256), ju(i, true, true);
}
function gM(i = 95, e = 11) {
  let [t, n] = xc(256, 256),
    s = rng(e);
  for (let r = 0; r < 170; r++) {
    let o = s() * Math.PI * 2,
      a = Math.sqrt(s()) * 100,
      l = 128 + Math.cos(o) * a,
      c = 128 + Math.sin(o) * a,
      h = 12 + s() * 16;
    n.save(), n.translate(l, c), n.rotate(o + (s() - 0.5) * 1.2), n.fillStyle = `hsl(${i + (s() - 0.5) * 20},${50 + s() * 20}%,${20 + s() * 22}%)`, n.beginPath(), n.ellipse(0, 0, h, h * 0.42, 0, 0, Math.PI * 2), n.fill(), n.restore();
  }
  return ju(t);
}
function T3() {
  let [i, e] = xc(128, 128),
    t = rng(5);
  for (let n = 0; n < 46; n++) {
    let s = 10 + t() * 108,
      r = 50 + t() * 76,
      o = (t() - 0.5) * 30;
    e.strokeStyle = `hsl(${70 + t() * 25},${45 + t() * 20}%,${30 + t() * 25}%)`, e.lineWidth = 2 + t() * 2, e.beginPath(), e.moveTo(s, 128), e.quadraticCurveTo(s + o * 0.3, 128 - r * 0.5, s + o, 128 - r), e.stroke();
  }
  return ju(i);
}
function Br(i, e = 1, t = 0) {
  let n = i.onBeforeCompile;
  return i.onBeforeCompile = (s, r) => {
    n && n(s, r), s.uniforms.uTime = skyU.uTime, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
uniform float uTime;`).replace("#include <begin_vertex>", `#include <begin_vertex>
        {
          #ifdef USE_INSTANCING
          vec3 ip = vec3( instanceMatrix[ 3 ] );
          #else
          vec3 ip = vec3( 0.0 );
          #endif
          float ph = ip.x * 0.37 + ip.z * 0.21;
          float k = pow( max( transformed.y, 0.0 ) * 0.1, 2.0 ) * ${e.toFixed(3)};
          transformed.x += ( sin( uTime * 1.1 + ph ) * 0.6 + sin( uTime * 2.3 + ph * 1.7 ) * 0.25 ) * k;
          transformed.z += ( cos( uTime * 0.9 + ph * 1.3 ) * 0.45 ) * k;
          ${t ? `transformed.y += sin( uTime * 5.0 + transformed.x * 2.1 + transformed.z * 1.7 + ph ) * ${t.toFixed(3)} * max( transformed.y - 6.0, 0.0 ) * 0.15;` : ""}
        }`);
  }, i.customProgramCacheKey = () => "wind" + e + t, i;
}
function $g(i, e, t) {
  let n = [],
    s = [],
    a = [],
    l = new Vec3(1, 0, 0);
  for (let v = 0; v <= 14; v++) {
    let E = v / 14;
    a.push(new Vec3(l.x * t * e * Math.pow(E, 1.7), e * E, 0));
  }
  let c = [],
    h = [],
    f = [],
    u = [];
  for (let v = 0; v <= 14; v++) {
    let E = v / 14,
      _ = a[v],
      w = (v < 14 ? a[v + 1].clone().sub(_) : _.clone().sub(a[v - 1])).normalize(),
      M = new Vec3(0, 0, 1),
      S = new Vec3().crossVectors(w, M).normalize(),
      I = 0.22 * (1 - E * 0.32) + 0.16 * Math.exp(-E * 22);
    for (let P = 0; P <= 9; P++) {
      let H = P / 9 * Math.PI * 2,
        $$ = S.clone().multiplyScalar(Math.cos(H)).addScaledVector(M, Math.sin(H));
      c.push(_.x + $$.x * I, _.y + $$.y * I - (v === 0 ? 0.3 : 0), _.z + $$.z * I), u.push($$.x, $$.y, $$.z), h.push(P / 9 * 0.87, E * e * 0.55);
    }
  }
  for (let v = 0; v < 14; v++) for (let E = 0; E < 9; E++) {
    let _ = v * 10 + E,
      w = _ + 9 + 1;
    f.push(_, w, _ + 1, w, w + 1, _ + 1);
  }
  let d = new lt();
  d.setAttribute("position", new He(c, 3)), d.setAttribute("normal", new He(u, 3)), d.setAttribute("uv", new He(h, 2)), d.setIndex(f);
  let p = a[14].clone(),
    x = a[14].clone().sub(a[13]).normalize();
  Pa(d, 1, 1, 1), n.push(d);
  let m = 4 + Math.floor(i() * 3);
  for (let v = 0; v < m; v++) {
    let E = v / m * Math.PI * 2 + i(),
      _ = new SphereGeo(0.15, 8, 6);
    _.translate(p.x + Math.cos(E) * 0.22, p.y - 0.25 - i() * 0.15, p.z + Math.sin(E) * 0.22);
    let w = _.attributes.uv;
    for (let M = 0; M < w.count; M++) w.setXY(M, 0.94, 0.5);
    Pa(_, 1, 1, 1), n.push(_);
  }
  let g = new CylGeo(0.2, 0.3, 0.6, 8, 1, true);
  g.translate(p.x, p.y - 0.15, p.z);
  {
    let v = g.attributes.uv;
    for (let E = 0; E < v.count; E++) v.setXY(E, v.getX(E) * 0.87, v.getY(E) * 0.3);
  }
  Pa(g, 0.8, 0.75, 0.6), n.push(g);
  let y = 11 + Math.floor(i() * 4);
  for (let v = 0; v < y; v++) {
    let E = v / y,
      _ = v * 2.39996 + i() * 0.3,
      w = mn.lerp(0.95, -0.15, Math.pow(E, 0.8)) + (i() - 0.5) * 0.2,
      M = 3.3 + i() * 1.2 - E * 0.3,
      S = 0.75 + i() * 0.35 + E * 0.3,
      I = 0.55 + i() * 0.12,
      P = E;
    s.push(R3(p, _, w, M, S, I, P, x));
  }
  return {
    trunk: Ri(n),
    crown: Ri(s),
    top: p
  };
}
function Pa(i, e, t, n) {
  let s = i.attributes.position.count,
    r = new Float32Array(s * 3);
  for (let o = 0; o < s; o++) r[o * 3] = e, r[o * 3 + 1] = t, r[o * 3 + 2] = n;
  i.setAttribute("color", new Gt(r, 3)), i.index;
}
function R3(i, e, t, n, s, r, o, a) {
  let c = new Vec3(Math.cos(e), 0, Math.sin(e)),
    h = new Vec3(0, 1, 0),
    f = [],
    u = [],
    d = [],
    p = [],
    x = [],
    m = [mn.lerp(0.98, 0.74, o), mn.lerp(0.97, 0.82, o), mn.lerp(0.7, 0.62, o)],
    g = i.clone();
  for (let v = 0; v <= 9; v++) {
    let E = v / 9,
      _ = i.clone().addScaledVector(c, n * Math.cos(t) * E).addScaledVector(h, n * Math.sin(t) * E - s * n * 0.5 * E * E).addScaledVector(a, 0.1),
      w = v === 0 ? c.clone() : _.clone().sub(g).normalize();
    g = _.clone();
    let M = new Vec3().crossVectors(w, h).normalize(),
      S = r * Math.pow(Math.sin(Math.PI * Math.min(1, E * 1.04 + 0.02)), 0.6),
      I = S * (0.5 + E * 0.3),
      P = _.clone().addScaledVector(M, -S).addScaledVector(h, -I),
      H = _.clone().addScaledVector(M, S).addScaledVector(h, -I),
      $$ = h.clone().multiplyScalar(1).addScaledVector(c, 0.45).normalize();
    for (let [N, b] of [[P, 0], [_, 0.5], [H, 1]]) {
      f.push(N.x, N.y, N.z), u.push(E, b), d.push($$.x, $$.y, $$.z);
      let R = 0.75 + 0.25 * E;
      p.push(m[0] * R, m[1] * R, m[2] * R);
    }
  }
  for (let v = 0; v < 9; v++) {
    let E = v * 3;
    x.push(E, E + 3, E + 1, E + 1, E + 3, E + 4, E + 1, E + 4, E + 2, E + 2, E + 4, E + 5);
  }
  let y = new lt();
  return y.setAttribute("position", new He(f, 3)), y.setAttribute("normal", new He(d, 3)), y.setAttribute("uv", new He(u, 2)), y.setAttribute("color", new He(p, 3)), y.setIndex(x), y;
}
function Yg(i, e, t, n, s, r) {
  let o = [];
  for (let l = 0; l < s; l++) {
    let c = i() * 2 - 1,
      h = i() * Math.PI * 2,
      f = Math.sqrt(1 - c * c),
      u = new Vec3(f * Math.cos(h), c * 0.9 + 0.1, f * Math.sin(h)).normalize(),
      d = 0.55 + i() * 0.45,
      p = new Vec3(e.x + u.x * t * d, e.y + u.y * n * d, e.z + u.z * t * d),
      x = r * (0.75 + i() * 0.5),
      m = new Zt(x, x);
    m.lookAt(u.clone().add(new Vec3(i() - 0.5, (i() - 0.5) * 0.5 + 0.3, i() - 0.5))), m.rotateOnAxis?.(u, i() * 6), m.translate(p.x, p.y, p.z);
    let g = m.attributes.position,
      y = m.attributes.normal,
      v = [];
    for (let E = 0; E < g.count; E++) {
      let _ = new Vec3((g.getX(E) - e.x) / t, (g.getY(E) - e.y) / n, (g.getZ(E) - e.z) / t).normalize();
      y.setXYZ(E, _.x, _.y * 1.2 + 0.25, _.z);
      let w = mn.clamp(0.45 + 0.55 * d + 0.25 * _.y, 0.35, 1.1);
      v.push(w, w, w);
    }
    m.setAttribute("color", new He(v, 3)), o.push(m);
  }
  let a = Ri(o);
  return a.normalizeNormals?.(), a;
}
function rp(i, e) {
  let t = new CylGeo(0.16, 0.32, e, 7, 3);
  t.translate(0, e / 2 - 0.2, 0);
  let n = t.attributes.position;
  for (let a = 0; a < n.count; a++) {
    let l = n.getY(a);
    n.setX(a, n.getX(a) + Math.sin(l * 0.8) * 0.15);
  }
  t.computeVertexNormals();
  {
    let a = t.attributes.uv;
    for (let l = 0; l < a.count; l++) a.setXY(l, a.getX(l) * 0.87, a.getY(l) * e * 0.5);
  }
  Pa(t, 0.75, 0.68, 0.6);
  let s = 2.6 + i() * 1.4,
    r = 2.1 + i() * 0.8,
    o = Yg(i, new Vec3(0, e + r * 0.5, 0), s, r, 34, 2.6);
  return {
    trunk: t,
    crown: o
  };
}
function xM(i, e, t, n, s, r = 0.45) {
  let o = new CylGeo(0.08, 0.2, e * r, 6);
  o.translate(0, e * r / 2, 0);
  {
    let c = o.attributes.uv;
    for (let h = 0; h < c.count; h++) c.setXY(h, c.getX(h) * 0.87, c.getY(h) * e * 0.3);
  }
  Pa(o, 0.7, 0.55, 0.45);
  let a = [];
  for (let c = 0; c < t; c++) {
    let h = c / (t - 1),
      f = e * (0.25 + 0.72 * h),
      u = n * (1 - h * 0.85) + 0.15,
      d = new ConeGeo(u, e * 0.32, 9, 1),
      p = d.attributes.position;
    for (let m = 0; m < p.count; m++) {
      let g = 1 + (i() - 0.5) * 0.25;
      p.setX(m, p.getX(m) * g), p.setZ(m, p.getZ(m) * g);
    }
    d.computeVertexNormals(), d.translate(0, f, 0);
    let x = 0.65 + 0.35 * h;
    Pa(d, s[0] * x, s[1] * x, s[2] * x), a.push(d);
  }
  let l = Ri(a.map(c => (c.deleteAttribute("uv"), c)));
  return {
    trunk: o,
    crown: l
  };
}
function A3(i) {
  let e = new CylGeo(0.07, 0.1, 0.9, 6);
  e.translate(0, 0.45, 0);
  {
    let n = e.attributes.uv;
    for (let s = 0; s < n.count; s++) n.setXY(s, n.getX(s) * 0.87, n.getY(s) * 0.4);
  }
  Pa(e, 0.7, 0.6, 0.5);
  let t = Yg(i, new Vec3(0, 1.4, 0), 0.95, 0.8, 18, 1.1);
  return {
    trunk: e,
    crown: t
  };
}
function gc(i, e, t) {
  if (i > AIRPORT.x0 - 3 && i < AIRPORT.x1 + 3 && e > AIRPORT.z0 - 14 && e < AIRPORT.z1 + 3) return false;
  for (let n of t) if (Math.hypot(i - n.x, e - n.z) < n.r) return false;
  return !(ti(i, e) < 1.8);
}
var C3 = () => [...SPOTS.map(i => ({
  x: i.at.x,
  z: i.at.z,
  r: i.npc ? 11 : 7
})), ..._s.filter(i => i.ok).map(i => ({
  x: i.x,
  z: i.z,
  r: i.r + 2
})), {
  x: SPOT.seongeup.x + 13,
  z: SPOT.seongeup.z + 15,
  r: 7
}, {
  x: SPOT.seongeup.x,
  z: SPOT.seongeup.z,
  r: 20
}, {
  x: SPOT.ranch.x,
  z: SPOT.ranch.z,
  r: 26
}, {
  x: SPOT.gyul.x,
  z: SPOT.gyul.z,
  r: 15
}, {
  x: SPOT.osulloc.x,
  z: SPOT.osulloc.z,
  r: 20
}, {
  x: SPOT.city.x,
  z: SPOT.city.z,
  r: 16
}, {
  x: Kt.x,
  z: Kt.z,
  r: 16
}, {
  x: wn.x,
  z: wn.z,
  r: 22
}, {
  x: -84,
  z: -66,
  r: 20
}, {
  x: -60,
  z: -68,
  r: 22
}, {
  x: -110,
  z: -68,
  r: 18
}, {
  x: 0,
  z: 92,
  r: 12
}, {
  x: -78,
  z: 98,
  r: 10
}];
function yM(i, e) {
  let t = rng(1234),
    n = w3(),
    s = b3(),
    r = gM(98, 11),
    o = gM(85, 23),
    a = T3(),
    l = C3(),
    c = Br(new StdMat({
      map: s,
      vertexColors: true,
      roughness: 0.95
    }), 0.35),
    h = Br(new StdMat({
      map: n,
      vertexColors: true,
      alphaTest: 0.45,
      side: Ct,
      roughness: 0.75,
      emissive: new Color(0.02, 0.035, 0)
    }), 0.35, 0.6);
  h.alphaToCoverage = true;
  let f = Br(new StdMat({
      map: r,
      vertexColors: true,
      alphaTest: 0.5,
      side: Ct,
      roughness: 0.8
    }), 0.12),
    u = Br(new StdMat({
      map: o,
      vertexColors: true,
      alphaTest: 0.5,
      side: Ct,
      roughness: 0.8,
      color: new Color(0.75, 0.85, 0.75)
    }), 0.12);
  f.alphaToCoverage = u.alphaToCoverage = true;
  let d = Br(new StdMat({
      vertexColors: true,
      roughness: 0.9,
      flatShading: true
    }), 0.15),
    p = oe => Br(new co({
      depthPacking: G0,
      map: oe,
      alphaTest: 0.5
    }), 0.35),
    x = [],
    m = new Lt(),
    g = [],
    y = 80;
  function v(oe, z, xe, Se, Ge = true, ue = 230) {
    xe = xe.filter(q => !transitClear(q.x, q.z, Ge));
    if (!xe.length) return null;
    let Xe = /* @__PURE__ */new Map();
    for (let ht of xe) {
      let O = Math.floor(ht.x / y) + "," + Math.floor(ht.z / y),
        C = Xe.get(O);
      C || Xe.set(O, C = []), C.push(ht);
    }
    let tt = null;
    for (let ht of Xe.values()) {
      let O = new pi(oe, z, ht.length),
        C = 0,
        me$ = 0;
      ht.forEach((Fe, De) => {
        m.position.set(Fe.x, Fe.y, Fe.z), m.rotation.set(0, Fe.rot, 0), m.scale.setScalar(Fe.s), m.updateMatrix(), O.setMatrixAt(De, m.matrix), C += Fe.x, me$ += Fe.z;
      }), O.castShadow = false, O.receiveShadow = true, Se && (O.customDepthMaterial = p(Se)), O.computeBoundingSphere(), i.add(O), g.push(O), O.userData.cull = {
        x: C / ht.length,
        z: me$ / ht.length,
        far: ue * (e.drawFar || 1)
      }, tt = tt || O;
    }
    return tt;
  }
  let E = e.vegetation,
    _ = (oe, z, xe) => {
      for (let Se = x.length - 1, Ge = 0; Se >= 0 && Ge < 400; Se--, Ge++) {
        let ue = x[Se];
        if ((ue.x - oe) ** 2 + (ue.z - z) ** 2 < xe) return false;
      }
      return true;
    },
    w = (oe, z) => oe + t() * (z - oe),
    M = [$g(t, 9, 0.03), $g(t, 11, 0.05), $g(t, 8, 0.08)],
    S = M.map(() => []),
    I = [[-84, -14, 12], [-12, -72, 14], [-60, 96, 14], [56, -100, 14], [-186, -8, 12], [150, 42, 10], [-40, -80, 10]];
  for (let [oe, z, xe] of I) for (let Se = 0; Se < 14 * E; Se++) {
    let Ge = oe + w(-xe, xe),
      ue = z + w(-xe, xe),
      Xe = heightAt(Ge, ue);
    Xe < 1.6 || !gc(Ge, ue, l) || !_(Ge, ue, 12) || (S[Math.floor(t() * 3)].push({
      x: Ge,
      y: Xe,
      z: ue,
      rot: t() * 6.28,
      s: 0.8 + t() * 0.25
    }), x.push({
      x: Ge,
      z: ue,
      r: 0.35
    }));
  }
  M.forEach((oe, z) => {
    v(oe.trunk, c, S[z]), v(oe.crown, h, S[z], n);
  });
  let P = [rp(t, 4.5), rp(t, 6), rp(t, 5.2), rp(t, 7)],
    H = P.map(() => []);
  for (let oe = 0; oe < 13e3 * E; oe++) {
    let z = w(-215, 225),
      xe = w(-110, 108),
      Se = heightAt(z, xe);
    if (Se < 6 || Se > 56) continue;
    let Ge = Math.hypot(z - SPOT.bija.x, xe - SPOT.bija.z) < 22,
      ue = Ge ? 0.9 : Se > 24 ? 0.5 : vo(z * 0.02, xe * 0.02, 3) > 0.25 ? 0.25 : 0.02;
    t() > ue || sp(z, xe) > 0.7 || !gc(z, xe, l) || !_(z, xe, Ge ? 14 : 22) || (H[Math.floor(t() * 4)].push({
      x: z,
      y: Se - 0.2,
      z: xe,
      rot: t() * 6.28,
      s: 0.7 + t() * 0.5
    }), x.push({
      x: z,
      z: xe,
      r: 0.4
    }));
  }
  P.forEach((oe, z) => {
    v(oe.trunk, c, H[z]), v(oe.crown, z % 2 ? f : u, H[z], r);
  });
  let $$ = xM(t, 9, 4, 1.3, [0.2, 0.34, 0.14], 0.62),
    N = [];
  for (let oe = 0; oe < 0; oe++) {
    let z = w(-190, 200),
      xe = w(-90, 90),
      Se = heightAt(z, xe);
    if (Se < 5 || Se > 26) continue;
    let Ge = t() < 0.5 ? 0.28 : 0.28 + Math.PI / 2;
    for (let ue = 0; ue < 9; ue++) {
      let Xe = z + Math.cos(Ge) * ue * 2.3,
        tt = xe + Math.sin(Ge) * ue * 2.3,
        ht = heightAt(Xe, tt);
      ht < 4 || !gc(Xe, tt, l) || !_(Xe, tt, 3) || Math.hypot(Xe - SPOT.gyul.x, tt - SPOT.gyul.z) < 34 || (N.push({
        x: Xe,
        y: ht - 0.1,
        z: tt,
        rot: t() * 6.28,
        s: 0.8 + t() * 0.3
      }), x.push({
        x: Xe,
        z: tt,
        r: 0.3
      }));
    }
  }
  {
    let oe = SPOT.gyul;
    for (let z = 0; z < 0; z++) {
      let xe = -2.6 + z * 0.36,
        Se = oe.x + Math.cos(xe) * 17,
        Ge = oe.z + Math.sin(xe) * 14,
        ue = heightAt(Se, Ge);
      ue < 1 || ti(Se, Ge) < 2.5 || (N.push({
        x: Se,
        y: ue - 0.1,
        z: Ge,
        rot: t() * 6,
        s: 0.65
      }), x.push({
        x: Se,
        z: Ge,
        r: 0.3
      }));
    }
  }
  v($$.trunk, c, N), v($$.crown, d, N);
  let b = xM(t, 4, 4, 1.1, [0.17, 0.3, 0.2]),
    R = [];
  for (let oe = 0; oe < 0; oe++) {
    let z = w(-90, 60),
      xe = w(-30, 60),
      Se = heightAt(z, xe);
    Se < 50 || t() > 0.5 || !gc(z, xe, l) || !_(z, xe, 6) || (R.push({
      x: z,
      y: Se - 0.1,
      z: xe,
      rot: t() * 6.28,
      s: 0.7 + t() * 0.6
    }), x.push({
      x: z,
      z: xe,
      r: 0.25
    }));
  }
  v(b.trunk, c, R), v(b.crown, d, R);
  let F = A3(t),
    U = [],
    ne = [[60, 80, 14], [-20, 90, 10], [100, 60, 10], [-100, 80, 10]];
  for (let [oe, z, xe] of ne) for (let Se = 0; Se < 12 * E; Se++) {
    let Ge = oe + w(-xe, xe),
      ue = z + w(-xe * 0.6, xe * 0.6),
      Xe = heightAt(Ge, ue);
    Xe < 3 || ti(Ge, ue) < 3 || Math.hypot(Ge - SPOT.gyul.x, ue - SPOT.gyul.z) < 20 || !gc(Ge, ue, l) || !_(Ge, ue, 6) || (U.push({
      x: Ge,
      y: Xe,
      z: ue,
      rot: t() * 6.28,
      s: 0.9 + t() * 0.3
    }), x.push({
      x: Ge,
      z: ue,
      r: 0.25
    }));
  }
  v(F.trunk, c, U), v(F.crown, f, U, r);
  let q = new SphereGeo(0.075, 7, 5),
    j = new StdMat({
      color: 16747024,
      roughness: 0.45,
      emissive: new Color(0.12, 0.04, 0)
    }),
    ae = [];
  for (let oe of U) for (let z = 0; z < 10; z++) {
    let xe = t() * 6.28,
      Se = t() * 2 - 1,
      Ge = Math.sqrt(1 - Se * Se);
    ae.push({
      x: oe.x + Math.cos(xe) * Ge * 0.9 * oe.s,
      y: oe.y + (1.4 + Se * 0.7) * oe.s,
      z: oe.z + Math.sin(xe) * Ge * 0.9 * oe.s,
      rot: 0,
      s: 1
    });
  }
  v(q, j, ae, null, false, 120);
  let Ie = new BoxGeo(5.6, 0.8, 1.15, 14, 3, 6);
  {
    let oe = Ie.attributes.position,
      z = Ie.attributes.uv;
    for (let xe = 0; xe < oe.count; xe++) {
      let Se = oe.getX(xe),
        Ge = oe.getY(xe),
        ue = oe.getZ(xe),
        Xe = Math.abs(ue) / 0.575,
        tt = Math.abs(Se) / 2.8;
      Ge > 0 && (Ge -= 0.18 * Xe ** 3 + 0.18 * tt ** 6), ue *= 1 - 0.12 * tt ** 8, oe.setXYZ(xe, Se, Ge + 0.4, ue), z.setXY(xe, (Se + ue * 0.3) * 0.9, (Ge + ue) * 0.9);
    }
    Ie.computeVertexNormals();
  }
  let [_e, T] = xc(256, 128),
    k = rng(31);
  T.fillStyle = "#3f7d1e", T.fillRect(0, 0, 256, 128);
  for (let oe = 0; oe < 2600; oe++) {
    let z = 26 + k() * 34;
    T.fillStyle = `hsl(${78 + k() * 18},${55 + k() * 30}%,${z}%)`, T.beginPath(), T.ellipse(k() * 256, k() * 128, 2.2 + k() * 2.6, 1.2 + k() * 1.2, k() * 3, 0, 7), T.fill();
  }
  let G = new CanvasTex(_e);
  G.colorSpace = SRGB, G.wrapS = G.wrapT = Yn, G.repeat.set(1, 2), G.anisotropy = 8;
  let ie = new StdMat({
      map: G,
      color: new Color(0.95, 1.08, 0.75),
      roughness: 0.8
    }),
    Y = [];
  {
    let oe = SPOT.osulloc,
      z = SPOTS.find(xe => xe.id === "osulloc").at;
    for (let xe = -9; xe <= 9; xe++) for (let Se = -2; Se <= 2; Se++) {
      let Ge = oe.x + Se * 6,
        ue = oe.z + xe * 1.45 + 6;
      if (Math.abs(Ge - z.x) < 3.4 && Math.abs(ue - z.z) < 1) continue;
      let Xe = heightAt(Ge, ue);
      Y.push({
        x: Ge,
        y: Xe - 0.1,
        z: ue,
        rot: 0,
        s: 1
      });
    }
  }
  v(Ie, ie, Y, null, true, 150);
  let re = Yg(t, new Vec3(0, 0.55, 0), 1.1, 0.8, 16, 1.2),
    de = [];
  for (let oe = 0; oe < 5e3 * E; oe++) {
    let z = w(-210, 225),
      xe = w(-110, 108),
      Se = heightAt(z, xe);
    Se < 3.5 || Se > 50 || sp(z, xe) > 0.6 || !gc(z, xe, l) || t() > 0.22 || de.push({
      x: z,
      y: Se - 0.1,
      z: xe,
      rot: t() * 6.28,
      s: 0.6 + t() * 0.7
    });
  }
  v(re, u, de, r, e.shadow >= 2048, 130);
  let V = [];
  for (let oe = 0; oe < 3; oe++) {
    let z = new Zt(0.9, 0.55);
    z.translate(0, 0.27, 0), z.rotateY(oe * Math.PI / 3);
    let xe = z.attributes.normal;
    for (let Se = 0; Se < xe.count; Se++) xe.setXYZ(Se, 0, 1, 0);
    V.push(z);
  }
  let Q$ = Ri(V),
    te = Br(new StdMat({
      map: a,
      alphaTest: 0.5,
      side: Ct,
      roughness: 0.9,
      color: new Color(0.85, 0.95, 0.7)
    }), 2.5),
    B = Br(new StdMat({
      map: a,
      alphaTest: 0.5,
      side: Ct,
      roughness: 0.9,
      color: new Color(2, 1.75, 1.2)
    }), 3.5),
    W = Br(new StdMat({
      map: P3(),
      alphaTest: 0.5,
      side: Ct,
      roughness: 0.8
    }), 2);
  te.alphaToCoverage = B.alphaToCoverage = W.alphaToCoverage = true;
  let J = [],
    ee = [],
    ce = [];
  for (let oe = 0; oe < 6e4 * e.grass; oe++) {
    let z = w(-210, 225),
      xe = w(-110, 108),
      Se = heightAt(z, xe);
    if (Se < 3.2 || Se > 64 || ti(z, xe) < 0.8 || z > AIRPORT.x0 - 3 && z < AIRPORT.x1 + 3 && xe > AIRPORT.z0 - 14 && xe < AIRPORT.z1 + 3 || _s.some(Xe => Xe.ok && Math.hypot(z - Xe.x, xe - Xe.z) < Xe.r) || Math.hypot(z - SPOT.seongeup.x - 13, xe - SPOT.seongeup.z - 15) < 7 || SPOTS.some(Xe => Math.hypot(z - Xe.at.x, xe - Xe.at.z) < 4)) continue;
    if (np.some(Xe => Math.hypot(z - Xe.x, xe - Xe.z) < Xe.r * 0.95)) {
      ee.push({
        x: z,
        y: Se - 0.05,
        z: xe,
        rot: t() * 6.28,
        s: 1.1 + t() * 0.8
      });
      continue;
    }
    if (Math.abs(z - SPOT.osulloc.x) < 20 && Math.abs(xe - SPOT.osulloc.z - 6) < 16) continue;
    if ((Math.hypot(z - 195, xe + 30) < 18 || Math.hypot(z + 116, xe - 70) < 11) && Se < 10 && sp(z, xe) < 0.25 && Math.hypot(z - Es.x, xe - Es.z) > Es.r * 1.25) {
      t() < 0.45 && ce.push({
        x: z,
        y: Se - 0.05,
        z: xe,
        rot: t() * 6.28,
        s: 0.9 + t() * 0.5
      });
      continue;
    }
    t() < 0.5 && J.push({
      x: z,
      y: Se - 0.05,
      z: xe,
      rot: t() * 6.28,
      s: 0.7 + t() * 0.7
    });
  }
  v(Q$, te, J, null, false, 75), v(Q$, B, ee, null, false, 90), v(Q$, W, ce, null, false, 110);
  let Me = new Zi(0.8, 0),
    K = new StdMat({
      color: new Color(0.13, 0.125, 0.12),
      roughness: 0.95,
      flatShading: true
    }),
    X = [];
  for (let oe = 0; oe < 17e3 * E; oe++) {
    let z = w(-225, 250),
      xe = w(-120, 120),
      Se = heightAt(z, xe);
    Se < -0.8 || Se > 1.8 || ip(z, xe) > 0.2 || t() > 0.3 || X.push({
      x: z,
      y: Se,
      z: xe,
      rot: t() * 6.28,
      s: 0.4 + t() * 1.1
    });
  }
  v(Me, K, X, null, true, 140);
  function Te(oe, z) {
    for (let xe of g) {
      let Se = xe.userData.cull;
      if (!Se) continue;
      let Ge = Math.hypot(Se.x - oe, Se.z - z) - y * 0.71;
      xe.visible = Ge < Se.far;
    }
  }
  return {
    trees: x.filter(q => !transitClear(q.x, q.z, true)),
    groups: g,
    cull: Te,
    count: {
      palms: S.flat().length,
      broad: H.flat().length,
      cedar: N.length,
      fir: R.length,
      bush: de.length,
      grass: J.length,
      reed: ee.length,
      canola: ce.length,
      rocks: X.length
    }
  };
}
function P3() {
  let [i, e] = xc(128, 128),
    t = rng(19);
  for (let n = 0; n < 30; n++) {
    let s = 8 + t() * 112,
      r = 50 + t() * 70;
    e.strokeStyle = `hsl(${85 + t() * 20},50%,${28 + t() * 15}%)`, e.lineWidth = 2.5, e.beginPath(), e.moveTo(s, 128), e.lineTo(s + (t() - 0.5) * 10, 128 - r), e.stroke();
  }
  for (let n = 0; n < 70; n++) {
    let s = 6 + t() * 116,
      r = 6 + t() * 60;
    e.fillStyle = `hsl(${50 + t() * 8},95%,${52 + t() * 12}%)`, e.beginPath(), e.arc(s, r, 3 + t() * 4, 0, Math.PI * 2), e.fill();
  }
  return ju(i);
}
function bo(i, e) {
  let t = document.createElement("canvas");
  return t.width = i, t.height = e, [t, t.getContext("2d")];
}
var Qu = '"Jua","Apple SD Gothic Neo","Malgun Gothic",sans-serif',
  yc = (i, e = 1, t = 1) => {
    let n = new CanvasTex(i);
    return n.colorSpace = SRGB, n.wrapS = n.wrapT = Yn, n.repeat.set(e, t), n.anisotropy = 8, n;
  },
  op = null;
function Ai() {
  if (op) return op;
  let i = rng(5),
    [e, t] = bo(256, 256);
  t.fillStyle = "#f4f1ea", t.fillRect(0, 0, 256, 256);
  for (let M = 0; M < 2500; M++) {
    let S = 225 + i() * 30;
    t.fillStyle = `rgba(${S},${S - 3},${S - 10},0.5)`, t.fillRect(i() * 256, i() * 256, 2, 2);
  }
  let n = new StdMat({
      map: yc(e, 2, 2),
      roughness: 0.85
    }),
    [s, r] = bo(256, 256);
  for (let M = 0; M < 256; M += 16) {
    let S = 0.85 + i() * 0.25;
    r.fillStyle = `rgb(${172 * S | 0},${118 * S | 0},${74 * S | 0})`, r.fillRect(M, 0, 16, 256), r.fillStyle = "rgba(60,35,18,0.55)", r.fillRect(M + 14, 0, 2, 256);
  }
  let o = new StdMat({
      map: yc(s, 1, 1),
      roughness: 0.75
    }),
    [a, l] = bo(256, 256);
  l.fillStyle = "#4a4744", l.fillRect(0, 0, 256, 256);
  for (let M = 0; M < 120; M++) {
    let S = 55 + i() * 45;
    l.fillStyle = `rgb(${S},${S - 2},${S - 4})`, l.beginPath(), l.ellipse(i() * 256, i() * 256, 10 + i() * 18, 7 + i() * 10, i() * 3, 0, 7), l.fill(), l.strokeStyle = "rgba(25,25,25,0.6)", l.lineWidth = 2, l.stroke();
  }
  let c = new StdMat({
      map: yc(a, 2, 1),
      roughness: 0.95
    }),
    h = new StdMat({
      color: 9421788,
      roughness: 0.05,
      metalness: 0.35,
      envMapIntensity: 1.6
    }),
    f = new StdMat({
      color: 3815996,
      roughness: 0.4,
      metalness: 0.4
    }),
    [u, d] = bo(256, 256);
  for (let M = 0; M < 256; M += 32) for (let S = 0; S < 256; S += 32) d.fillStyle = (S + M) % 64 ? "#c8642f" : "#bd5a28", d.fillRect(S + M / 32 % 2 * 16, M, 32, 32), d.fillStyle = "rgba(80,30,10,0.4)", d.fillRect(S, M + 28, 256, 4);
  let p = new StdMat({
      map: yc(u, 3, 3),
      roughness: 0.7
    }),
    x = new StdMat({
      color: 4179677,
      roughness: 0.05,
      metalness: 0.1,
      emissive: new Color(0.02, 0.12, 0.16)
    }),
    m = new StdMat({
      map: yc(s, 3, 3),
      roughness: 0.8
    }),
    g = new StdMat({
      color: 5068128,
      roughness: 0.6
    }),
    y = new StdMat({
      color: 3108789,
      roughness: 0.5
    }),
    v = new StdMat({
      color: 14710586,
      roughness: 0.55
    }),
    E = new BasicMat({
      color: new Color(3.2, 2.6, 1.4)
    }),
    _ = new StdMat({
      color: 16777215,
      roughness: 0.4
    }),
    w = new StdMat({
      color: 15918799,
      roughness: 0.8,
      side: Ct
    });
  return op = {
    stucco: n,
    wood: o,
    basalt: c,
    glass: h,
    frame: f,
    tile: p,
    pool: x,
    deck: m,
    roofDark: g,
    roofBlue: y,
    roofOrange: v,
    lamp: E,
    white: _,
    canvasCloth: w
  }, op;
}
function Oe(i, e, t, n, s, r, o, a, l = 0) {
  let c = new Mesh(new BoxGeo(e, t, n), s);
  return c.position.set(r, o, a), c.rotation.y = l, c.castShadow = true, c.receiveShadow = true, i.add(c), c;
}
function Or(i, e, t, n, s, r, o = 0, a = 4) {
  let l = Ai();
  Oe(i, e, t, 0.08, l.glass, n, s, r, o);
  let c = new Group();
  c.position.set(n, s, r), c.rotation.y = o, i.add(c);
  for (let h = 0; h <= a; h++) Oe(c, 0.07, t, 0.12, l.frame, -e / 2 + h * e / a, 0, 0);
  Oe(c, e, 0.07, 0.12, l.frame, 0, t / 2, 0), Oe(c, e, 0.07, 0.12, l.frame, 0, -t / 2, 0);
}
function ap(i, e, t, n, s, r = 0, o = true) {
  let a = Ai();
  if (o) {
    let l = Oe(i, e, 0.9, 0.05, new StdMat({
      color: 12575728,
      transparent: true,
      opacity: 0.45,
      roughness: 0.05
    }), t, n + 0.45, s, r);
    l.castShadow = false;
  }
  Oe(i, e, 0.06, 0.08, a.frame, t, n + 0.92, s, r);
}
function lp(i, e, t, n = 10, s = 0.5) {
  let r = Ai(),
    o = [];
  for (let l = 0; l <= n; l++) {
    let c = l / n;
    o.push(new Vec3(e.x + (t.x - e.x) * c, e.y + (t.y - e.y) * c - Math.sin(c * Math.PI) * s, e.z + (t.z - e.z) * c));
  }
  let a = new oi(new lt().setFromPoints(o), new _n({
    color: 3355443
  }));
  i.add(a);
  for (let l of o) {
    let c = new Mesh(new SphereGeo(0.06, 6, 4), r.lamp);
    c.position.copy(l), c.position.y -= 0.06, i.add(c);
  }
}
function Ia(i, e, t, n, s, r, o = 0, a = 2.6, l = "#2e2a26") {
  let [c, h] = bo(512, 160);
  h.fillStyle = l, h.fillRect(0, 0, 512, 160);
  let f = l === "#ffffff";
  h.fillStyle = f ? "#2b4a6b" : "#fff7e8", h.font = `68px ${Qu}`, h.textAlign = "center", h.textBaseline = "middle", h.fillText(e, 256, t ? 64 : 82, 480), t && (h.font = `30px ${Qu}`, h.fillStyle = f ? "#e0773a" : "#f5c27a", h.fillText(t, 256, 124, 480));
  let u = new CanvasTex(c);
  u.colorSpace = SRGB;
  let d = new Mesh(new Zt(a, a * 160 / 512), new StdMat({
    map: u,
    roughness: 0.6,
    emissive: new Color(0.08, 0.07, 0.06)
  }));
  return d.position.set(n, s, r), d.rotation.y = o, i.add(d), d;
}
function zn(i, e) {
  let t = new Lt();
  return t.position.set(e.x || 0, e.y || 0, e.z || 0), e.ry && (t.rotation.y = e.ry), t.userData.surf = e, i.add(t), t;
}
function To(i, e) {
  let t = new Lt();
  return t.position.set(e.x || 0, 0, e.z || 0), t.userData.wall = e, i.add(t), t;
}
function tf(i, e, t, n, s, r = false) {
  let o = new Lt();
  return o.position.set(e, t, n), o.rotation.y = s, o.userData.seat = {
    lie: r
  }, i.add(o), o;
}
function ef(i, e, t, n, s = 16777215) {
  let r = Ai(),
    o = new Group();
  o.position.set(e, 0, t), o.rotation.y = n, i.add(o), Oe(o, 0.7, 0.1, 1.5, r.wood, 0, 0.32, 0.2);
  let a = Oe(o, 0.7, 0.1, 0.78, r.wood, 0, 0.66, -0.78);
  a.rotation.x = 0.87, tf(o, 0, 0.45, 0.1, 0, true), Oe(o, 0.66, 0.08, 1.4, new StdMat({
    color: s,
    roughness: 0.8
  }), 0, 0.41, 0.2);
  for (let l of [-0.3, 0.3]) for (let c of [-0.5, 0.8]) Oe(o, 0.06, 0.3, 0.06, r.wood, l, 0.15, c);
}
function nf(i, e, t, n) {
  let s = Ai(),
    r = new Group();
  r.position.set(e, 0, t), i.add(r);
  let o = new Mesh(new CylGeo(0.04, 0.04, 2.5, 6), s.wood);
  o.position.y = 1.25, r.add(o);
  let a = new Mesh(new ConeGeo(1.5, 0.5, 8, 1, true), new StdMat({
    color: n,
    roughness: 0.8,
    side: Ct
  }));
  return a.position.y = 2.45, a.castShadow = true, r.add(a), zn(r, {
    y: 2.55,
    r: 1.35,
    top: true
  }), r;
}
function Gi(i, e, t, n, s = 1) {
  let r = new Mesh(new CylGeo(0.28 * s, 0.22 * s, 0.4 * s, 10), new StdMat({
    color: 13220259,
    roughness: 0.8
  }));
  r.position.set(e, t + 0.2 * s, n), i.add(r);
  let o = new Mesh(new bi(0.42 * s, 0), new StdMat({
    color: 5216826,
    roughness: 0.8,
    flatShading: true
  }));
  o.position.set(e, t + 0.75 * s, n), o.scale.y = 1.3, o.castShadow = true, i.add(o);
}
function vM(i = "제주 감성 숙소", e = "JEJU STAY", t = false) {
  let n = Ai(),
    s = new Group();
  Oe(s, 9.5, 0.9, 7.5, n.basalt, 0, -0.1, 0), Oe(s, 8, 3, 6, n.stucco, 0, 1.85, 0), Oe(s, 3.2, 3, 0.12, n.wood, -2.4, 1.85, 3.02), Or(s, 4.2, 2.4, 1.6, 1.6, 3.05, 0, 3), Oe(s, 5.5, 2.8, 5, n.stucco, -1.2, 4.75, -0.5), Or(s, 3.6, 2, -1.2, 4.6, 2.05, 0, 3), Oe(s, 5.9, 0.22, 5.4, n.white, -1.2, 6.22, -0.5), Oe(s, 8.3, 0.18, 6.3, n.white, 0, 3.42, 0), ap(s, 2.4, 2.75, 3.45, 2.9), ap(s, 5.6, 2.75, 3.45, 0.2, Math.PI / 2), Oe(s, 2.4, 0.06, 5.6, n.deck, 2.75, 3.53, 0.2), nf(s, 2.75, 1.2, 15918799), s.children[s.children.length - 1].position.y = 3.55, ef(s, 2.4, -1.4, 0.2), s.children[s.children.length - 1].position.y = 3.55, Oe(s, 8, 0.14, 2.6, n.deck, 0, 0.42, 4.4), Gi(s, -3.4, 0.5, 5.2), Gi(s, 3.4, 0.5, 5.2, 0.8), lp(s, new Vec3(-3.8, 3.2, 3.2), new Vec3(-3.8, 2.6, 5.6), 6, 0.3), lp(s, new Vec3(3.8, 3.2, 3.2), new Vec3(3.8, 2.6, 5.6), 6, 0.3);
  for (let r of [-3.8, 3.8]) Oe(s, 0.1, 2.6, 0.1, n.wood, r, 1.7, 5.6);
  if (Ia(s, i, e, -2.4, 2.4, 3.1, 0, 2.6), zn(s, {
    y: 0.35,
    hw: 4.75,
    hd: 3.75
  }), zn(s, {
    z: 4.4,
    y: 0.49,
    hw: 4,
    hd: 1.3
  }), zn(s, {
    y: 3.51,
    hw: 4.15,
    hd: 3.15,
    top: true
  }), zn(s, {
    x: -1.2,
    z: -0.5,
    y: 6.33,
    hw: 2.95,
    hd: 2.7,
    top: true
  }), To(s, {
    hw: 4,
    hd: 3,
    top: 3.45
  }), To(s, {
    x: -1.2,
    z: -0.5,
    hw: 2.75,
    hd: 2.5,
    top: 6.3
  }), t) {
    Oe(s, 9.5, 0.9, 5.2, n.basalt, 0, -0.1, -6.3), Oe(s, 8.8, 0.14, 4.8, n.deck, 0, 0.42, -6.3);
    let o = new Mesh(new BoxGeo(5.2, 0.12, 2.6), n.pool);
    o.position.set(-1.3, 0.52, -6.3), s.add(o), Oe(s, 5.6, 0.1, 0.2, n.white, -1.3, 0.55, -6.3 + 1.4), Oe(s, 5.6, 0.1, 0.2, n.white, -1.3, 0.55, -6.3 - 1.4);
    for (let a of [-4.2, 1.6]) Oe(s, 0.2, 0.1, 3, n.white, a, 0.55, -6.3);
    for (let [a, l] of [[-4.35, -6.3 + 2.45], [4.35, -6.3 + 2.45]]) Oe(s, 0.16, 2.6, 0.16, n.wood, a, 1.8, l);
    Oe(s, 9.2, 0.18, 5.2, n.white, 0, 3.08, -6.3), Oe(s, 9.25, 0.14, 5.25, n.wood, 0, 2.94, -6.3);
    for (let [a, l] of [[-4.35, -6.3 - 2.45], [4.35, -6.3 - 2.45]]) Oe(s, 0.16, 2.6, 0.16, n.wood, a, 1.8, l);
    for (let a of [-6.3 - 0.9, -6.3 + 0.8]) ef(s, 2.9, a, -Math.PI / 2, 16777215), s.children[s.children.length - 1].position.y = 0.49;
    Gi(s, 3.7, 0.49, -6.3 - 2, 1.1), Gi(s, -3.8, 0.49, -6.3 - 1.9, 0.9), Gi(s, 3.7, 0.49, -6.3 + 2, 0.8);
    for (let a of [-3, -1.3, 0.4]) {
      let l = new Mesh(new SphereGeo(0.14, 10, 8), n.lamp);
      l.position.set(a, 2.6, -6.3), s.add(l);
    }
    return zn(s, {
      z: -6.3,
      y: 0.49,
      hw: 4.3,
      hd: 2.4
    }), zn(s, {
      z: -6.3,
      y: 3.17,
      hw: 4.6,
      hd: 2.6,
      top: true
    }), {
      group: s,
      w: 9.5,
      d: 18,
      front: 5.7
    };
  }
  return {
    group: s,
    w: 9.5,
    d: 8,
    front: 5.7
  };
}
function MM(i = "바당 펜션", e = "blue") {
  let t = Ai(),
    n = new Group();
  Oe(n, 10, 0.9, 8, t.basalt, 0, -0.1, 0), Oe(n, 7, 1.2, 5.4, t.basalt, 0, 0.95, 0), Oe(n, 7, 1.7, 5.4, t.stucco, 0, 2.4, 0);
  let s = e === "blue" ? ["#245a9e", "#173d6e"] : e === "orange" ? ["#c8602a", "#94441a"] : ["#454c56", "#2c3138"],
    [r, o] = bo(256, 256);
  o.fillStyle = s[1], o.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 8; y++) for (let v = -1; v < 9; v++) {
    let E = v * 32 + y % 2 * 16,
      _ = y * 32,
      w = o.createLinearGradient(0, _, 0, _ + 32);
    w.addColorStop(0, s[0]), w.addColorStop(1, s[1]), o.fillStyle = w, o.beginPath(), o.moveTo(E, _), o.lineTo(E + 32, _), o.lineTo(E + 32, _ + 22), o.quadraticCurveTo(E + 16, _ + 34, E, _ + 22), o.closePath(), o.fill(), o.strokeStyle = "rgba(0,0,0,0.25)", o.lineWidth = 2, o.stroke();
  }
  let a = new StdMat({
      map: yc(r, 3, 2),
      roughness: 0.9,
      metalness: 0,
      envMapIntensity: 0.3
    }),
    l = 2.3,
    c = 4,
    h = 3.25,
    f = 6.9,
    u = Math.atan2(l, c),
    d = Math.hypot(l, c) + 0.45;
  for (let y of [-1, 1]) {
    let v = new Mesh(new BoxGeo(d, 0.16, f), [t.white, t.white, a, t.white, t.white, t.white]);
    v.position.set(y * (c / 2 + 0.2), h + l / 2 - 0.1, 0), v.rotation.z = -y * u, v.castShadow = true, n.add(v);
    for (let E of [-f / 2, f / 2]) {
      let _ = new Mesh(new BoxGeo(d, 0.26, 0.1), t.white);
      _.position.set(y * (c / 2 + 0.2), h + l / 2 - 0.12, E), _.rotation.z = -y * u, n.add(_);
    }
    Oe(n, 0.12, 0.2, f, t.white, y * (c + 0.42), h - 0.18, 0);
  }
  let p = new Mesh(new CylGeo(0.13, 0.13, f + 0.1, 10), t.white);
  p.rotation.x = Math.PI / 2, p.position.set(0, h + l + 0.02, 0), n.add(p);
  let x = new Sn();
  x.moveTo(-3.5, 0), x.lineTo(3.5, 0), x.lineTo(0, 2), x.lineTo(-3.5, 0);
  for (let y of [-2.71, 2.71]) {
    let v = new Mesh(new gs(x), t.wood);
    v.position.set(0, 3.25, y), y < 0 && (v.rotation.y = Math.PI), n.add(v);
  }
  let m = new Mesh(new Ln(0.45, 20), t.glass);
  m.position.set(0, 4.3, 2.75), n.add(m);
  let g = new Mesh(new on(0.47, 0.06, 6, 24), t.white);
  g.position.set(0, 4.3, 2.76), n.add(g);
  {
    let y = new Group();
    y.position.set(2, h + 1, 0.6), n.add(y), Oe(y, 1.2, 1, 1.1, t.stucco, 0, 0.5, 0);
    let v = new Mesh(new Zt(0.75, 0.6), t.glass);
    v.position.set(0.61, 0.5, 0), v.rotation.y = Math.PI / 2, y.add(v);
    for (let E of [-1, 1]) {
      let _ = new Mesh(new BoxGeo(1.5, 0.08, 0.8), a);
      _.position.set(0.05, 1.18, E * 0.3), _.rotation.x = E * 0.7, y.add(_);
    }
  }
  Oe(n, 0.6, 1.6, 0.6, t.basalt, -2.2, h + 1.6, -1.6), Oe(n, 0.75, 0.12, 0.75, t.white, -2.2, h + 2.42, -1.6), Or(n, 3.4, 2.3, 0.9, 1.85, 2.75, 0, 2), Oe(n, 1.1, 2.1, 0.1, t.wood, -2.2, 1.45, 2.74), Oe(n, 9, 0.14, 2.8, t.deck, 0, 0.42, 4.1);
  for (let y = 0; y < 6; y++) Oe(n, 0.06, 0.8, 0.06, t.wood, -4.4 + y * 1.76, 0.85, 5.45);
  Oe(n, 9, 0.06, 0.08, t.wood, 0, 1.25, 5.45), Oe(n, 1.2, 0.08, 0.8, t.white, 2.8, 1.2, 4.1), Oe(n, 0.08, 0.75, 0.08, t.frame, 2.8, 0.85, 4.1);
  for (let y of [2.1, 3.5]) Oe(n, 0.45, 0.45, 0.45, t.wood, y, 0.72, 4.1), tf(n, y, 0.95, 4.1, y < 2.8 ? Math.PI / 2 : -Math.PI / 2);
  Gi(n, -3.8, 0.5, 4.8, 0.9), Ia(n, i, "감성 펜션", -2.2, 2.85, 2.8, 0, 1.6, "#3b2a1a"), zn(n, {
    y: 0.35,
    hw: 5,
    hd: 4
  }), zn(n, {
    z: 4.1,
    y: 0.49,
    hw: 4.5,
    hd: 1.4
  }), zn(n, {
    y: 3.42,
    hw: 4.3,
    hd: 3.4,
    rise: 2.3,
    top: true
  }), To(n, {
    hw: 3.5,
    hd: 2.7,
    top: 3.3
  });
  for (let y of [2.1, 3.5]);
  return {
    group: n,
    w: 10,
    d: 9,
    front: 5.5
  };
}
function EM(i = "함께 리조트", e = "JEJU RESORT & SPA") {
  let t = Ai(),
    n = new Group();
  Oe(n, 26, 1, 20, t.basalt, 0, -0.2, 0);
  let s = 22,
    r = 7,
    o = 3,
    a = 3,
    l = -5;
  for (let f = 0; f < o; f++) {
    let u = 0.3 + f * a + a / 2;
    Oe(n, s, a, r, t.stucco, 0, u, l);
    for (let d = 0; d < 6; d++) {
      let p = -s / 2 + 1.9 + d * 3.7;
      Or(n, 2.6, 2.1, p, u - 0.1, l + r / 2 + 0.05, 0, 2), Or(n, 2, 1.6, p, u, l - r / 2 - 0.05, 0, 2), f > 0 && (Oe(n, 3.2, 0.14, 1.4, t.white, p, u - a / 2 + 0.07, l + r / 2 + 0.65), ap(n, 3.2, p, u - a / 2 + 0.07, l + r / 2 + 1.35));
    }
    Oe(n, s + 0.4, 0.2, r + 0.4, t.white, 0, 0.3 + (f + 1) * a, l);
  }
  let c = 0.3 + o * a;
  Oe(n, s + 2.4, 0.35, r + 2.4, t.white, 0, c + 0.2, l), Oe(n, s + 2.5, 0.22, r + 2.5, t.wood, 0, c + 0, l), Oe(n, 8, 2.6, 5.4, t.stucco, 0, c + 1.65, l), Or(n, 5.4, 1.8, 0, c + 1.6, l + 2.75, 0, 4);
  {
    let d = Math.atan2(3, 4.6),
      p = Math.hypot(3, 4.6) + 0.5;
    for (let g of [-1, 1]) {
      let y = new Mesh(new BoxGeo(p, 0.2, 6.6), [t.white, t.white, t.tile, t.white, t.white, t.white]);
      y.position.set(g * (4.6 / 2 + 0.2), c + 2.95 + 3 / 2, l), y.rotation.z = -g * d, y.castShadow = true, n.add(y);
    }
    let x = new Sn();
    x.moveTo(-4, 0), x.lineTo(4, 0), x.lineTo(0, 3), x.lineTo(-4, 0);
    for (let g of [-2.71, 2.71]) {
      let y = new Mesh(new gs(x), t.wood);
      y.position.set(0, c + 2.95, l + g), g < 0 && (y.rotation.y = Math.PI), n.add(y);
    }
    let m = new Mesh(new CylGeo(0.15, 0.15, 6.8, 10), t.white);
    m.rotation.x = Math.PI / 2, m.position.set(0, c + 2.97 + 3, l), n.add(m);
  }
  Ia(n, i, e, 0, c + 3.6, l + 2.8, 0, 3.6, "#1d3557");
  for (let f of [-1, 1]) {
    let u = f * 7.5;
    for (let [d, p] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) Oe(n, 0.16, 2.2, 0.16, t.wood, u + d, c + 1.47, l + p);
    for (let d = 0; d < 7; d++) Oe(n, 5.2, 0.12, 0.14, t.wood, u, c + 2.6, l - 2.6 + d * 0.86);
    Gi(n, u - 2, c + 0.38, l + 2, 1), Gi(n, u + 2, c + 0.38, l + 2, 1), ap(n, 6, u, c + 0.37, l + 3.6);
  }
  Oe(n, 6, 0.25, 3, t.wood, 0, 3.4, -0.2);
  for (let f of [-2.8, 2.8]) Oe(n, 0.25, 3.1, 0.25, t.wood, f, 1.85, 1.1);
  Oe(n, 16, 0.3, 9, t.deck, 0, 0.45, 5.8);
  let h = new Mesh(new BoxGeo(11, 0.2, 4.6), t.pool);
  h.position.set(-1.5, 0.55, 6), n.add(h), Oe(n, 11.4, 0.12, 0.2, t.white, -1.5, 0.62, 3.6), Oe(n, 11.4, 0.12, 0.2, t.white, -1.5, 0.62, 8.4);
  for (let f = 0; f < 5; f++) ef(n, -6 + f * 2.4, 9.4, 0, [16777215, 9425896, 16777215, 16765066, 16777215][f]), n.children[n.children.length - 1].position.y = 0.6;
  for (let [f, u] of [[-4.8, 15918799], [0, 3117016], [4.8, 15918799]]) nf(n, f, 10.1, u), n.children[n.children.length - 1].position.y = 0.6;
  return lp(n, new Vec3(-8, 4, 1.8), new Vec3(8, 4, 1.8), 16, 0.8), zn(n, {
    y: 0.3,
    hw: 13,
    hd: 10
  }), zn(n, {
    z: 5.8,
    y: 0.6,
    hw: 8,
    hd: 4.5
  }), zn(n, {
    z: l,
    y: c + 0.38,
    hw: s / 2 + 1.2,
    hd: r / 2 + 1.2,
    top: true
  }), zn(n, {
    z: l,
    y: c + 3.1,
    hw: 4.6,
    hd: 3.3,
    rise: 3,
    top: true
  }), To(n, {
    z: l,
    hw: s / 2 + 0.2,
    hd: r / 2 + 0.2,
    top: c + 0.3
  }), To(n, {
    z: l,
    hw: 4,
    hd: 2.7,
    top: c + 2.9
  }), {
    group: n,
    w: 26,
    d: 20,
    front: 10,
    stairX: 9.5,
    palms: [[-11, 7], [11, 7], [-11, 1], [11, 1]]
  };
}
function _M(i = "바당 카페", e = "OCEAN VIEW CAFE") {
  let t = Ai(),
    n = new Group();
  Oe(n, 11, 0.9, 9, t.basalt, 0, -0.1, 0);
  let s = new Mesh(new CylGeo(4, 4, 3.25, 32, 1, false, Math.PI * 0.5, Math.PI), t.stucco);
  s.position.set(0, 1.95, -1), s.castShadow = true, n.add(s);
  let r = new StdMat({
      color: 10474214,
      roughness: 0.05,
      metalness: 0.3,
      transparent: true,
      opacity: 0.55,
      side: Ct,
      envMapIntensity: 1.6
    }),
    o = new Mesh(new CylGeo(3.96, 3.96, 3.25, 32, 1, true, -Math.PI * 0.5, Math.PI), r);
  o.position.set(0, 1.95, -1), n.add(o);
  for (let f = 0; f <= 10; f++) {
    if (f === 5) continue;
    let u = -Math.PI * 0.5 + f / 10 * Math.PI,
      d = Oe(n, 0.08, 3.25, 0.1, t.frame, Math.sin(u) * 3.98, 1.95, -1 + Math.cos(u) * 3.98, u);
  }
  for (let f of [0.38, 2.75, 3.52]) {
    let u = new Mesh(new on(3.99, 0.045, 6, 48, Math.PI), t.frame);
    u.rotation.x = Math.PI / 2, u.rotation.z = Math.PI, u.position.set(0, f, -1), n.add(u);
  }
  let a = new Mesh(new CylGeo(4.5, 4.5, 0.3, 40), t.white);
  a.position.set(0, 3.72, -1), a.castShadow = true, n.add(a);
  let l = new Mesh(new CylGeo(4.52, 4.52, 0.16, 40, 1, true), t.wood);
  l.position.set(0, 3.62, -1), n.add(l);
  let c = new Mesh(new on(4.2, 0.04, 6, 48), t.lamp);
  c.rotation.x = Math.PI / 2, c.position.set(0, 3.55, -1), n.add(c), Oe(n, 7.9, 3.2, 0.2, t.stucco, 0, 1.95, -1), Oe(n, 4.2, 1.05, 0.9, t.wood, -0.6, 0.88, 0), Oe(n, 4.4, 0.08, 1.05, t.white, -0.6, 1.43, 0);
  {
    let [f, u] = bo(256, 160);
    u.fillStyle = "#2e3a33", u.fillRect(0, 0, 256, 160), u.fillStyle = "#f5e6c8", u.font = `30px ${Qu}`, u.textAlign = "center", u.fillText("MENU", 128, 34), u.font = `22px ${Qu}`, ["한라봉 에이드", "제주 말차 라떼", "우도 땅콩 라떼", "감귤 케이크"].forEach((x, m) => u.fillText(x, 128, 70 + m * 24));
    let d = new CanvasTex(f);
    d.colorSpace = SRGB;
    let p = new Mesh(new Zt(2.2, 1.4), new StdMat({
      map: d,
      emissive: new Color(0.1, 0.1, 0.08)
    }));
    p.position.set(-0.6, 2.45, -0.88), n.add(p);
  }
  for (let f of [1.9, 2.9]) for (let u of [1.6, 2.2]) {
    Oe(n, 0.9, 0.05, 0.25, t.wood, f, u, -0.78);
    for (let d = 0; d < 3; d++) {
      let p = new Mesh(new CylGeo(0.06, 0.05, 0.12, 8), [t.white, new StdMat({
        color: 16747066
      })][d % 2]);
      p.position.set(f - 0.3 + d * 0.3, u + 0.09, -0.78), n.add(p);
    }
  }
  for (let f of [-2, -0.6, 0.8]) {
    let u = new Mesh(new CylGeo(0.01, 0.01, 1, 4), t.frame);
    u.position.set(f, 2.95, 0.6), n.add(u);
    let d = new Mesh(new ConeGeo(0.22, 0.25, 12, 1, true), new StdMat({
      color: 14725216,
      side: Ct
    }));
    d.position.set(f, 2.42, 0.6), n.add(d);
    let p = new Mesh(new SphereGeo(0.08, 8, 6), t.lamp);
    p.position.set(f, 2.32, 0.6), n.add(p);
  }
  Gi(n, 2.6, 0.35, 1.6, 1.1), Gi(n, -3, 0.35, 1, 0.9), Oe(n, 1.6, 2.4, 0.05, t.frame, 0, 1.55, 2.99), Oe(n, 1.45, 2.25, 0.06, new StdMat({
    color: 12575728,
    transparent: true,
    opacity: 0.5
  }), 0, 1.55, 3);
  for (let f of [-0.12, 0.12]) Oe(n, 0.04, 0.6, 0.06, t.wood, f, 1.5, 3.06);
  Oe(n, 10, 0.14, 3.4, t.deck, 0, 0.42, 3.4);
  for (let [f, u] of [[-3.4, 15918799], [3.6, 16747066]]) {
    nf(n, f, 3.8, u), n.children[n.children.length - 1].position.y = 0.48, Oe(n, 0.8, 0.06, 0.8, t.white, f, 1.2, 3.8);
    for (let d of [-0.7, 0.7]) Oe(n, 0.4, 0.45, 0.4, t.wood, f + d, 0.72, 3.8), tf(n, f + d, 0.95, 3.8, d < 0 ? Math.PI / 2 : -Math.PI / 2);
  }
  lp(n, new Vec3(-4.8, 3.4, 2.4), new Vec3(4.8, 3.4, 2.4), 14, 0.5);
  for (let f of [-4.8, 4.8]) {
    Oe(n, 0.14, 3.6, 0.14, t.dark || t.wood, f, 1.95, 2.4), Oe(n, 0.34, 0.1, 0.34, t.dark || t.wood, f, 3.78, 2.4);
    let u = new Mesh(new SphereGeo(0.16, 10, 8), new BasicMat({
      color: new Color(3, 2.4, 1.4)
    }));
    u.position.set(f, 3.6, 2.4), n.add(u);
  }
  Ia(n, i, e, 0, 4.45, 2.9, 0, 3.2, "#ffffff");
  let h = (() => {
    let [f, u] = bo(128, 48);
    u.fillStyle = "#1b1b1b", u.fillRect(0, 0, 128, 48), u.fillStyle = "#ff5f8f", u.font = `30px ${Qu}`, u.textAlign = "center", u.fillText("OPEN", 64, 35);
    let d = new CanvasTex(f);
    return d.colorSpace = SRGB, new Mesh(new Zt(0.8, 0.3), new BasicMat({
      map: d,
      color: new Color(1.6, 1.6, 1.6)
    }));
  })();
  return h.position.set(1.4, 2.4, 2.75), h.rotation.y = 0.35, n.add(h), zn(n, {
    y: 0.35,
    hw: 5.5,
    hd: 4.5
  }), zn(n, {
    z: 3.4,
    y: 0.49,
    hw: 5,
    hd: 1.7
  }), zn(n, {
    z: -1,
    y: 3.87,
    r: 4.4,
    top: true
  }), To(n, {
    z: -1,
    r: 4.05,
    top: 3.6
  }), {
    group: n,
    w: 11,
    d: 9,
    front: 5.1
  };
}
function ci(i, e) {
  let t = document.createElement("canvas");
  return t.width = i, t.height = e, [t, t.getContext("2d")];
}
function li(i, e = 1, t = 1, n = true) {
  let s = new CanvasTex(i);
  return s.colorSpace = n ? SRGB : ai, s.anisotropy = 8, s.wrapS = s.wrapT = Yn, s.repeat.set(e, t), s;
}
var vc = '"Jua","Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
function SM(i, e) {
  let [t, n] = ci(256, 256),
    s = rng(e);
  for (let r = 0; r < 256; r += 32) {
    let o = 0.85 + s() * 0.3;
    n.fillStyle = `rgb(${i[0] * o | 0},${i[1] * o | 0},${i[2] * o | 0})`, n.fillRect(0, r, 256, 32);
    for (let a = 0; a < 40; a++) n.fillStyle = `rgba(${s() < 0.5 ? "60,35,20" : "230,190,140"},${0.08 + s() * 0.12})`, n.fillRect(s() * 256, r + s() * 30, 20 + s() * 80, 1 + s() * 1.5);
    n.fillStyle = "rgba(40,22,10,0.7)", n.fillRect(0, r + 30, 256, 2);
  }
  return t;
}
function wM(i = 3, e = 1) {
  let [t, n] = ci(256, 256),
    s = rng(i);
  n.fillStyle = `rgb(${46 * e | 0},${45 * e | 0},${44 * e | 0})`, n.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 260; r++) {
    let o = s() * 256,
      a = s() * 256,
      l = 6 + s() * 22,
      c = (30 + s() * 50) * e | 0;
    n.fillStyle = `rgb(${c},${c - 2},${c - 4})`, n.beginPath(), n.ellipse(o, a, l, l * (0.6 + s() * 0.4), s() * 3, 0, Math.PI * 2), n.fill();
  }
  for (let r = 0; r < 1600; r++) n.fillStyle = "rgba(10,10,10,0.6)", n.beginPath(), n.arc(s() * 256, s() * 256, 0.8 + s() * 1.6, 0, 7), n.fill();
  return t;
}
function L3(i = 11) {
  let [e, t] = ci(256, 256),
    n = rng(i);
  t.fillStyle = "#26272a", t.fillRect(0, 0, 256, 256);
  let s = 0;
  for (; s < 256;) {
    let r = 18 + n() * 10,
      o = -n() * 20;
    for (; o < 256;) {
      let a = 22 + n() * 20,
        l = 70 + n() * 40 | 0;
      t.fillStyle = `rgb(${l},${l - 2},${l - 5})`, t.beginPath(), t.ellipse(o + a / 2, s + r / 2, a / 2 - 1.5, r / 2 - 1.5, (n() - 0.5) * 0.3, 0, 7), t.fill(), t.fillStyle = "rgba(255,255,255,0.08)", t.beginPath(), t.ellipse(o + a / 2 - 2, s + r / 2 - 3, a / 3, r / 4, 0, 0, 7), t.fill();
      for (let c = 0; c < 6; c++) t.fillStyle = "rgba(15,15,15,0.55)", t.beginPath(), t.arc(o + n() * a, s + n() * r, 0.6 + n() * 1.1, 0, 7), t.fill();
      o += a;
    }
    s += r;
  }
  return e;
}
function D3(i = 21) {
  let [e, t] = ci(256, 256),
    n = rng(i);
  t.fillStyle = "#9d9a94", t.fillRect(0, 0, 256, 256);
  for (let s = 0; s < 400; s++) {
    let r = 140 + n() * 30 | 0;
    t.fillStyle = `rgba(${r},${r - 2},${r - 6},0.25)`, t.beginPath(), t.arc(n() * 256, n() * 256, 4 + n() * 10, 0, 7), t.fill();
  }
  for (let s = 0; s < 1400; s++) t.fillStyle = `rgba(40,38,36,${0.35 + n() * 0.4})`, t.beginPath(), t.arc(n() * 256, n() * 256, 0.6 + n() * 1.4, 0, 7), t.fill();
  return e;
}
function z3() {
  let [i, e] = ci(128, 192);
  e.fillStyle = "#5a3a22", e.fillRect(0, 0, 128, 192), e.fillStyle = "#efe6cf", e.fillRect(12, 12, 104, 168), e.fillStyle = "#7a5232";
  for (let t = 12; t < 116; t += 9) e.fillRect(t, 12, 3, 168);
  for (let t of [56, 62, 68, 124, 130, 136]) e.fillRect(12, t, 104, 3);
  return e.fillStyle = "#3a2414", e.fillRect(62, 12, 4, 168), e.fillStyle = "#c9a85a", e.beginPath(), e.arc(56, 98, 4, 0, 7), e.arc(72, 98, 4, 0, 7), e.fill(), i;
}
function N3() {
  let [i, e] = ci(128, 96);
  e.fillStyle = "#5a3a22", e.fillRect(0, 0, 128, 96), e.fillStyle = "#f2e9d2", e.fillRect(10, 10, 108, 76), e.fillStyle = "#7a5232";
  for (let t = 10; t <= 118; t += 18) e.fillRect(t - 1.5, 10, 3, 76);
  for (let t = 10; t <= 86; t += 19) e.fillRect(10, t - 1.5, 108, 3);
  return e.fillStyle = "rgba(255,220,150,0.25)", e.fillRect(10, 10, 108, 76), i;
}
function H3() {
  let [i, e] = ci(256, 256),
    t = rng(9);
  e.fillStyle = "#9c8152", e.fillRect(0, 0, 256, 256);
  for (let n = 0; n < 1600; n++) {
    let s = t() * 256,
      r = t() * 256,
      o = 8 + t() * 22;
    e.strokeStyle = `hsl(${36 + t() * 10},${30 + t() * 25}%,${32 + t() * 28}%)`, e.lineWidth = 1 + t(), e.beginPath(), e.moveTo(s, r), e.lineTo(s + (t() - 0.5) * 3, r + o), e.stroke();
  }
  e.strokeStyle = "rgba(60,45,25,0.85)", e.lineWidth = 3;
  for (let n = 0; n < 256; n += 32) e.beginPath(), e.moveTo(n, 0), e.lineTo(n, 256), e.stroke(), e.beginPath(), e.moveTo(0, n), e.lineTo(256, n), e.stroke();
  return i;
}
function U3(i, e) {
  let [t, n] = ci(512, 192);
  return n.fillStyle = "#5b3b22", n.fillRect(0, 0, 512, 192), n.fillStyle = "#7a5130", n.fillRect(10, 10, 492, 172), n.fillStyle = "#fff6e0", n.font = `bold 62px ${vc}`, n.textAlign = "center", n.textBaseline = "middle", n.fillText(i, 256, e ? 78 : 96, 470), e && (n.font = `30px ${vc}`, n.fillStyle = "#f3d9a8", n.fillText(e, 256, 142, 470)), li(t, 1, 1);
}
function F3() {
  let i = new Group(),
    e = new StdMat({
      color: 16251130,
      roughness: 0.28,
      metalness: 0.15
    }),
    t = new StdMat({
      color: 13226972,
      roughness: 0.35,
      metalness: 0.2
    }),
    n = new StdMat({
      color: 16742938,
      roughness: 0.4
    }),
    s = new StdMat({
      color: 1914199,
      roughness: 0.35
    }),
    r = new StdMat({
      color: 1384491,
      roughness: 0.08,
      metalness: 0.6
    }),
    o = new StdMat({
      color: 12107462,
      roughness: 0.25,
      metalness: 0.8
    }),
    a = new StdMat({
      color: 2237995,
      roughness: 0.6
    }),
    l = (I, P, H = 0, $$ = 0, N = 0, b = i) => {
      let R = new Mesh(I, P);
      return R.position.set(H, $$, N), R.castShadow = true, R.receiveShadow = true, b.add(R), R;
    },
    c = 1.35,
    h = 3,
    f = [];
  for (let I = 0; I <= 40; I++) {
    let P = I / 40,
      H = -11 + P * 22,
      $$ = c;
    H > 7 && ($$ = c * Math.sqrt(Math.max(0, 1 - ((H - 7) / 4) ** 2))), H < -4 && ($$ = c * (1 - ((-4 - H) / 7) ** 1.5 * 0.82)), f.push(new be(Math.max($$, 1e-3), H));
  }
  let u = new Ls(f, 32);
  u.rotateX(Math.PI / 2);
  {
    let I = u.attributes.position;
    for (let P = 0; P < I.count; P++) {
      let H = I.getZ(P);
      if (H < -4) {
        let $$ = (-4 - H) / 7;
        I.setY(P, I.getY(P) + $$ * $$ * 1.05);
      }
    }
    u.computeVertexNormals();
  }
  l(u, e, 0, h, 0);
  let d = (I, P, H, $$, N = -5, b = 7) => {
    let R = new CylGeo(I, I, b - N, 32, 1, true, P, H - P);
    R.rotateX(Math.PI / 2), l(R, $$, 0, h, (N + b) / 2);
  };
  d(c + 0.01, Math.PI * 0.62, Math.PI * 1.38, t, -4, 7.2), d(c + 0.015, Math.PI * 0.42, Math.PI * 0.5, n, -4.5, 7.5), d(c + 0.015, Math.PI * 1.5, Math.PI * 1.58, n, -4.5, 7.5);
  for (let I of [-1, 1]) {
    let P = l(new BoxGeo(0.06, 0.32, 0.9), r, I * 0.88, h + 0.62, 8.35);
    P.rotation.y = I * 0.55, P.rotation.z = -I * 0.35;
  }
  l(new BoxGeo(1, 0.3, 0.06), r, 0, h + 0.75, 8.95).rotation.x = -0.6;
  let p = new ss(0.11, 0.12, 3, 8);
  for (let I of [-1, 1]) for (let P = -3.6; P <= 6.4; P += 0.62) {
    if (Math.abs(P - 5.6) < 0.4 || Math.abs(P + 2.8) < 0.4) continue;
    let H = l(p, r, I * (c - 0.02), h + 0.35, P);
    H.rotation.z = Math.PI / 2 * 0, H.scale.set(0.35, 1, 1);
  }
  for (let I of [-1, 1]) for (let P of [5.6, -2.8]) {
    let H = l(new BoxGeo(0.05, 1.25, 0.62), t, I * (c - 0.01), h + 0.05, P);
    H.material = new StdMat({
      color: 14936044,
      roughness: 0.3
    });
  }
  let x = new Sn();
  x.moveTo(0, 2.6), x.lineTo(10.5, -2.2), x.lineTo(10.5, -3), x.lineTo(0, -1.6), x.lineTo(0, 2.6);
  for (let I of [-1, 1]) {
    let P = new mi(x, {
      depth: 0.18,
      bevelEnabled: true,
      bevelSize: 0.08,
      bevelThickness: 0.08,
      bevelSegments: 2
    });
    P.rotateX(Math.PI / 2), P.translate(0, 0.09, 0), I < 0 && P.scale(-1, 1, 1);
    let H = l(P, e, I * 0.8, h - 0.75, 0.6);
    H.rotation.z = I * 0.07;
    let $$ = l(new BoxGeo(0.08, 1.1, 0.7), n, I * 11.25, h - 0.05 + 0.75, -1.95);
    $$.rotation.z = -I * 0.2;
    let N = [[0.62, -1.4], [0.7, -0.9], [0.74, 0.2], [0.72, 1.1], [0.66, 1.4]].map(([q, j]) => new be(q, j)),
      b = new Ls(N, 24);
    b.rotateX(Math.PI / 2);
    let R = I * 4.2,
      F = h - 1.55,
      U = 1.6;
    l(b, e, R, F, U), l(new on(0.66, 0.06, 8, 24), o, R, F, U + 1.4), l(new Ln(0.62, 24), a, R, F, U + 1.3);
    let ne = l(new ConeGeo(0.16, 0.35, 12), o, R, F, U + 1.4);
    ne.rotation.x = Math.PI / 2, l(new CylGeo(0.42, 0.3, 0.6, 16).rotateX(Math.PI / 2), o, R, F, U - 1.6), l(new BoxGeo(0.18, 0.8, 1.6), e, R, F + 0.65, U + 0.1), l(new CylGeo(0.74, 0.74, 0.3, 24, 1, true).rotateX(Math.PI / 2), n, R, F, U + 0.4);
  }
  let m = new Sn();
  m.moveTo(0, 1.2), m.lineTo(4.2, -0.8), m.lineTo(4.2, -1.4), m.lineTo(0, -0.9), m.lineTo(0, 1.2);
  for (let I of [-1, 1]) {
    let P = new mi(m, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 1
    });
    P.rotateX(Math.PI / 2), I < 0 && P.scale(-1, 1, 1);
    let H = l(P, e, I * 0.3, h + 0.75, -8.6);
    H.rotation.z = I * 0.1;
  }
  let g = new Sn();
  g.moveTo(0, 0), g.lineTo(-3.6, 0), g.lineTo(-5.8, 4.6), g.lineTo(-4.4, 4.6), g.lineTo(0, 0);
  let y = new mi(g, {
    depth: 0.16,
    bevelEnabled: true,
    bevelSize: 0.06,
    bevelThickness: 0.06,
    bevelSegments: 2
  });
  y.translate(0, 0, -0.08), y.rotateY(Math.PI / 2), l(y, n, 0, h + 0.9, -6.2);
  for (let I of [-1, 1]) {
    let P = l(new Ln(0.75, 24), new StdMat({
      color: 16777215,
      roughness: 0.4
    }), I * 0.15, h + 3, -9.3);
    P.rotation.y = I * Math.PI / 2;
    let H = l(new Ln(0.45, 20), new StdMat({
      color: 16747024,
      roughness: 0.4
    }), I * 0.16, h + 2.95, -9.3);
    H.rotation.y = I * Math.PI / 2;
    let $$ = l(new Ln(0.16, 10), new StdMat({
      color: 3967534
    }), I * 0.17, h + 3.38, -9.15);
    $$.rotation.y = I * Math.PI / 2, $$.scale.set(1.6, 0.8, 1);
  }
  let [v, E] = ci(1024, 160);
  E.fillStyle = "#1d3557", E.font = `64px ${vc}`, E.textAlign = "center", E.textBaseline = "middle", E.fillText("함께항공  HAMKKE AIR", 512, 84);
  let _ = new CanvasTex(v);
  _.colorSpace = SRGB;
  for (let I of [-1, 1]) {
    let P = l(new Zt(5.5, 0.86), new StdMat({
      map: _,
      transparent: true,
      roughness: 0.4
    }), I * (c + 0.03), h + 0.95, 1.6);
    P.rotation.y = I * Math.PI / 2, P.castShadow = false;
  }
  let w = new CylGeo(0.42, 0.42, 0.32, 16);
  w.rotateZ(Math.PI / 2);
  let M = (I, P, H) => {
    let $$ = H - 0.42;
    l(new CylGeo(0.1, 0.1, $$, 8), o, I, 0.42 + $$ / 2, P), l(new BoxGeo(0.62, 0.12, 0.2), o, I, 0.42, P), l(new BoxGeo(0.5, 0.25, 0.7), t, I, H - 0.08, P);
    for (let N of [-0.26, 0.26]) l(w, a, I + N, 0.42, P);
  };
  M(0, 6.6, h - c + 0.12);
  for (let I of [-1, 1]) M(I * 1.9, 0, h - 0.82 + 0.07 * 1.1);
  let S = new Group();
  S.position.set(0, 0, 5.6), i.add(S);
  for (let I = 0; I < 9; I++) l(new BoxGeo(1, 0.12, 0.42), new StdMat({
    color: 14212578,
    roughness: 0.5
  }), 0, 0.25 + I * 0.28, 0, S).position.x = 4.6 - I * 0.34;
  return l(new BoxGeo(3.4, 0.5, 1.2), new StdMat({
    color: 15263976,
    roughness: 0.5
  }), 4.9, 0.25, 0, S), i;
}
var B3 = i => (i = Math.max(0, Math.min(1, i)), i * i * (3 - 2 * i));
function bM(i) {
  let e = [],
    t = [],
    n = [],
    s = [],
    r = [],
    o = [],
    a = [],
    l = 0,
    c = 5,
    h = new Group();
  i.add(h);
  let f = rng(77),
    u = heightAt,
    d = (T, k, G, ie, Y, re = 0, de = h, V = true) => {
      let Q$ = new Mesh(T, k);
      return Q$.position.set(G, ie, Y), Q$.rotation.y = re, Q$.castShadow = V, Q$.receiveShadow = true, de.add(Q$), Q$;
    },
    p = (T, k, G, ie, Y = 0) => t.push({
      x: T,
      z: k,
      hw: G / 2 + 0.05,
      hd: ie / 2 + 0.05,
      c: Math.cos(Y),
      s: Math.sin(Y)
    }),
    x = new StdMat({
      map: li(wM(3, 1.9), 1, 1),
      roughness: 0.95
    }),
    m = new StdMat({
      map: li(wM(5, 1.4), 2, 2),
      roughness: 0.95
    }),
    g = new StdMat({
      map: li(SM([140, 100, 66], 2)),
      roughness: 0.85
    }),
    y = new StdMat({
      color: new Color(0.36, 0.24, 0.15),
      roughness: 0.9
    }),
    v = new StdMat({
      color: 15856108,
      roughness: 0.5
    }),
    E = new StdMat({
      map: li(H3(), 3, 2),
      roughness: 0.95
    }),
    _ = new StdMat({
      map: li(L3(), 2.2, 1),
      roughness: 0.95
    }),
    w = new StdMat({
      map: li(D3(), 1.5, 1.5),
      color: 14078924,
      roughness: 0.95
    }),
    M = new StdMat({
      map: li(z3()),
      roughness: 0.8
    }),
    S = new StdMat({
      map: li(N3()),
      roughness: 0.8,
      emissive: new Color(0.08, 0.06, 0.03)
    }),
    I = [];
  function P(T, k = 1, G = false) {
    let ie = G ? [...T, T[0]] : T;
    for (let Y = 0; Y < ie.length - 1; Y++) {
      let [re, de] = ie[Y],
        [V, Q$] = ie[Y + 1],
        te = Math.hypot(V - re, Q$ - de),
        B = Math.max(1, Math.round(te / 0.38));
      for (let W = 0; W < B; W++) {
        let J = (W + f() * 0.3) / B,
          ee = re + (V - re) * J,
          ce = de + (Q$ - de) * J,
          Me = u(ee, ce);
        if (!(ti(ee, ce) < 0.9)) for (let K = 0; K < Math.round(k / 0.3); K++) I.push({
          x: ee + (f() - 0.5) * 0.12,
          y: Me + 0.14 + K * 0.28,
          z: ce + (f() - 0.5) * 0.12,
          s: 0.19 + f() * 0.08,
          r: f() * 6
        });
      }
    }
  }
  function H(T, k, G, ie = 1, Y = true) {
    let re = new Group(),
      de = u(T, k);
    re.position.set(T, de, k), re.rotation.y = G, re.scale.setScalar(ie);
    let V = 5.2,
      Q$ = 3.6,
      te = 1.9;
    d(new BoxGeo(V, te, Q$), _, 0, te / 2, 0, 0, re);
    let B = new SphereGeo(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    B.scale(V * 0.64, 1.35, Q$ * 0.7), d(B, E, 0, te - 0.05, 0, 0, re), d(new BoxGeo(1.2, 1.65, 0.08), y, 0, 0.83, Q$ / 2 + 0.02, 0, re, false), d(new Zt(1, 1.5), M, 0, 0.8, Q$ / 2 + 0.07, 0, re, false), d(new BoxGeo(1.4, 0.14, 0.4), y, 0, 0.07, Q$ / 2 + 0.2, 0, re, false);
    for (let ee of [V / 2 - 1.1, -V / 2 + 1.1]) d(new BoxGeo(0.86, 0.7, 0.08), y, ee, 1.2, Q$ / 2 + 0.02, 0, re, false), d(new Zt(0.74, 0.58), S, ee, 1.2, Q$ / 2 + 0.07, 0, re, false);
    if (Y) {
      for (let ee of [-1, 1]) d(new BoxGeo(0.35, 1.3, 0.35), x, ee * 1.3, 0.65, Q$ / 2 + 4, 0, re);
      for (let ee = 0; ee < 3; ee++) {
        let ce = d(new CylGeo(0.05, 0.05, 2.9, 6), y, 0, 0.45 + ee * 0.32, Q$ / 2 + 4, 0, re);
        ce.rotation.z = Math.PI / 2;
      }
    }
    h.add(re);
    let W = Math.cos(G),
      J = Math.sin(G);
    return t.push({
      x: T,
      z: k,
      hw: V / 2 * ie + 0.1,
      hd: Q$ / 2 * ie + 0.1,
      c: W,
      s: J,
      top: de + te * ie
    }), a.push({
      x: T + J * (Q$ / 2 + 0.9) * ie,
      z: k + W * (Q$ / 2 + 0.9) * ie,
      room: "choga",
      name: "초가집"
    }), r.push({
      x: T,
      z: k,
      y: de + (te - 0.05) * ie + 0.3,
      hw: V * 0.5 * ie,
      hd: Q$ * 0.5 * ie,
      rise: 0.9 * ie,
      top: true,
      c: Math.cos(G + Math.PI / 2),
      s: Math.sin(G + Math.PI / 2)
    }), re;
  }
  let $$ = [];
  function N(T, k, G, ie = 1) {
    let Y = new Group();
    Y.position.set(T, u(T, k), k), Y.rotation.y = G, Y.scale.setScalar(ie);
    let re = [[0, 0], [0.42, 0], [0.46, 0.3], [0.42, 0.9], [0.36, 1.25], [0, 1.3]].map(([te, B]) => new be(te, B));
    d(new Ls(re, 14), w, 0, 0, 0, 0, Y), d(new SphereGeo(0.4, 16, 12), w, 0, 1.62, 0, 0, Y).scale.set(0.92, 1.12, 0.86);
    let V = d(new CylGeo(0.34, 0.42, 0.34, 14), w, 0, 2.02, -0.02, 0, Y);
    d(new SphereGeo(0.34, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), w, 0, 2.17, -0.02, 0, Y), d(new SphereGeo(0.14, 10, 8), w, 0, 1.55, 0.34, 0, Y).scale.set(1, 1.3, 0.9);
    for (let te of [-1, 1]) {
      d(new SphereGeo(0.1, 10, 8), w, te * 0.16, 1.73, 0.3, 0, Y).scale.set(1.2, 0.9, 0.7);
      let W = d(new BoxGeo(0.34, 0.12, 0.14), w, te * 0.12, te > 0 ? 0.95 : 0.75, 0.42, 0, Y);
      W.rotation.z = te * 0.15;
    }
    return d(new BoxGeo(0.22, 0.04, 0.06), y, 0, 1.38, 0.33, 0, Y, false), h.add(Y), e.push({
      x: T,
      z: k,
      r: 0.5 * ie
    }), $$.push(Y), Y;
  }
  function b(T, k, G, ie, Y) {
    let re = (Q$, te) => {
      let B = u(Q$, te),
        W = 0;
      for (let [J, ee] of [[1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2]]) W = Math.max(W, Math.abs(u(Q$ + J, te + ee) - B));
      return W;
    };
    if (re(T, k) > 0.45 || u(T, k) < 0.5) {
      let Q$ = null,
        te = 1e9;
      for (let B = 1; B <= 6; B += 1) for (let W = 0; W < 16; W++) {
        let J = W / 16 * Math.PI * 2,
          ee = T + Math.cos(J) * B,
          ce = k + Math.sin(J) * B,
          Me = u(ee, ce);
        if (Me < 0.6) continue;
        let K = re(ee, ce) * 4 + B * 0.08 + Me * 0.03;
        K < te && (te = K, Q$ = [ee, ce]);
      }
      Q$ && (T = Q$[0], k = Q$[1]);
    }
    let de = new Group();
    de.position.set(T, u(T, k), k), de.rotation.y = G;
    for (let Q$ of [-1, 1]) d(new CylGeo(0.06, 0.07, 2.2, 6), y, Q$ * 1.36, 1.1, -0.07, 0, de);
    let V = d(new BoxGeo(2.8, 0.95, 0.08), new StdMat({
      map: U3(ie, Y),
      roughness: 0.7
    }), 0, 1.75, 0, 0, de);
    h.add(de), e.push({
      x: T,
      z: k,
      r: 0.3
    });
  }
  {
    let T = AIRPORT,
      [k, G] = ci(1024, 128);
    G.fillStyle = "#3a3c40", G.fillRect(0, 0, 1024, 128);
    let ie = rng(4);
    for (let K = 0; K < 3e3; K++) G.fillStyle = `rgba(${ie() < 0.5 ? "20,20,22" : "90,90,95"},0.25)`, G.fillRect(ie() * 1024, ie() * 128, 2, 2);
    G.fillStyle = "#eeeeee";
    for (let K = 60; K < 960; K += 48) G.fillRect(K, 61, 26, 5);
    G.fillRect(0, 8, 1024, 4), G.fillRect(0, 116, 1024, 4);
    for (let K = 0; K < 8; K++) G.fillRect(14, 20 + K * 11, 30, 6), G.fillRect(980, 20 + K * 11, 30, 6);
    G.font = "bold 60px sans-serif", G.save(), G.translate(80, 64), G.rotate(Math.PI / 2), G.textAlign = "center", G.fillText("25", 0, 20), G.restore(), G.save(), G.translate(944, 64), G.rotate(-Math.PI / 2), G.textAlign = "center", G.fillText("07", 0, 20), G.restore();
    let Y = d(new BoxGeo(84, 0.12, 9), new StdMat({
      map: li(k, 1, 1),
      roughness: 0.85
    }), (T.x0 + T.x1) / 2, T.h + 0.04, T.runwayZ, 0, h, false);
    Y.material.map.wrapS = Y.material.map.wrapT = ui, r.push({
      x: (T.x0 + T.x1) / 2,
      z: T.runwayZ,
      hw: 42,
      hd: 4.5,
      y: T.h + 0.1
    }), d(new BoxGeo(84.4, 8, 27.6), new StdMat({
      color: 9276294,
      roughness: 0.95
    }), (T.x0 + T.x1) / 2, T.h - 4.02, (T.runwayZ - 4.5 + T.apronZ + 7) / 2, 0, h, false);
    let re = T.terminal,
      de = new Group();
    de.position.set(re.x, T.h, re.z), de.rotation.y = Math.PI, h.add(de);
    let V = Ai(),
      Q$ = V.glass;
    Oe(de, 38, 0.5, 15, V.white, 0, 0.25, 0), Oe(de, 34, 7, 11, new StdMat({
      color: 15330800,
      roughness: 0.5
    }), 0, 4, 0);
    for (let K of [5.56, -5.56]) Or(de, 32, 6.2, 0, 3.9, K, 0, 16);
    Oe(de, 34.6, 0.45, 12.2, V.white, 0, 4.1, 0);
    for (let K = -3; K <= 3; K++) {
      let X = new Mesh(new BoxGeo(3, 0.08, 8), V.lamp);
      X.position.set(K * 4.6, 7.2, 0), de.add(X);
    }
    {
      let K = new BoxGeo(44, 0.5, 19, 44, 1, 8),
        X = K.attributes.position;
      for (let z = 0; z < X.count; z++) {
        let xe = X.getX(z),
          Se = X.getZ(z);
        X.setY(z, X.getY(z) + Math.sin(xe * 0.28) * 0.7 + Math.cos(Se * 0.16) * 0.9 - 0.4);
      }
      K.computeVertexNormals();
      let Te = d(K, new StdMat({
        color: 16119800,
        roughness: 0.35,
        metalness: 0.15
      }), 0, 8.3, 0.5, 0, de);
      Te.receiveShadow = false;
      let oe = new Mesh(new BoxGeo(43, 0.06, 18), new StdMat({
        map: li(SM([196, 150, 102], 9), 6, 2),
        roughness: 0.7
      }));
      oe.position.set(0, 7.8, 0.5), de.add(oe);
    }
    for (let K = -5; K <= 5; K++) {
      let X = d(new CylGeo(0.22, 0.32, 7.6, 10), V.white, K * 4, 4.1, 8.6, 0, de);
      X.rotation.z = K % 2 ? 0.06 : -0.06, e.push({
        x: re.x - K * 4,
        z: re.z - 8.6,
        r: 0.35
      });
    }
    Oe(de, 10, 0.25, 3, V.wood, 0, 3.1, 7.1);
    for (let K of [-3, 0, 3]) {
      let X = new Mesh(new CylGeo(1, 1, 2.6, 16, 1, true), V.glass);
      X.position.set(K, 1.8, 5.8), de.add(X);
    }
    for (let K of [-14, -8, 8, 14]) {
      Oe(de, 4, 0.5, 2, V.basalt, K, 0.5, 11);
      for (let X = 0; X < 6; X++) {
        let Te = new Mesh(new SphereGeo(0.28, 6, 5), new StdMat({
          color: [16736143, 16765503, 16747066, 16777215][X % 4],
          roughness: 0.8
        }));
        Te.position.set(K - 1.5 + X * 0.6, 0.95, 11 + (X % 2 ? 0.4 : -0.4)), de.add(Te);
      }
      Gi(de, K, 0.75, 11, 1.4);
    }
    let te = ["#e63946", "#2a9d8f", "#f4a261", "#457b9d", "#ffb703"];
    p(re.x, re.z, 35, 12), t[t.length - 1].top = T.h + 7.9, a.push({
      x: re.x - 2,
      z: re.z - 7.3,
      room: "airport",
      name: "제주공항 터미널"
    }), zn(de, {
      z: 0.5,
      y: 8.75,
      hw: 22,
      hd: 9.5,
      top: true
    });
    let B = -50,
      W = -38,
      J = T.h;
    d(new CylGeo(1.1, 1.6, 15, 12), v, B, J + 7.5, W), d(new CylGeo(2.4, 1.8, 2.4, 10), Q$, B, J + 16, W), d(new CylGeo(2.6, 2.6, 0.4, 10), v, B, J + 17.4, W), e.push({
      x: B,
      z: W,
      r: 1.8
    });
    {
      let [K, X] = ci(512, 128);
      X.fillStyle = "#b9bcc0", X.fillRect(0, 0, 512, 128);
      for (let oe = 0; oe < 1500; oe++) X.fillStyle = `rgba(${Math.random() < 0.5 ? "120,120,125" : "220,220,225"},0.25)`, X.fillRect(Math.random() * 512, Math.random() * 128, 2, 2);
      X.strokeStyle = "rgba(80,80,85,0.35)", X.lineWidth = 2;
      for (let oe = 0; oe < 512; oe += 32) X.beginPath(), X.moveTo(oe, 0), X.lineTo(oe, 128), X.stroke();
      for (let oe = 0; oe < 128; oe += 32) X.beginPath(), X.moveTo(0, oe), X.lineTo(512, oe), X.stroke();
      X.fillStyle = "#f2c230", X.fillRect(0, 62, 512, 5);
      let Te = d(new BoxGeo(84, 0.1, 14), new StdMat({
        map: li(K, 1, 1),
        roughness: 0.9
      }), (T.x0 + T.x1) / 2, T.h + 0.03, T.apronZ, 0, h, false);
      Te.receiveShadow = true, r.push({
        x: (T.x0 + T.x1) / 2,
        z: T.apronZ,
        hw: 42,
        hd: 7,
        y: T.h + 0.08
      });
      for (let oe = 0; oe < 6; oe++) d(new ConeGeo(0.2, 0.5, 8), new StdMat({
        color: 16742938,
        roughness: 0.6
      }), -66 + oe * 2, T.h + 0.3, T.apronZ + 4.2);
    }
    let ee = -56,
      ce = T.apronZ,
      Me = F3();
    Me.position.set(ee, T.h, ce), Me.rotation.y = -Math.PI / 2, h.add(Me);
    for (let K = -9; K <= 10; K += 2) e.push({
      x: ee + Math.sin(Me.rotation.y) * K,
      z: ce + Math.cos(Me.rotation.y) * K,
      r: 1.7
    });
    for (let K of [-1, 1]) for (let X of [3, 6, 9]) e.push({
      x: ee + Math.sin(Me.rotation.y) * 0.5 + Math.cos(Me.rotation.y) * K * X,
      z: ce + Math.cos(Me.rotation.y) * 0.5 - Math.sin(Me.rotation.y) * K * X,
      r: 1.1
    });
    b(-106, -53, Math.PI, "제주국제공항", "혼저옵서예! 어서 오세요");
  }
  {
    let T = SPOT.city,
      k = [["#e85d3c", "#fff"], ["#2f7fc1", "#fff"], ["#f2a632", "#fff"]];
    for (let G = 0; G < 5; G++) {
      let ie = T.x - 6 + G * 3.2,
        Y = T.z + 2,
        re = u(ie, Y),
        [de, V] = ci(128, 128);
      for (let te = 0; te < 8; te++) V.fillStyle = k[G % 3][te % 2], V.fillRect(te * 16, 0, 16, 128);
      let Q$ = d(new BoxGeo(3, 0.08, 2.4), new StdMat({
        map: li(de),
        roughness: 0.7
      }), ie, re + 2.3, Y);
      Q$.rotation.x = 0.18;
      for (let te of [-1.4, 1.4]) d(new CylGeo(0.04, 0.04, 2.3, 5), y, ie + te, re + 1.15, Y - 1.1);
      d(new BoxGeo(2.6, 0.8, 1.2), g, ie, re + 0.4, Y);
      for (let te = 0; te < 9; te++) d(new SphereGeo(0.13, 8, 6), new StdMat({
        color: te % 4 ? 16747024 : 16753978,
        roughness: 0.5
      }), ie - 1 + te % 5 * 0.5, re + 0.92, Y - 0.3 + Math.floor(te / 5) * 0.5, 0, h, false);
      p(ie, Y, 3, 1.4), r.push({
        x: ie,
        z: Y - 0.05,
        hw: 1.5,
        hd: 1.2,
        y: re + 2.36,
        top: true
      });
    }
  }
  {
    let G = new Group();
    G.position.set(-27, -0.6, -93), G.rotation.y = 0.9, h.add(G);
    let ie = [[0, 0, 0, 1.6], [0.6, 1.2, 0.4, 1.4], [1.1, 2.5, 0.9, 1.25], [1.5, 3.8, 1.5, 1.15], [1.8, 5, 2.3, 1.1]],
      Y = (V, Q$, te = 1, B = 1, W = 1) => {
        let J = new bi(V, 2);
        J.deleteAttribute("normal"), J.deleteAttribute("uv"), J = qg(J);
        let ee = J.attributes.position;
        for (let Me = 0; Me < ee.count; Me++) {
          let K = ee.getX(Me),
            X = ee.getY(Me),
            Te = ee.getZ(Me),
            z = 1 + (Math.sin(K * 2.1 + Q$) * Math.cos(Te * 1.9 - Q$) * 0.5 + Math.sin(X * 2.7 + Q$ * 2) * 0.3) * 0.16;
          ee.setXYZ(Me, K * z * te, X * z * B, Te * z * W);
        }
        let ce = new Float32Array(ee.count * 2);
        for (let Me = 0; Me < ee.count; Me++) ce[Me * 2] = (ee.getX(Me) + ee.getZ(Me)) * 0.35, ce[Me * 2 + 1] = ee.getY(Me) * 0.35;
        return J.setAttribute("uv", new Gt(ce, 2)), J.computeVertexNormals(), J;
      };
    for (let [V, [Q$, te, B, W]] of ie.entries()) d(Y(W, V * 1.7, 1, V === 0 ? 0.8 : 1, 1), m, Q$, te, B, V * 1.3, G);
    d(Y(2.6, 9, 1.2, 0.45, 1.1), m, -0.3, -0.2, -0.3, 0, G);
    let re = Y(1.4, 3.3, 1, 0.75, 1.9);
    d(re, m, 2, 6, 3.6, 0, G).rotation.x = -0.35;
    let de = Y(1, 4.1, 0.9, 0.5, 1.5);
    d(de, m, 2, 4.9, 4.4, 0, G).rotation.x = 0.3;
    for (let V of [-0.6, 0.6]) d(new ConeGeo(0.25, 0.9, 5), m, 2 + V, 7, 2.8, 0, G).rotation.x = -0.6;
    e.push({
      x: -26,
      z: -93 + 1.5,
      r: 3
    });
  }
  let R = [],
    F = [];
  {
    let T = SPOT.hado,
      k = T.x + 2,
      G = T.z + 5,
      ie = u(k, G);
    {
      let K = Ai(),
        X = new Group();
      X.position.set(k, ie, G), X.rotation.y = Math.PI, h.add(X), Oe(X, 9, 0.6, 9, K.basalt, 0, 0, 1.2), Oe(X, 7, 1.4, 4.6, K.basalt, 0, 1, 0), Oe(X, 7, 1.5, 4.6, K.stucco, 0, 2.45, 0);
      let [Te, oe] = ci(64, 64);
      oe.fillStyle = "#2a6fb5", oe.fillRect(0, 0, 64, 64);
      for (let ue = 0; ue < 64; ue += 8) oe.fillStyle = "rgba(255,255,255,0.22)", oe.fillRect(ue, 0, 3, 64), oe.fillStyle = "rgba(0,0,40,0.25)", oe.fillRect(ue + 5, 0, 2, 64);
      let z = new StdMat({
        map: li(Te, 8, 1),
        roughness: 0.45,
        metalness: 0.3
      });
      for (let ue of [-1, 1]) {
        let Xe = d(new BoxGeo(8, 0.12, 3.1), z, 0, 3.85, ue * 1.32, 0, X);
        Xe.rotation.x = ue * 0.55;
      }
      zn(X, {
        y: 3.1,
        hw: 2.6,
        hd: 4,
        rise: 1.6,
        top: true,
        ry: Math.PI / 2
      }), To(X, {
        hw: 3.5,
        hd: 2.3,
        top: 3.2
      });
      let xe = new Sn();
      xe.moveTo(-2.3, 0), xe.lineTo(2.3, 0), xe.lineTo(0, 1.4), xe.lineTo(-2.3, 0);
      for (let ue of [-3.5, 3.5]) {
        let Xe = d(new gs(xe), K.stucco, ue, 3.2, 0, Math.PI / 2, X);
        Xe.material = K.stucco;
      }
      Or(X, 2.6, 1.3, -1.6, 2.3, 2.33, 0, 3), Oe(X, 1.1, 2, 0.1, new StdMat({
        color: 2781109,
        roughness: 0.6
      }), 1.8, 1.4, 2.33), Ia(X, "해녀의 집", "갓 잡은 소라 · 전복죽", 0, 3.72, 2.95, 0, 3.2, "#1f5c99"), a.push({
        x: k,
        z: G - 3.4,
        room: "haenyeo",
        name: "해녀의 집"
      }), Oe(X, 8.4, 0.14, 3.6, K.deck, 0, 0.36, 4.4), zn(X, {
        y: 0.31,
        hw: 4.5,
        hd: 4.5,
        z: 1.2
      }), zn(X, {
        z: 4.4,
        y: 0.43,
        hw: 4.2,
        hd: 1.8
      });
      for (let [ue, Xe] of [[-2.4, 16743706], [1.8, 3117016]]) {
        nf(X, ue, 4.6, Xe), X.children[X.children.length - 1].position.y = 0.43, Oe(X, 1.1, 0.07, 1.1, K.white, ue, 1.15, 4.6), Oe(X, 0.08, 0.75, 0.08, K.frame, ue, 0.8, 4.6);
        for (let tt of [-0.8, 0.8]) Oe(X, 0.45, 0.42, 0.45, K.wood, ue + tt, 0.64, 4.6), tf(X, ue + tt, 0.85, 4.6, tt < 0 ? Math.PI / 2 : -Math.PI / 2);
      }
      let Se = new StdMat({
          color: 16743706,
          roughness: 0.45
        }),
        Ge = new StdMat({
          color: 2845242,
          wireframe: true
        });
      for (let ue = 0; ue < 4; ue++) {
        let Xe = d(new SphereGeo(0.34, 12, 8), Se, -3 + ue * 0.7, 2.3, -2.6, 0, X);
        Xe.scale.y = 0.8, d(new CylGeo(0.26, 0.08, 0.6, 8, 1, true), Ge, -3 + ue * 0.7, 1.75, -2.6, 0, X, false);
      }
      for (let ue of [3.9, 5.9]) Oe(X, 0.1, 2.2, 0.1, K.wood, ue, 1.1, -0.6);
      Oe(X, 2.1, 0.04, 0.04, K.frame, 4.9, 2.1, -0.6);
      for (let ue of [4.4, 5.3]) {
        let Xe = d(new BoxGeo(0.55, 1.1, 0.05), new StdMat({
          color: 1908516,
          roughness: 0.5
        }), ue, 1.5, -0.6, 0, X);
      }
      for (let ue of [-5.6, -3.8]) for (let Xe of [-1.8, 1.4]) Oe(X, 0.1, 1.4, 0.1, K.wood, ue, 0.7, Xe);
      for (let ue of [-1.8, 1.4]) Oe(X, 1.9, 0.05, 0.05, K.wood, -4.7, 1.35, ue);
      for (let ue = 0; ue < 8; ue++) {
        let Xe = d(new Zt(0.22, 0.9), new StdMat({
          color: 3099172,
          roughness: 0.8,
          side: Ct
        }), -4.7, 0.95, -1.6 + ue * 0.4, Math.PI / 2, X, false);
      }
      Gi(X, 3.6, 0.43, 5.8, 0.9), Gi(X, -3.6, 0.43, 5.8, 0.9);
    }
    p(k, G, 7.2, 4.8), t[t.length - 1].top = ie + 3.2;
    let Y = T.x - 6,
      re = T.z - 2,
      de = [];
    for (let K = 0; K < 14; K++) {
      let X = K / 14 * Math.PI * 1.7 + 0.4;
      de.push([Y + Math.cos(X) * 2.6, re + Math.sin(X) * 2.6]);
    }
    P(de, 1);
    let V = new StdMat({
      color: 16743706,
      roughness: 0.45
    });
    for (let K = 0; K < 4; K++) {
      let X = T.x - 6 + K * 4,
        Te = T.z - 16 - K % 2 * 4,
        oe = d(new SphereGeo(0.42, 14, 10), V, X, 0.1, Te);
      oe.scale.y = 0.8;
      let z = d(new CylGeo(0.3, 0.1, 0.6, 8, 1, true), new StdMat({
        color: 2841146,
        wireframe: true
      }), X, -0.4, Te, 0, h, false);
      F.push({
        m: oe,
        net: z,
        x: X,
        z: Te,
        p: f() * 6
      });
    }
    let Q$ = new ConeGeo(0.22, 0.42, 10, 6);
    {
      let K = Q$.attributes.position;
      for (let X = 0; X < K.count; X++) {
        let oe = K.getY(X) * 9;
        K.setX(X, K.getX(X) + Math.sin(oe) * 0.03), K.setZ(X, K.getZ(X) + Math.cos(oe) * 0.03);
      }
      Q$.computeVertexNormals();
    }
    let te = new StdMat({
        color: 14263162,
        roughness: 0.5,
        emissive: new Color(0.35, 0.2, 0.1)
      }),
      B = new BasicMat({
        color: new Color(1.6, 1.4, 0.6),
        transparent: true,
        opacity: 0.85,
        depthWrite: false
      }),
      W = new xn({
        uniforms: {
          uTime: {
            value: 0
          }
        },
        transparent: true,
        depthWrite: false,
        blending: ys,
        side: Ct,
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
        fragmentShader: "uniform float uTime; varying vec2 vUv; void main(){ float a = ( 1.0 - vUv.y ) * ( 0.55 + 0.25 * sin( uTime * 3.0 + vUv.y * 8.0 ) ); gl_FragColor = vec4( vec3( 1.0, 0.85, 0.35 ) * a * 0.9, 1.0 ); }"
      }),
      [J, ee] = ci(128, 160);
    ee.fillStyle = "#ffd23a", ee.strokeStyle = "#7a4a00", ee.lineWidth = 6, ee.beginPath(), ee.moveTo(40, 10), ee.lineTo(88, 10), ee.lineTo(88, 80), ee.lineTo(118, 80), ee.lineTo(64, 150), ee.lineTo(10, 80), ee.lineTo(40, 80), ee.closePath(), ee.fill(), ee.stroke();
    let ce = new CanvasTex(J);
    ce.colorSpace = SRGB;
    let Me = [[-10, -14], [2, -20], [12, -13], [-18, -20], [-4, -27], [9, -26], [20, -20], [-14, -8], [16, -8], [26, -12], [-24, -12]];
    for (let [K, X] of Me) {
      let Te = T.x + K,
        oe = T.z + X,
        z = u(Te, oe);
      if (z > -0.5) continue;
      let xe = new Group();
      xe.position.set(Te, z, oe), xe.userData.managed = true, xe.visible = false, h.add(xe);
      let Se = new Mesh(new SphereGeo(0.35, 14, 10), B);
      Se.position.y = 0.3, xe.add(Se);
      let Ge = new Mesh(new CylGeo(0.5, 0.7, -z + 7, 16, 1, true), W);
      Ge.position.y = (-z + 7) / 2, Ge.renderOrder = 8, xe.add(Ge);
      let ue = new Sprite(new SpriteMat({
        map: ce,
        depthWrite: false,
        transparent: true,
        color: new Color(1.4, 1.4, 1.4)
      }));
      ue.scale.set(0.9, 1.1, 1), ue.position.y = -z + 2.2, ue.renderOrder = 23, xe.add(ue);
      let Xe = new Mesh(Q$, te);
      Xe.position.y = 0.25, Xe.rotation.z = 1.2, Xe.visible = false, xe.add(Xe), R.push({
        group: xe,
        glow: Se,
        beam: Ge,
        arrow: ue,
        shell: Xe,
        mesh: xe,
        x: Te,
        z: oe,
        y: z,
        taken: false,
        real: false,
        rise: 0
      });
    }
    s.push(K => {
      W.uniforms.uTime.value = K;
      for (let X of R) {
        if (X.rise > 0) {
          X.rise -= 0.016, X.shell.position.y += 0.05, X.shell.rotation.y += 0.1, X.rise <= 0 && (X.group.visible = false);
          continue;
        }
        X.taken || (X.glow.scale.setScalar(1 + Math.sin(K * 4 + X.x) * 0.25), X.arrow.position.y = -X.y + 2.2 + Math.sin(K * 3 + X.z) * 0.25);
      }
    });
  }
  function U(T, k, G, ie) {
    let Y = u(T, k);
    d(new CylGeo(0.9, 1.3, G, 14), v, T, Y + G / 2, k), d(new CylGeo(1, 1, 1.2, 14), new StdMat({
      color: ie ? 14168619 : 16185078,
      roughness: 0.5
    }), T, Y + G + 0.6, k), d(new ConeGeo(1.1, 1, 14), new StdMat({
      color: ie ? 11545124 : 2776202,
      roughness: 0.5
    }), T, Y + G + 1.7, k);
    let re = d(new SphereGeo(0.4, 10, 8), new BasicMat({
      color: new Color(4, 3.4, 2)
    }), T, Y + G + 0.6, k, 0, h, false);
    e.push({
      x: T,
      z: k,
      r: 1.4
    });
  }
  function ne(T, k, G) {
    let ie = u(T, k),
      Y = new Group();
    Y.position.set(T, ie, k), Y.rotation.y = Math.atan2(T - ei.x, k - ei.z), h.add(Y);
    let re = new StdMat({
        color: 16250868,
        roughness: 0.45
      }),
      de = new StdMat({
        color: 2898500,
        roughness: 0.4,
        metalness: 0.4
      });
    d(new CylGeo(1.9, 2.1, 0.5, 20), new StdMat({
      color: 5591114,
      roughness: 0.9
    }), 0, 0.25, 0, 0, Y), d(new CylGeo(1.05, 1.5, G, 20), re, 0, 0.5 + G / 2, 0, 0, Y);
    for (let W of [G * 0.35, G * 0.7]) d(new CylGeo(1.4 - W / G * 0.42, 1.42 - W / G * 0.42, 0.14, 20), re, 0, 0.5 + W, 0, 0, Y);
    for (let W of [G * 0.3, G * 0.62]) d(new BoxGeo(0.35, 0.55, 0.1), de, 0, 0.5 + W, 1.38 - W / G * 0.4, 0, Y);
    let V = 0.5 + G;
    d(new CylGeo(1.55, 1.3, 0.25, 20), re, 0, V + 0.12, 0, 0, Y);
    for (let W = 0; W < 20; W++) {
      let J = W / 20 * Math.PI * 2;
      d(new CylGeo(0.03, 0.03, 0.6, 4), de, Math.cos(J) * 1.48, V + 0.55, Math.sin(J) * 1.48, 0, Y);
    }
    d(new on(1.48, 0.04, 6, 32), de, 0, V + 0.85, 0, 0, Y).rotation.x = Math.PI / 2, d(new CylGeo(0.85, 0.85, 0.35, 16), re, 0, V + 0.42, 0, 0, Y), d(new CylGeo(0.78, 0.78, 1, 16), new StdMat({
      color: 12576498,
      roughness: 0.1,
      metalness: 0.3,
      transparent: true,
      opacity: 0.55
    }), 0, V + 1.1, 0, 0, Y);
    for (let W = 0; W < 8; W++) {
      let J = W / 8 * Math.PI * 2;
      d(new BoxGeo(0.06, 1, 0.06), de, Math.cos(J) * 0.8, V + 1.1, Math.sin(J) * 0.8, 0, Y);
    }
    d(new SphereGeo(0.85, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), re, 0, V + 1.6, 0, 0, Y), d(new SphereGeo(0.12, 8, 6), de, 0, V + 2.5, 0, 0, Y), d(new SphereGeo(0.4, 10, 8), new BasicMat({
      color: new Color(4, 3.4, 2)
    }), 0, V + 1.1, 0, 0, Y, false);
    let Q$ = 1.5;
    d(new BoxGeo(1.3, 1.9, 0.6), re, 0, 1.4, Q$, 0, Y), d(new BoxGeo(0.7, 1.35, 0.05), new StdMat({
      color: 3829658,
      roughness: 0.5
    }), 0, 1.15, Q$ + 0.31, 0, Y);
    let te = new Sn();
    te.moveTo(-0.8, 0), te.lineTo(0.8, 0), te.lineTo(0, 0.55), te.lineTo(-0.8, 0);
    let B = new mi(te, {
      depth: 0.7,
      bevelEnabled: false
    });
    B.translate(0, 0, -0.35), d(B, re, 0, 2.35, Q$, 0, Y), e.push({
      x: T,
      z: k,
      r: 1.9
    });
  }
  ne(ei.x + 9, ei.z - 3, 7), U(214, -20, 5, false);
  {
    let T = ei.x - 4,
      k = ei.z + 1,
      G = u(T, k);
    d(new BoxGeo(3, 2.2, 2.2), new StdMat({
      color: 16245685
    }), T, G + 1.1, k), d(new BoxGeo(3.4, 0.2, 2.8), new StdMat({
      color: 8014378
    }), T, G + 2.3, k), p(T, k, 3, 2.2), b(T + 3.5, k + 1, 0.3, "우도 땅콩", "고소한 땅콩 아이스크림");
  }
  {
    let T = pc,
      k = Math.atan2(118 - T.x, -96 - T.z),
      G = Math.sin(k),
      ie = Math.cos(k),
      Y = T.x + G * T.r * 0.62,
      re = T.z + ie * T.r * 0.62,
      de = 1e9;
    for (let W of [-2, -1, 0, 1, 2]) de = Math.min(de, u(Y + ie * W, re - G * W));
    let V = new Group();
    V.position.set(Y, de, re), V.rotation.y = k, h.add(V);
    let Q$ = new Mesh(new BoxGeo(7.4, 4.2, 1.6), m);
    Q$.position.set(0, 1.6, -0.9), V.add(Q$);
    let te = new Mesh(new on(2.3, 0.5, 8, 20, Math.PI), m);
    te.position.set(0, 0, 0.15), te.scale.set(1.15, 1.05, 1), V.add(te);
    let B = new Mesh(new Ln(2.3, 24, 0, Math.PI), new BasicMat({
      color: 197379
    }));
    B.position.set(0, 0, 0.02), B.scale.set(1.15, 1.05, 1), V.add(B);
    for (let W of [-1, 1]) {
      let J = new Mesh(new Zi(1, 0), m);
      J.position.set(W * 3.4, 0.4, 0.3), J.scale.set(1, 0.8, 0.9), V.add(J);
    }
    for (let W = 0; W < 4; W++) {
      let J = Y + G * (1.2 + W * 1.1),
        ee = re + ie * (1.2 + W * 1.1),
        ce = new Mesh(new BoxGeo(3.2, 0.3, 1), w);
      ce.position.set(J, u(J, ee) + 0.05, ee), ce.rotation.y = k, h.add(ce);
    }
    e.push({
      x: Y - G * 0.8,
      z: re - ie * 0.8,
      r: 2.4
    }), b(Y + G * 4 + ie * 4, re + ie * 4 - G * 4, k, "만장굴", "거문오름 용암동굴계 · 세계자연유산");
  }
  {
    let T = SPOT.seongeup,
      k = [[0, -11, 0], [10, -6, -0.9], [11, 6, -1.9], [-10, 6, 1.9], [-11, -5, 0.9], [2, 11, Math.PI]];
    for (let [B, W, J] of k) H(T.x + B, T.z + W, J, 0.9);
    let G = [];
    for (let B = 0; B < 40; B++) {
      let W = B / 40 * Math.PI * 2;
      G.push([T.x + Math.cos(W) * 18, T.z + Math.sin(W) * 15]);
    }
    for (let B = 0; B < 40; B += 10) P(G.slice(B, B + 9), 1.1);
    let ie = T.x + 13,
      Y = T.z + 15,
      re = [];
    for (let B = 0; B < 18; B++) {
      let W = B / 18 * Math.PI * 2 + 0.3;
      re.push([ie + Math.cos(W) * 4.5, Y + Math.sin(W) * 4.5]);
    }
    P(re.slice(0, 16), 1), b(ie - 6.5, Y - 3, -0.6, "돗통시", "흑돼지를 키우던 곳"), b(T.x - 4, T.z - 17, 0, "성읍민속마을", "초가집 · 돌담 · 정낭");
    let de = T.x - 2,
      V = T.z + 1,
      Q$ = u(de, V);
    d(new CylGeo(0.45, 0.8, 4, 8), y, de, Q$ + 2, V);
    let te = new Mesh(new bi(4, 1), new StdMat({
      color: 5937722,
      roughness: 0.9,
      flatShading: true
    }));
    te.position.set(de, Q$ + 6, V), te.scale.set(1.2, 0.75, 1.2), te.castShadow = true, h.add(te), e.push({
      x: de,
      z: V,
      r: 0.8
    }), N(T.x + 4, T.z - 13, 0), n.pen = {
      x: ie,
      z: Y,
      r: 4
    };
  }
  let q = [];
  {
    let T = SPOT.ranch,
      k = [],
      G = [],
      ie = 56;
    for (let B = 0; B < ie; B++) {
      let W = B / ie * Math.PI * 2,
        J = (B + 1) / ie * Math.PI * 2;
      if (B >= 40 && B < 43) continue;
      let ee = T.x + 4 + Math.cos(W) * 24,
        ce = T.z + 6 + Math.sin(W) * 17,
        Me = T.x + 4 + Math.cos(J) * 24,
        K = T.z + 6 + Math.sin(J) * 17,
        X = u(ee, ce),
        Te = u(Me, K),
        oe = new CylGeo(0.08, 0.09, 1.3, 6);
      oe.translate(ee, X + 0.6, ce), k.push(oe);
      for (let z of [0.55, 1.05]) {
        let xe = Math.hypot(Me - ee, K - ce),
          Se = new BoxGeo(xe, 0.08, 0.06);
        Se.rotateZ(Math.atan2(Te - X, xe)), Se.rotateY(-Math.atan2(K - ce, Me - ee)), Se.translate((ee + Me) / 2, (X + Te) / 2 + z, (ce + K) / 2), G.push(Se);
      }
    }
    d(Ri([...k, ...G]), new StdMat({
      color: 15327954,
      roughness: 0.7
    }), 0, 0, 0);
    let Y = T.x - 14,
      re = T.z - 4,
      de = u(Y, re);
    d(new BoxGeo(6, 2.6, 4), g, Y, de + 1.3, re);
    let V = new Sn();
    V.moveTo(-3.4, 0), V.lineTo(3.4, 0), V.lineTo(0, 1.4), V.lineTo(-3.4, 0);
    let Q$ = new mi(V, {
      depth: 4.6,
      bevelEnabled: false
    });
    Q$.translate(0, 0, -2.3), d(Q$, new StdMat({
      color: 9124395,
      roughness: 0.7
    }), Y, de + 2.6, re);
    {
      let B = Ai(),
        W = new Group();
      W.position.set(Y, de, re), h.add(W);
      let J = new StdMat({
        color: 16183780,
        roughness: 0.6
      });
      for (let [K, X] of [[-3, -2], [3, -2], [-3, 2], [3, 2]]) Oe(W, 0.22, 2.7, 0.22, J, K, 1.35, X);
      for (let K of [-1, 1]) for (let X of [-1.5, 1.5]) {
        let Te = K * 2.04,
          oe = K > 0 ? 0 : Math.PI;
        Oe(W, 1.1, 0.85, 0.06, B.glass, X, 1.55, Te, oe), Oe(W, 1.24, 0.08, 0.1, J, X, 2, Te, oe), Oe(W, 1.24, 0.08, 0.1, J, X, 1.1, Te, oe), Oe(W, 0.06, 0.85, 0.1, J, X, 1.55, Te, oe);
        for (let z of [-0.78, 0.78]) Oe(W, 0.4, 0.95, 0.06, new StdMat({
          color: 4161370,
          roughness: 0.6
        }), X + z, 1.55, Te + K * 0.03, oe);
        Oe(W, 1.2, 0.22, 0.3, B.wood, X, 1, Te + K * 0.16, oe);
        for (let z = 0; z < 5; z++) {
          let xe = new Mesh(new SphereGeo(0.1, 6, 5), new StdMat({
            color: [16736143, 16765503, 16777215][z % 3],
            roughness: 0.8
          }));
          xe.position.set(X - 0.48 + z * 0.24, 1.17, Te + K * 0.18), W.add(xe);
        }
      }
      let ee = new StdMat({
        color: 11027247,
        roughness: 0.7
      });
      for (let K of [-0.8, 0.8]) {
        let X = new Group();
        X.position.set(3.04, 1.1, K), X.rotation.y = Math.PI / 2, W.add(X), Oe(X, 1.5, 2.1, 0.08, ee, 0, 0, 0), Oe(X, 1.5, 0.12, 0.12, J, 0, 0.99, 0.02), Oe(X, 1.5, 0.12, 0.12, J, 0, -0.99, 0.02), Oe(X, 0.12, 2.1, 0.12, J, K < 0 ? 0.69 : -0.69, 0, 0.02);
        let Te = Oe(X, 2.4, 0.1, 0.1, J, 0, 0, 0.05);
        Te.rotation.z = 0.95;
        let oe = Oe(X, 2.4, 0.1, 0.1, J, 0, 0, 0.05);
        oe.rotation.z = -0.95;
      }
      let ce = new Mesh(new Ln(0.45, 20), B.glass);
      ce.position.set(-3.03, 1.9, 0), ce.rotation.y = -Math.PI / 2, W.add(ce), Ia(W, "가시리 마구간", "PONY STABLE", 3.08, 2.45, 0, Math.PI / 2, 2.2, "#5a3a1c");
      for (let K of [-1.9, 1.9]) {
        let X = new Mesh(new SphereGeo(0.12, 8, 6), B.lamp);
        X.position.set(3.2, 2.35, K), W.add(X);
      }
      let Me = new StdMat({
        color: 14926698,
        roughness: 0.95
      });
      for (let [K, X, Te] of [[4.2, -2.6, 0.35], [4.9, -2.6, 0.35], [4.55, -2.6, 0.95]]) {
        let oe = new Mesh(new CylGeo(0.4, 0.4, 0.7, 12), Me);
        oe.rotation.z = Math.PI / 2, oe.position.set(K, Te, X), W.add(oe);
      }
      e.push({
        x: Y + 4.55,
        z: re - 2.6,
        r: 0.8
      });
    }
    p(Y, re, 6, 4);
    let te = [16734810, 3842303, 16765498];
    [[T.x + 12, T.z + 4], [T.x + 4, T.z + 13], [T.x - 5, T.z + 7]].forEach(([B, W], J) => {
      let ee = u(B, W);
      d(new CylGeo(0.05, 0.05, 3, 6), v, B, ee + 1.5, W);
      let ce = new lt();
      ce.setAttribute("position", new He([0, 0, 0, 1.3, -0.35, 0, 0, -0.7, 0], 3)), ce.computeVertexNormals();
      let Me = d(ce, new StdMat({
          color: te[J],
          side: Ct,
          roughness: 0.6,
          emissive: new Color(te[J]).multiplyScalar(0.15)
        }), B, ee + 3, W),
        K = [];
      for (let Te = 0; Te <= 48; Te++) {
        let oe = Te / 48 * Math.PI * 2,
          z = B + Math.cos(oe) * 2.2,
          xe = W + Math.sin(oe) * 2.2;
        K.push(new Vec3(z, u(z, xe) + 0.18, xe));
      }
      let X = new Mesh(new Ks(new ps(K, true), 64, 0.07, 6, true), new BasicMat({
        color: new Color(te[J]).multiplyScalar(1.6),
        transparent: true,
        opacity: 0.7
      }));
      h.add(X), q.push({
        x: B,
        z: W,
        flag: Me,
        ring: X,
        done: false
      });
    }), b(T.x - 6, T.z - 18, 0, "가시리 조랑말 목장", "말에 올라타 깃발을 지나 보세요");
  }
  let j = [];
  {
    let T = SPOT.gyul;
    P([[T.x - 12, T.z - 8], [T.x - 3, T.z - 8]], 0.6), P([[T.x + 3, T.z - 8], [T.x + 12, T.z - 8], [T.x + 12, T.z - 2.5]], 0.6), P([[T.x + 12, T.z + 2.5], [T.x + 12, T.z + 8], [T.x + 2, T.z + 8]], 0.6), P([[T.x - 2, T.z + 8], [T.x - 12, T.z + 8], [T.x - 12, T.z + 2.5]], 0.6), P([[T.x - 12, T.z - 2.5], [T.x - 12, T.z - 8]], 0.6);
    let k = new StdMat({
        color: 2906652,
        roughness: 0.85,
        flatShading: true
      }),
      G = new StdMat({
        color: 16747024,
        roughness: 0.4,
        emissive: new Color(0.25, 0.08, 0)
      }),
      ie = 0;
    for (let Y = -2; Y <= 2; Y++) for (let re = -1; re <= 1; re++) {
      let de = T.x + Y * 3.3 + (Y === 0 ? 0 : Math.sign(Y) * 1.6),
        V = T.z + re * 3.8,
        Q$ = u(de, V);
      if (ti(de, V) < 2) continue;
      d(new CylGeo(0.1, 0.15, 1.3, 6), y, de, Q$ + 0.65, V), d(new bi(1.45, 1), k, de, Q$ + 2, V).scale.set(1, 0.9, 1), e.push({
        x: de,
        z: V,
        r: 0.3
      });
      for (let B = 0; B < 9; B++) {
        let W = B * 0.8 + Y;
        d(new SphereGeo(0.12, 8, 6), G, de + Math.cos(W) * 1.3, Q$ + 1.7 + B % 3 * 0.35, V + Math.sin(W) * 1.02, 0, h, false);
      }
      for (let B = 0; B < 2 && ie < 14; B++) {
        ie++;
        let W = 1.2 + Y + re + B * 3.1,
          J = de + Math.cos(W) * 1.45,
          ee = V + Math.sin(W) * 1.45,
          ce = d(new SphereGeo(0.17, 12, 10), new StdMat({
            color: 16751130,
            roughness: 0.35,
            emissive: new Color(0.5, 0.2, 0)
          }), J, Q$ + 1.55, ee, 0, h, false),
          Me = d(new ConeGeo(0.06, 0.14, 5), k, J, Q$ + 1.75, ee, 0, h, false);
        ce.userData.managed = true, j.push({
          mesh: ce,
          x: J,
          z: ee,
          y: Q$ + 1.55,
          taken: false
        });
      }
    }
    j.length < 6 && console.warn("딸 수 있는 귤이 모자라요", j.length), b(39.8, 71.2, 0.2, "효돈 감귤밭", "돌담 안에서 귤이 익어요");
  }
  let ae = [];
  {
    let T = new xn({
        uniforms: {
          uTime: {
            value: 0
          }
        },
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
        fragmentShader: `uniform float uTime; varying vec2 vUv;
        float h( vec2 p ){ return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
        float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + vec2( 1, 1 ) ), f.x ), f.y ); }
        void main(){
          float s = n( vec2( vUv.x * 14.0, vUv.y * 3.0 + uTime * 2.2 ) ) * 0.6 + n( vec2( vUv.x * 30.0, vUv.y * 7.0 + uTime * 3.4 ) ) * 0.4;
          float edge = smoothstep( 0.0, 0.12, vUv.x ) * smoothstep( 1.0, 0.88, vUv.x );
          vec3 c = mix( vec3( 0.55, 0.78, 0.85 ), vec3( 1.25, 1.3, 1.32 ), smoothstep( 0.35, 0.8, s ) );
          gl_FragColor = vec4( c, edge * ( 0.55 + 0.45 * s ) );
        }`,
        transparent: true,
        depthWrite: false,
        side: Ct
      }),
      k = fc,
      G = k.f0 - 0.35;
    for (let [Y, re] of [[k.x, 4.6], [k.x - 3.6, 1.4]]) {
      let de = k.zB - 6,
        V = u(Y, de);
      for (let Me = k.zB - 6; Me < k.zB + 6; Me += 0.2) {
        let K = u(Y, Me);
        if (de = Me, V = K, u(Y, Me + 2.5) < K - 3) break;
      }
      let Q$ = de;
      for (; Q$ < de + 10 && u(Y, Q$) > G + 0.6;) Q$ += 0.2;
      let te = G,
        B = new Zt(re, 1, 1, 10),
        W = B.attributes.position,
        J = Me => {
          let K = de;
          for (; K < Q$ && u(Y, K) > Me;) K += 0.1;
          return K;
        };
      for (let Me = 0; Me < W.count; Me++) {
        let K = W.getY(Me) + 0.5,
          X = te + (V - te) * K;
        W.setXYZ(Me, W.getX(Me) + Y, X, Math.max(J(X), de) + 0.6 + (1 - K) * 0.5);
      }
      B.computeVertexNormals();
      let ee = new Mesh(B, T);
      ee.renderOrder = 6, h.add(ee);
      let ce = new Mesh(new Ln(re * 0.9, 20), new BasicMat({
        color: new Color(1.3, 1.3, 1.3),
        transparent: true,
        opacity: 0.6,
        depthWrite: false
      }));
      ce.rotation.x = -Math.PI / 2, ce.position.set(Y, G + 0.04, Q$ + 1), ce.renderOrder = 7, h.add(ce), ae.push({
        mesh: ee,
        foam: ce
      });
    }
    s.push(Y => {
      T.uniforms.uTime.value = Y;
      for (let re of ae) re.foam.scale.setScalar(1 + Math.sin(Y * 3) * 0.05);
    });
    let ie = new Mesh(new Zt(8.6, 5.8), new StdMat({
      color: 3116976,
      roughness: 0.08,
      metalness: 0.2,
      transparent: true,
      opacity: 0.82
    }));
    ie.rotation.x = -Math.PI / 2, ie.position.set(k.x, G, k.zB + 3.2), ie.renderOrder = 5, h.add(ie), o.push({
      x: k.x,
      z: k.zB + 3.2,
      hw: 4.3,
      hd: 2.9,
      c: 1,
      s: 0,
      y: G
    });
    for (let Y = 0; Y < 9; Y++) {
      let re = Y / 9 * Math.PI + 0.1,
        de = d(new Zi(0.5 + f() * 0.4, 0), new StdMat({
          color: 3881528,
          roughness: 0.9,
          flatShading: true
        }), k.x + Math.cos(re) * 4.8, G + 0.15, k.zB + 3.4 + Math.sin(re) * 3.2);
      de.scale.y = 0.6;
    }
    b(k.x + k.hw - 2.2, k.zM - 4, Math.PI, "정방폭포 · 천지연폭포", "골짜기 안쪽, 하늘과 땅이 만나는 연못");
  }
  {
    let T = [],
      k = So;
    for (let re = k.x - 7; re < k.x + 7; re += 0.78) for (let de = 0; de < 40; de++) {
      let V = k.z0 - 2 + de * 0.68,
        Q$ = re + de % 2 * 0.39,
        te = Math.max(0, Math.min(1, (V - k.z0) / (k.z1 - k.z0))),
        B = Math.hypot(Q$ - k.x, V - (k.z0 + (k.z1 - k.z0) * te));
      if (B > 3.4) continue;
      let W = u(Q$, V),
        J = B3((B - 1.2) / 1.8),
        ee = k.h - te * 1.5 + 0.6 + J * 2 + f() * 1.4 - (B > 2.9 ? 3 : 0);
      ee < W + 0.2 && B < 1.6 || (T.push({
        x: Q$,
        z: V,
        y0: -4,
        y1: Math.max(ee, W + 0.3)
      }), ee > W + 0.6 && e.push({
        x: Q$,
        z: V,
        r: 0.42,
        top: ee
      }));
    }
    let G = new CylGeo(0.44, 0.44, 1, 6);
    G.translate(0, 0.5, 0);
    let ie = new pi(G, new StdMat({
        color: 6052439,
        roughness: 0.85,
        flatShading: true
      }), T.length),
      Y = new Lt();
    T.forEach((re, de) => {
      Y.position.set(re.x, re.y0, re.z), Y.scale.set(1, re.y1 - re.y0, 1), Y.rotation.y = 0, Y.updateMatrix(), ie.setMatrixAt(de, Y.matrix);
    }), ie.castShadow = ie.receiveShadow = true, h.add(ie), b(So.x - 5, So.z0 - 4, 0, "중문 대포 주상절리대", "육각형 돌기둥 해안");
  }
  {
    let T = u(Kt.x, Kt.z);
    {
      let X = 1e9;
      for (let Te = 0; Te < 48; Te++) {
        let oe = Te / 48 * Math.PI * 2,
          z = -1e9;
        for (let xe = 1; xe < 15; xe += 0.5) z = Math.max(z, u(Kt.x + Math.cos(oe) * xe, Kt.z + Math.sin(oe) * xe));
        X = Math.min(X, z);
      }
      l = Math.min(T + 1.6, X - 0.6), console.log("lake", T.toFixed(2), X.toFixed(2), l.toFixed(2));
    }
    let k = new xn({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: {
            value: 0
          },
          uR: {
            value: 7.6
          },
          uSun: {
            value: new Vec3(0.4, 0.8, 0.3).normalize()
          }
        },
        vertexShader: `varying vec3 vW; varying float vR; attribute float aR; uniform float uTime;
        void main(){ vec4 w = modelMatrix * vec4(position,1.0); vR = aR;
          w.y += sin(w.x*1.3+uTime*1.6)*0.03 + cos(w.z*1.1+uTime*1.3)*0.03; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: `varying vec3 vW; varying float vR; uniform float uTime; uniform float uR; uniform vec3 uSun;
        void main(){
          float r = vR;
          vec2 q = vW.xz;
          vec3 n = normalize(vec3(sin(q.x*2.1+uTime*1.7)*0.08 + sin(q.x*4.3-q.y*3.1+uTime*2.6)*0.05, 1.0, cos(q.y*1.9+uTime*1.4)*0.08 + cos(q.x*3.7+q.y*4.1-uTime*2.2)*0.05));
          vec3 v = normalize(cameraPosition - vW);
          float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
          vec3 deep = vec3(0.04, 0.30, 0.42), shallow = vec3(0.30, 0.80, 0.78);
          vec3 col = mix(deep, shallow, smoothstep(0.35, 0.95, r));
          col = mix(col, vec3(0.70, 0.86, 1.0), fres * 0.6);
          float spec = pow(max(dot(reflect(-uSun, n), v), 0.0), 80.0);
          col += vec3(1.0, 0.95, 0.8) * spec * 1.5;
          float foam = smoothstep(0.86, 0.97, r) * (0.5 + 0.5 * sin(r * 60.0 - uTime * 2.0));
          col = mix(col, vec3(0.95), foam * 0.35);
          float a = mix(0.92, 0.0, smoothstep(0.93, 1.0, r));
          gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
        }`
      }),
      G = 72,
      ie = 6,
      Y = [],
      re = [],
      de = [],
      V = [];
    c = 0;
    for (let X = 0; X < G; X++) {
      let Te = X / G * Math.PI * 2,
        oe = 0.5;
      for (; oe < 12 && u(Kt.x + Math.cos(Te) * oe, Kt.z + Math.sin(Te) * oe) < l;) oe += 0.1;
      V.push(oe + 0.25), c = Math.max(c, oe);
    }
    Y.push(0, 0, 0), re.push(0);
    for (let X = 1; X <= ie; X++) for (let Te = 0; Te < G; Te++) {
      let oe = Te / G * Math.PI * 2,
        z = X / ie;
      Y.push(Math.cos(oe) * V[Te] * z, 0, Math.sin(oe) * V[Te] * z), re.push(z);
    }
    for (let X = 0; X < G; X++) de.push(0, 1 + (X + 1) % G, 1 + X);
    for (let X = 1; X < ie; X++) for (let Te = 0; Te < G; Te++) {
      let oe = 1 + (X - 1) * G + Te,
        z = 1 + (X - 1) * G + (Te + 1) % G,
        xe = oe + G,
        Se = z + G;
      de.push(oe, z, Se, oe, Se, xe);
    }
    let Q$ = new lt();
    Q$.setAttribute("position", new He(Y, 3)), Q$.setAttribute("aR", new He(re, 1)), Q$.setIndex(de);
    let te = new Mesh(Q$, k);
    te.position.set(Kt.x, l, Kt.z), te.renderOrder = 5, h.add(te), s.push(X => {
      k.uniforms.uTime.value = X;
    });
    {
      let X = new StdMat({
          color: 12893614,
          roughness: 0.95,
          flatShading: true
        }),
        Te = rng(77);
      for (let oe = 0; oe < 16; oe++) {
        let z = Math.PI * (0.6 + Te() * 0.8),
          xe = 10.5 + Te() * 3,
          Se = Kt.x + Math.cos(z) * xe,
          Ge = Kt.z + Math.sin(z) * xe,
          ue = new bi(1, 1);
        ue.deleteAttribute("normal"), ue.deleteAttribute("uv"), ue = qg(ue);
        let Xe = ue.attributes.position;
        for (let O = 0; O < Xe.count; O++) {
          let C = 0.75 + 0.5 * Math.abs(Math.sin(Xe.getX(O) * 3.1 + oe) * Math.cos(Xe.getZ(O) * 2.7 - oe));
          Xe.setXYZ(O, Xe.getX(O) * C, Xe.getY(O) * C, Xe.getZ(O) * C);
        }
        ue.computeVertexNormals();
        let tt = new Mesh(ue, X),
          ht = 0.9 + Te() * 1.1;
        tt.scale.set(ht * (1 + Te() * 0.6), ht * (0.9 + Te() * 0.7), ht * (1 + Te() * 0.6)), tt.rotation.y = Te() * 6, tt.rotation.z = (Te() - 0.5) * 0.3, tt.position.set(Se, u(Se, Ge) - 0.5 + ht * 0.6, Ge), tt.castShadow = true, tt.receiveShadow = true, h.add(tt), e.push({
          x: Se,
          z: Ge,
          r: ht * 0.9
        });
      }
    }
    let B = Kt.x + 13,
      W = Kt.z - 1,
      J = d(new BoxGeo(1.4, 2.2, 0.5), w, B, u(B, W) + 1.1, W, -0.6),
      [ee, ce] = ci(256, 400);
    ce.fillStyle = "#2e2e2e", ce.fillRect(0, 0, 256, 400), ce.fillStyle = "#f2f2f2", ce.font = `bold 64px ${vc}`, ce.textAlign = "center", ce.fillText("한라산", 128, 120), ce.font = `bold 52px ${vc}`, ce.fillText("백록담", 128, 200), ce.font = "44px sans-serif", ce.fillText("1,947m", 128, 300);
    let Me = new CanvasTex(ee);
    Me.colorSpace = SRGB;
    let K = new Mesh(new Zt(1.2, 1.9), new StdMat({
      map: Me
    }));
    K.position.set(0, 0, 0.26), J.add(K), e.push({
      x: B,
      z: W,
      r: 0.9
    });
  }
  {
    let T = wn.x - 3,
      k = wn.z + 9.5;
    b(222, -28, 0.4, "성산일출봉", "해돋이 명소 · 세계자연유산");
  }
  {
    let T = SPOT.osulloc,
      k = T.x - 6,
      G = T.z - 16,
      ie = u(k, G),
      [Y, re] = ci(256, 256);
    re.fillStyle = "#b07a52", re.fillRect(0, 0, 256, 256);
    for (let J = 0; J < 16; J++) for (let ee = 0; ee < 8; ee++) {
      let ce = J % 2 * 16,
        Me = 42 + Math.random() * 14;
      re.fillStyle = `hsl(${22 + Math.random() * 8},${38 + Math.random() * 12}%,${Me}%)`, re.fillRect(ee * 32 + ce - 16 + 1, J * 16 + 1, 30, 14);
    }
    let de = new StdMat({
        map: li(Y, 3, 2),
        roughness: 0.85
      }),
      V = new StdMat({
        map: li(Y, 1, 3),
        roughness: 0.85
      }),
      Q$ = new StdMat({
        color: 10475750,
        roughness: 0.05,
        metalness: 0.4,
        transparent: true,
        opacity: 0.75
      }),
      te = new StdMat({
        color: 2303530,
        roughness: 0.5,
        metalness: 0.4
      }),
      B = new Group();
    B.position.set(k, ie, G), h.add(B), d(new BoxGeo(17, 0.5, 9), new StdMat({
      color: 7170662,
      roughness: 0.9
    }), 0, 0.1, 0, 0, B), d(new BoxGeo(17.6, 6, 9.6), m, 0, -2.9, 0, 0, B);
    let W = d(new CylGeo(4.2, 4.2, 4.2, 32, 1, false, 0, Math.PI * 1.5), de, -4, 2.45, 0, 0, B);
    d(new CylGeo(4.25, 4.25, 0.2, 32), new StdMat({
      color: 9067068,
      roughness: 0.8
    }), -4, 4.6, 0, 0, B), d(new BoxGeo(6, 3.6, 5), de, 2.4, 2.15, -0.5, 0, B), d(new BoxGeo(4.6, 2.6, 0.1), Q$, 2.2, 1.65, 2.02, 0, B), d(new BoxGeo(6.6, 0.12, 2.4), te, 2.2, 3.05, 3, 0, B);
    for (let J of [-0.8, 5]) d(new BoxGeo(0.1, 2.9, 0.1), te, J, 1.6, 4.1, 0, B);
    d(new BoxGeo(3.2, 7.5, 3.2), V, 6.4, 4.1, -1.2, 0, B), d(new BoxGeo(3.5, 2, 3.6), Q$, 6.1, 6.6, -0.8, 0, B), d(new BoxGeo(3.6, 0.12, 3.7), te, 6.1, 5.55, -0.8, 0, B), d(new BoxGeo(3.3, 1.6, 3.3), V, 6.4, 8.6, -1.2, 0, B);
    {
      let [J, ee] = ci(512, 96);
      ee.fillStyle = "#23262a", ee.fillRect(0, 0, 512, 96), ee.fillStyle = "#e8d9b8", ee.font = `44px ${vc}`, ee.textAlign = "center", ee.fillText("오설록 티뮤지엄", 256, 64), d(new Zt(3.6, 0.68), new StdMat({
        map: li(J),
        roughness: 0.6
      }), 2.4, 3.55, 2.07, 0, B);
    }
    for (let [J, ee] of [[-8, 3.8], [-1.5, 4.2], [7.8, 3]]) d(new CylGeo(0.06, 0.09, 2.6, 6), y, J, 1.5, ee, 0, B), d(new bi(0.9, 1), new StdMat({
      color: 9420634,
      roughness: 0.8,
      flatShading: true
    }), J, 3.1, ee, 0, B).scale.set(1, 1.3, 1);
    e.push({
      x: k - 4,
      z: G,
      r: 4.3
    }), p(k + 2.4, G - 0.5, 6, 5), p(k + 6.4, G - 1.2, 3.2, 3.2), a.push({
      x: k + 2.2,
      z: G + 5.9,
      room: "museum",
      name: "오설록 티뮤지엄"
    }), b(T.x + 10, T.z - 9, 0, "오설록 녹차밭", "초록 이랑이 끝없이"), b(SPOT.bija.x + 4, SPOT.bija.z + 6, 0.5, "비자림", "천년의 숲"), b(-188, 4, 1.3, "협재해수욕장", "바다 건너 비양도"), b(48, -96, 0.1, "함덕해수욕장", "에메랄드 바다 · 서우봉"), b(-124, 72, Math.atan2(-124 - Es.x, 72 - Es.z), "산방산", "종을 엎어 놓은 모양"), b(170, -86, 0.4, "하도 해녀의 집", "물질하는 해녀 삼촌들"), b(-22, -82, 0.8, "용두암", "용의 머리 바위");
  }
  {
    let T = new CylGeo(0.035, 0.035, 2.4, 6);
    T.translate(0, 1.2, 0);
    let k = new ConeGeo(1.4, 0.55, 12, 1, true);
    k.translate(0, 2.3, 0);
    let G = [["#ff7a1a", "#fff"], ["#2f8fd8", "#fff"], ["#36b37e", "#fff"]].map(([Y, re]) => {
        let [de, V] = ci(256, 32);
        for (let Q$ = 0; Q$ < 12; Q$++) V.fillStyle = Q$ % 2 ? re : Y, V.fillRect(Q$ * 256 / 12, 0, 256 / 12 + 1, 32);
        return new StdMat({
          map: li(de),
          roughness: 0.7,
          side: Ct
        });
      }),
      ie = [];
    for (let Y of rr$o) {
      if (!["함덕", "협재", "표선", "중문"].includes(Y.name)) continue;
      let re = 0;
      for (let de = 0; de < 1500 && re < 2; de++) {
        let V = f() * Math.PI * 2,
          Q$ = Math.sqrt(f()) * Y.r,
          te = Y.x + Math.cos(V) * Q$,
          B = Y.z + Math.sin(V) * Q$,
          W = u(te, B);
        if (W < (Y.name === "표선" ? 0.35 : 0.6) || W > (Y.name === "표선" ? 4.5 : 2.6)) continue;
        let J = 0,
          ee = [0, 0];
        for (let Me = 0; Me < 8; Me++) {
          let K = Me / 8 * Math.PI * 2,
            X = u(te + Math.cos(K) * 2, B + Math.sin(K) * 2);
          J = Math.max(J, Math.abs(X - W)), X < W && (ee[0] += Math.cos(K) * (W - X), ee[1] += Math.sin(K) * (W - X));
        }
        if (J > (Y.name === "표선" ? 0.9 : 0.35) || ie.some(Me => Math.hypot(Me[0] - te, Me[1] - B) < 5.5) || ti(te, B) < 2) continue;
        ie.push([te, B]), re++, d(T, v, te, W, B), d(k, G[Math.floor(f() * 3)], te, W, B, f() * 6), e.push({
          x: te,
          z: B,
          r: 0.12,
          top: W + 2.1
        }), r.push({
          x: te,
          z: B,
          y: W + 2.4,
          r: 1.25,
          top: true
        });
        let ce = Math.atan2(ee[0], ee[1]);
        for (let Me of [-1.1, 1.1]) {
          let K = te + Math.cos(ce) * Me,
            X = B - Math.sin(ce) * Me;
          ef(h, K, X, ce, [16777215, 9425896, 16765066][Math.floor(f() * 3)]), h.children[h.children.length - 1].position.y = u(K, X);
        }
      }
    }
  }
  {
    let T = rr$o.find(k => k.name === "표선");
    if (T) {
      let k = T.x,
        G = T.z;
      for (let ie = 0; ie < 60; ie++) {
        let Y = ie * 0.6,
          re = T.r * 0.6 + ie * 0.25,
          de = T.x + Math.cos(Y) * re,
          V = T.z + Math.sin(Y) * re,
          Q$ = u(de, V);
        if (Q$ > 1.6 && Q$ < 5 && ti(de, V) > 1.5 && e.every(te => te.r !== 0.12 || Math.hypot(te.x - de, te.z - V) > 6)) {
          k = de, G = V;
          break;
        }
      }
      b(k, G, Math.atan2(T.x - k, T.z - G) + Math.PI, "표선해수욕장", "넓고 얕은 하얀 모래밭");
    }
  }
  Zv.forEach((T, k) => {
    k !== 1 && N(T.x, T.z, T.yaw ?? Math.atan2(-T.x, -T.z) + Math.PI, 1);
  });
  for (let T of _s) {
    if (!T.ok) continue;
    let k = T.type === "hotel" ? EM(T.name, T.sub) : T.type === "pension" ? MM(T.name, T.roof) : T.type === "cafe" ? _M(T.name) : vM(T.name, T.sub, !!T.back),
      G = Math.cos(T.yaw),
      ie = Math.sin(T.yaw),
      Y = -1e9,
      re = 1e9;
    for (let [te, B] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0], [0, 1], [0, -1], [1, 0], [-1, 0]]) {
      let W = T.x + te * k.w / 2 * G + B * k.d / 2 * ie,
        J = T.z - te * k.w / 2 * ie + B * k.d / 2 * G,
        ee = u(W, J);
      Y = Math.max(Y, ee), re = Math.min(re, ee);
    }
    let de = Y - 0.15;
    k.group.position.set(T.x, de, T.z), k.group.rotation.y = T.yaw, h.add(k.group);
    {
      let te = (k.front || k.d / 2) + (T.type === "hotel" ? 0.5 : -0.9);
      a.push({
        x: T.x + te * ie,
        z: T.z + te * G,
        y: de + 0.4,
        room: T.type === "cafe" ? "cafe" : "stay",
        name: T.name
      });
    }
    let V = Y - re + 0.8,
      Q$ = new Mesh(new BoxGeo(k.w * 0.98, V, k.d * 0.98), Ai().basalt);
    if (Q$.position.y = -V / 2 - 0.3, k.group.add(Q$), n.push({
      x: T.x,
      z: T.z,
      hw: k.w / 2,
      hd: k.d / 2,
      c: G,
      s: ie,
      y: de + 0.4,
      deck: true
    }), T.type === "hotel") {
      let te = T.x + -1.5 * G + 6 * ie,
        B = T.z - -1.5 * ie + 6 * G;
      r.push({
        x: te,
        z: B,
        hw: 5.3,
        hd: 2.1,
        c: G,
        s: ie,
        y: de - 1.3,
        pool: true
      }), o.push({
        x: te,
        z: B,
        hw: 5.5,
        hd: 2.3,
        c: G,
        s: ie,
        y: de + 0.65
      });
    }
    {
      let te = de + (T.type === "hotel" ? 0.3 : 0.35),
        B = k.stairX || 0,
        W = k.front || k.d / 2,
        J = W,
        ee = 0;
      for (let X = 0; X < 40; X++) {
        J = W + 0.45 * (X + 0.5);
        let Te = T.x + B * G + J * ie,
          oe = T.z - B * ie + J * G;
        if (ee = u(Te, oe), te - ee - 0.3 * (X + 1) <= 0.05) break;
      }
      let ce = Math.max(0, Math.ceil((te - ee) / 0.3)),
        Me = Ai().basalt,
        K = Ai().deck;
      for (let X = 0; X < ce; X++) {
        let Te = W + 0.45 * (X + 0.5),
          oe = te - 0.3 * (X + 1) + 0.3 - de,
          z = new Mesh(new BoxGeo(3, oe + 3, 0.45), Me);
        z.position.set(B, oe - (oe + 3) / 2, Te), k.group.add(z);
        let xe = new Mesh(new BoxGeo(3, 0.06, 0.45), K);
        xe.position.set(B, oe, Te), k.group.add(xe), zn(k.group, {
          x: B,
          z: Te,
          y: oe,
          hw: 1.5,
          hd: 0.23
        });
      }
    }
    if (k.palms) for (let [te, B] of k.palms) {
      let W = T.x + te * G + B * ie,
        J = T.z - te * ie + B * G;
      Gi(h, W, de + 0.5, J, 1.6);
    }
  }
  if (I.length) {
    let T = new Zi(1, 0),
      k = new StdMat({
        color: 6775388,
        roughness: 0.95,
        flatShading: true
      }),
      G = /* @__PURE__ */new Map();
    for (let Y of I) {
      let re = Math.floor(Y.x / 80) + "," + Math.floor(Y.z / 80),
        de = G.get(re);
      de || G.set(re, de = []), de.push(Y);
    }
    let ie = new Lt();
    for (let Y of G.values()) {
      let re = new pi(T, k, Y.length);
      Y.forEach((de, V) => {
        ie.position.set(de.x, de.y, de.z), ie.rotation.set(de.r, de.r * 1.7, 0), ie.scale.set(de.s * 1.2, de.s, de.s), ie.updateMatrix(), re.setMatrixAt(V, ie.matrix);
      }), re.castShadow = false, re.receiveShadow = true, re.computeBoundingSphere(), h.add(re);
    }
    for (let Y = 0; Y < I.length; Y += 3) {
      let re = I[Y];
      re.y - u(re.x, re.z) < 0.4 && e.push({
        x: re.x,
        z: re.z,
        r: 0.3,
        top: u(re.x, re.z) + 1
      });
    }
  }
  o.push({
    x: Kt.x,
    z: Kt.z,
    r: c,
    y: l
  });
  let Ie = [];
  {
    h.updateMatrixWorld(true);
    let T = new Vec3(),
      k = new Tn(),
      G = new Vec3();
    h.traverse(ie => {
      if (ie.userData.surf || ie.userData.wall) {
        ie.getWorldPosition(T), ie.getWorldQuaternion(k), G.set(0, 0, 1).applyQuaternion(k);
        let Y = Math.atan2(G.x, G.z),
          re = Math.cos(Y),
          de = Math.sin(Y),
          V = ie.userData.surf || ie.userData.wall;
        ie.userData.surf ? r.push({
          x: T.x,
          z: T.z,
          y: T.y,
          hw: V.hw,
          hd: V.hd,
          r: V.r,
          rise: V.rise,
          top: !!V.top,
          c: re,
          s: de
        }) : V.r ? e.push({
          x: T.x,
          z: T.z,
          r: V.r,
          top: T.y + V.top
        }) : t.push({
          x: T.x,
          z: T.z,
          hw: V.hw + 0.05,
          hd: V.hd + 0.05,
          c: re,
          s: de,
          top: T.y + V.top
        });
        return;
      }
      ie.userData.seat && (ie.getWorldPosition(T), ie.getWorldQuaternion(k), G.set(0, 0, 1).applyQuaternion(k), Ie.push({
        x: T.x,
        y: T.y,
        z: T.z,
        yaw: Math.atan2(G.x, G.z),
        lie: ie.userData.seat.lie,
        used: false
      }));
    });
  }
  {
    h.updateMatrixWorld(true);
    let T = [];
    h.traverse(G => {
      if (G.isMesh && !G.isInstancedMesh && !G.isSprite) {
        let ie = new Hn().setFromObject(G);
        !ie.isEmpty() && ie.max.x - ie.min.x < 80 && T.push({
          o: G,
          bb: ie
        });
      }
    });
    let k = new fo();
    k.ray.direction.set(0, -1, 0), k.far = 200;
    for (let G of t) {
      if (G.top !== void 0 || G.hf) continue;
      let ie = Math.hypot(G.hw, G.hd) + 0.2,
        Y = T.filter(ee => ee.bb.max.x > G.x - ie && ee.bb.min.x < G.x + ie && ee.bb.max.z > G.z - ie && ee.bb.min.z < G.z + ie).map(ee => ee.o);
      if (!Y.length) continue;
      let re = 0.6,
        de = Math.max(2, Math.ceil(G.hw * 2 / re) + 1),
        V = Math.max(2, Math.ceil(G.hd * 2 / re) + 1),
        Q$ = G.hw * 2 / (de - 1),
        te = G.hd * 2 / (V - 1),
        B = new Float32Array(de * V),
        W = -1e9;
      for (let ee = 0; ee < V; ee++) for (let ce = 0; ce < de; ce++) {
        let Me = -G.hw + ce * Q$,
          K = -G.hd + ee * te,
          X = G.x + Me * G.c + K * G.s,
          Te = G.z - Me * G.s + K * G.c;
        k.ray.origin.set(X, 120, Te);
        let oe = k.intersectObjects(Y, false)[0],
          z = u(X, Te),
          xe = oe ? Math.max(oe.point.y, z) : z;
        B[ee * de + ce] = xe, W = Math.max(W, xe);
      }
      if (W - u(G.x, G.z) < 0.6) continue;
      let J = {
        x: G.x,
        z: G.z,
        c: G.c,
        s: G.s,
        hw: G.hw,
        hd: G.hd,
        y: W,
        top: true,
        hf: {
          nx: de,
          nz: V,
          sx: Q$,
          sz: te,
          data: B
        }
      };
      r.push(J), G.hf = J;
    }
  }
  let _e = [];
  {
    let T = new Hn(),
      k = new Un();
    h.updateMatrixWorld(true);
    for (let G of h.children) {
      if (G.userData.managed || (T.setFromObject(G), T.isEmpty())) continue;
      T.getBoundingSphere(k);
      let ie = k.radius > 20 ? 1e9 : k.radius > 6 ? 330 : k.radius > 2 ? 210 : 130;
      ie < 1e9 && _e.push({
        o: G,
        x: k.center.x,
        z: k.center.z,
        far: ie + k.radius
      });
    }
  }
  return {
    group: h,
    solids: e,
    boxes: t,
    platforms: n,
    floors: r,
    waters: o,
    seats: Ie,
    doors: a,
    harubangs: $$,
    shells: R,
    gyuls: j,
    flags: q,
    tewaks: F,
    cull(T, k, G = 1) {
      for (let ie of _e) ie.o.visible = Math.hypot(ie.x - T, ie.z - k) < ie.far * G;
    },
    update(T) {
      for (let k of s) k(T);
      for (let k of F) k.m.position.y = 0.05 + Math.sin(T * 1.3 + k.p) * 0.08, k.net.position.y = k.m.position.y - 0.5;
      for (let k of j) k.taken || k.mesh.scale.setScalar(1 + Math.sin(T * 4) * 0.08);
      for (let k of q) k.ring.material.opacity = k.done ? 0.15 : 0.5 + Math.sin(T * 3) * 0.25;
    }
  };
}
function RM(i, e, t) {
  let n = heightAt(i, e),
    s = 0,
    r = 1e9;
  for (let o = 0; o < 8; o++) {
    let a = o / 8 * Math.PI * 2,
      l = heightAt(i + Math.cos(a) * t, e + Math.sin(a) * t);
    s = Math.max(s, Math.abs(l - n)), r = Math.min(r, l);
  }
  return {
    d: s,
    h0: n,
    mn: r
  };
}
function TM(i, e, t, n, s) {
  let r = null,
    o = 1e9;
  for (let a = 0; a <= n; a += 1.5) {
    let l = a === 0 ? 1 : Math.ceil(a * 1.2);
    for (let c = 0; c < l; c++) {
      let h = c / l * Math.PI * 2,
        f = i + Math.cos(h) * a,
        u = e + Math.sin(h) * a,
        d = RM(f, u, t);
      if (!s(f, u, d)) continue;
      let p = d.d * 6 + a * 0.12;
      p < o && (o = p, r = {
        x: f,
        z: u
      });
    }
    if (r && o < a * 0.12 + 0.4) break;
  }
  return r;
}
var O3 = (i, e, t = 4) => i > AIRPORT.x0 - t && i < AIRPORT.x1 + t && e > AIRPORT.z0 - t && e < AIRPORT.z1 + t;
function AM() {
  let i = SPOT.gyul,
    e = SPOTS.find(r => r.id === "gyul");
  e && (e.at = {
    x: 36.2,
    z: 72.6
  });
  let t = SPOTS.find(r => r.id === "osulloc");
  t && (t.at = {
    x: SPOT.osulloc.x,
    z: SPOT.osulloc.z + 6
  });
  for (let r of SPOTS) {
    if (!r.npc || r.id === "airport" || r.id === "halla" || r.id === "osulloc" || r.id === "gyul") continue;
    let o = RM(r.at.x, r.at.z, 2.5);
    if (o.d < 0.35 && o.h0 > 1 && o.mn > 0.6) continue;
    let a = TM(r.at.x, r.at.z, 2.5, 16, (l, c, h) => h.h0 > 1 && h.mn > 0.6 && h.d < 0.5);
    a && (r.at = a);
  }
  let n = [],
    s = {
      seongeup: 34,
      ranch: 38,
      gyul: 24,
      osulloc: 28,
      city: 16,
      hado: 14,
      manjang: 14,
      seongsan: 18,
      sanbang: 18,
      jusang: 16,
      jeongbang: 14
    };
  for (let r of _s) {
    let o = r.type === "hotel" ? 14 : 6.5,
      a = null,
      l = [[r.x, r.z], ...(r.alts || [])];
    for (let c = 1; c <= 2.8 && !a; c += 0.6) for (let [h, f] of l) {
      if (a) break;
      a = TM(h, f, o * 0.9, r.near || (r.type === "hotel" ? 60 : 36), (u, d, p) => p.mn > (c > 1.5 ? 0.8 : 1.2) && p.d < (r.type === "hotel" ? 2 : 1.6) * c && !O3(u, d, r.nearAirport ? 3 : o) && n.every(x => Math.hypot(x.x - u, x.z - d) > x.size + o + 3) && SPOTS.every(x => Math.hypot(x.at.x - u, x.at.z - d) > o + 6 && Math.hypot(x.x - u, x.z - d) > Math.max(o + 4, (s[x.id] || 0) + o * 0.6)) && ti(u, d) > (r.nearAirport ? 3 : o * 0.75 + 2) * (c > 1.5 ? 0.75 : 1));
    }
    a ? (r.x = a.x, r.z = a.z, r.ok = true, n.push({
      x: a.x,
      z: a.z,
      size: o
    })) : r.ok = false;
  }
  for (let r of _s) {
    let o = 1e9,
      a = Math.atan2(r.x - 10, r.z);
    for (let l = 0; l < 32; l++) {
      let c = l / 32 * Math.PI * 2,
        h = Math.sin(c),
        f = Math.cos(c),
        u = 0,
        d = 0;
      for (u = 4; u < 90; u += 2) {
        let x = heightAt(r.x + h * u, r.z + f * u);
        if (d = Math.max(d, x - heightAt(r.x, r.z)), x < 0) break;
      }
      let p = u + d * 4;
      p < o && (o = p, a = c);
    }
    r.yaw = r.fixedYaw ?? nM(r.x, r.z), r.r = r.type === "hotel" ? 18 : 8;
  }
}
var rideMat = (i, e = 0.7) => new StdMat({
  color: i,
  roughness: e
});
function part(i, e, t, n, s, r) {
  let o = new Mesh(i, e);
  return o.position.set(t, n, s), o.castShadow = true, o.receiveShadow = true, r.add(o), o;
}
function k3() {
  let i = new Group(),
    e = rideMat(1907484, 0.65),
    t = rideMat(3812396, 0.5);
  part(new SphereGeo(0.5, 16, 12), e, 0, 0.5, 0, i).scale.set(0.85, 0.75, 1.25);
  let s = new Group();
  s.position.set(0, 0.62, 0.6), i.add(s), part(new SphereGeo(0.3, 14, 10), e, 0, 0, 0, s);
  let r = part(new CylGeo(0.13, 0.15, 0.14, 12), t, 0, -0.05, 0.3, s);
  r.rotation.x = Math.PI / 2;
  for (let l of [-1, 1]) {
    part(new SphereGeo(0.025, 6, 4), rideMat(657930), l * 0.05, -0.05, 0.38, s);
    let c = part(new ConeGeo(0.1, 0.2, 6), e, l * 0.17, 0.22, 0.05, s);
    c.rotation.z = -l * 0.5, c.rotation.x = 0.4, part(new SphereGeo(0.035, 8, 6), rideMat(16119285, 0.3), l * 0.11, 0.08, 0.25, s), part(new SphereGeo(0.018, 6, 4), rideMat(0, 0.2), l * 0.11, 0.08, 0.28, s);
  }
  let o = [];
  for (let [l, c] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    let h = new Group();
    h.position.set(l * 0.22, 0.3, c * 0.32), i.add(h), part(new CylGeo(0.07, 0.06, 0.3, 6), e, 0, -0.15, 0, h), o.push(h);
  }
  let a = part(new on(0.06, 0.02, 5, 10, Math.PI * 1.5), e, 0, 0.6, -0.62, i);
  return a.rotation.y = Math.PI / 2, {
    root: i,
    legs: o,
    head: s,
    phase: Math.random() * 6
  };
}
function CM(i = 9067066, e = true) {
  let t = new Group(),
    n = rideMat(i, 0.6),
    s = rideMat(2759956, 0.7),
    r = rideMat(1710618, 0.6),
    o = new ss(0.42, 1, 6, 14);
  o.rotateX(Math.PI / 2), part(o, n, 0, 1.15, 0, t);
  let a = new Group();
  a.position.set(0, 1.35, 0.75), a.rotation.x = 0.55, t.add(a), part(new CylGeo(0.2, 0.28, 0.85, 10), n, 0, 0.4, 0, a);
  let l = new Group();
  l.position.set(0, 0.85, 0.05), l.rotation.x = 1.5, a.add(l);
  let c = new ss(0.17, 0.4, 4, 10);
  part(c, n, 0, 0.22, 0, l), part(new SphereGeo(0.15, 10, 8), rideMat(3811872, 0.5), 0, 0.5, 0.02, l);
  for (let u of [-1, 1]) part(new ConeGeo(0.06, 0.16, 5), n, u * 0.09, -0.1, -0.1, l).rotation.x = -1.4, part(new SphereGeo(0.035, 6, 5), rideMat(328965, 0.2), u * 0.15, 0.05, 0.04, l);
  for (let u = 0; u < 6; u++) part(new BoxGeo(0.06, 0.14, 0.12), s, 0, 0.1 + u * 0.14, -0.2, a);
  let h = part(new ConeGeo(0.1, 0.8, 6), s, 0, 1, -0.92, t);
  h.rotation.x = 2.6;
  let f = [];
  for (let [u, d] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    let p = new Group();
    p.position.set(u * 0.24, 0.95, d * 0.55), t.add(p), part(new CylGeo(0.08, 0.06, 0.85, 7), n, 0, -0.43, 0, p), part(new CylGeo(0.075, 0.08, 0.1, 7), r, 0, -0.88, 0, p), f.push(p);
  }
  if (e) {
    let u = part(new CylGeo(0.45, 0.45, 0.5, 14, 1, true, -Math.PI / 2, Math.PI), rideMat(10498090, 0.5), 0, 1.22, 0, t);
    u.rotation.z = Math.PI / 2, u.material.side = Ct;
  }
  return {
    root: t,
    legs: f,
    neck: a,
    tail: h,
    phase: Math.random() * 6
  };
}
function G3() {
  let i = new Group(),
    e = rideMat(5913896, 0.9),
    t = rideMat(3022872, 0.9);
  part(new SphereGeo(0.62, 16, 12), e, 0, 0.62, 0, i).scale.set(0.85, 0.8, 1.3);
  for (let l = 0; l < 7; l++) part(new BoxGeo(0.08, 0.16, 0.16), t, 0, 1.08 - Math.abs(l - 3) * 0.02, -0.45 + l * 0.15, i);
  let s = new Group();
  s.position.set(0, 0.72, 0.78), i.add(s);
  let r = part(new ConeGeo(0.34, 0.6, 12), e, 0, 0, 0.1, s);
  r.rotation.x = Math.PI / 2;
  let o = part(new CylGeo(0.12, 0.12, 0.08, 10), rideMat(3811876, 0.6), 0, 0, 0.42, s);
  o.rotation.x = Math.PI / 2;
  for (let l of [-1, 1]) {
    let c = part(new ConeGeo(0.035, 0.18, 6), rideMat(16774880, 0.4), l * 0.12, -0.02, 0.32, s);
    c.rotation.x = -0.6, c.rotation.z = l * 0.4, part(new SphereGeo(0.04, 6, 5), rideMat(1118481, 0.2), l * 0.13, 0.12, 0.18, s);
    let h = part(new ConeGeo(0.09, 0.2, 5), t, l * 0.2, 0.2, -0.12, s);
    h.rotation.z = -l * 0.4;
  }
  let a = [];
  for (let [l, c] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    let h = new Group();
    h.position.set(l * 0.27, 0.4, c * 0.42), i.add(h), part(new CylGeo(0.08, 0.06, 0.4, 6), t, 0, -0.2, 0, h), a.push(h);
  }
  return part(new CylGeo(0.02, 0.01, 0.3, 4), t, 0, 0.7, -0.85, i).rotation.x = 0.6, {
    root: i,
    legs: a,
    head: s,
    phase: Math.random() * 6
  };
}
function V3() {
  let i = new Group(),
    e = rideMat(16184298, 0.95),
    t = rideMat(2828068, 0.7);
  for (let r = 0; r < 11; r++) {
    let o = r / 11 * Math.PI * 2;
    part(new SphereGeo(0.32, 10, 8), e, Math.cos(o) * 0.3, 0.75 + Math.sin(r * 2.1) * 0.08, Math.sin(o) * 0.45, i);
  }
  part(new SphereGeo(0.48, 14, 10), e, 0, 0.82, 0, i).scale.set(1, 0.9, 1.3);
  let n = new Group();
  n.position.set(0, 0.95, 0.72), i.add(n), part(new SphereGeo(0.2, 12, 10), t, 0, 0, 0.06, n).scale.set(0.9, 1, 1.3), part(new SphereGeo(0.17, 10, 8), e, 0, 0.14, -0.02, n);
  for (let r of [-1, 1]) part(new SphereGeo(0.07, 6, 5), t, r * 0.2, 0.04, -0.02, n).scale.set(1.6, 0.6, 0.8), part(new SphereGeo(0.025, 6, 4), rideMat(16777215, 0.3), r * 0.08, 0.05, 0.27, n);
  let s = [];
  for (let [r, o] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    let a = new Group();
    a.position.set(r * 0.2, 0.45, o * 0.35), i.add(a), part(new CylGeo(0.05, 0.045, 0.45, 6), t, 0, -0.22, 0, a), s.push(a);
  }
  return {
    root: i,
    legs: s,
    head: n,
    phase: Math.random() * 6
  };
}
function W3(i = 6080696) {
  let e = new Group(),
    t = rideMat(i, 0.35),
    n = rideMat(1710618, 0.6),
    s = new StdMat({
      color: 13421772,
      roughness: 0.3,
      metalness: 0.7
    }),
    r = [];
  for (let c of [-0.55, 0.55]) {
    let h = new Group();
    h.position.set(0, 0.36, c), e.add(h);
    let f = part(new on(0.33, 0.04, 8, 24), n, 0, 0, 0, h);
    f.rotation.y = Math.PI / 2;
    for (let u = 0; u < 4; u++) {
      let d = part(new CylGeo(8e-3, 8e-3, 0.64, 4), s, 0, 0, 0, h);
      d.rotation.x = u / 4 * Math.PI;
    }
    r.push(h);
  }
  let o = (c, h, f = 0.03, u = t) => {
    let d = new Vec3(...c),
      p = new Vec3(...h),
      x = d.distanceTo(p),
      m = part(new CylGeo(f, f, x, 6), u, 0, 0, 0, e);
    return m.position.copy(d).add(p).multiplyScalar(0.5), m.quaternion.setFromUnitVectors(new Vec3(0, 1, 0), p.clone().sub(d).normalize()), m;
  };
  o([0, 0.36, -0.55], [0, 0.85, -0.15]), o([0, 0.36, -0.55], [0, 0.4, 0.05]), o([0, 0.4, 0.05], [0, 0.85, -0.15]), o([0, 0.4, 0.05], [0, 0.95, 0.4]), o([0, 0.36, 0.55], [0, 1.05, 0.45], 0.025, s), o([0, 0.85, -0.15], [0, 0.95, 0.4]), o([-0.28, 1.08, 0.45], [0.28, 1.08, 0.45], 0.022, s), part(new BoxGeo(0.2, 0.07, 0.3), n, 0, 0.92, -0.18, e);
  let a = part(new BoxGeo(0.36, 0.24, 0.28), rideMat(13214826, 0.9), 0, 1, 0.68, e),
    l = new Group();
  l.position.set(0, 0.4, 0.05), e.add(l);
  for (let c of [-1, 1]) {
    let h = part(new BoxGeo(0.03, 0.2, 0.03), s, c * 0.1, c * 0.08, 0, l);
    part(new BoxGeo(0.1, 0.03, 0.06), n, c * 0.15, c * 0.17, 0, l);
  }
  for (let c of e.children) c.position.y += 0.05;
  return {
    root: e,
    legs: [],
    wheels: r,
    pedal: l,
    phase: 0
  };
}
var RIDE_INFO = {
    horse: {
      icon: "🐎",
      label: "조랑말 타기",
      seat: 0.95,
      walk: 10,
      run: 15,
      name: "조랑말"
    },
    boar: {
      icon: "🐗",
      label: "멧돼지 타기",
      seat: 0.62,
      walk: 9,
      run: 14,
      name: "멧돼지"
    },
    sheep: {
      icon: "🐑",
      label: "양 타기",
      seat: 0.72,
      walk: 7,
      run: 11,
      name: "양"
    },
    bike: {
      icon: "🚲",
      label: "자전거 타기",
      seat: 0.83,
      walk: 11,
      run: 17,
      name: "자전거"
    },
    duck: {
      icon: "🦆",
      label: "오리배 타기",
      seat: 0.5,
      walk: 6,
      run: 9.5,
      name: "오리배",
      water: true,
      float: 0
    },
    dolphin: {
      icon: "🐬",
      label: "돌고래 타기",
      seat: 0.55,
      walk: 9,
      run: 15,
      name: "돌고래",
      water: true,
      float: -0.16,
      dive: true,
      leap: true
    },
    seal: {
      icon: "🦭",
      label: "물개 타기",
      seat: 0.5,
      walk: 7,
      run: 11.5,
      name: "물개",
      water: true,
      float: -0.25,
      dive: true
    },
    turtle: {
      icon: "🐢",
      label: "바다거북 타기",
      seat: 0.5,
      walk: 4.5,
      run: 7,
      name: "바다거북",
      water: true,
      float: -0.3,
      dive: true
    },
    dragon: {
      icon: "🐉",
      label: "아기 용 타기",
      seat: 1.22,
      walk: 10,
      run: 17,
      name: "아기 용",
      fly: true
    },
    hoverboard: {
      icon: "🛹",
      label: "호버보드 타기",
      seat: 0.4,
      walk: 10,
      run: 16,
      name: "호버보드",
      hover: true,
      stand: true
    },
    whale: {
      icon: "🐋",
      label: "아기 고래 타기",
      seat: 0.86,
      walk: 10,
      run: 17,
      name: "아기 고래",
      water: true,
      float: -0.4,
      dive: true,
      leap: true
    }
  },
  RIDE_KINDS = ["horse", "boar", "sheep", "bike", "duck", "dolphin", "seal", "turtle", "dragon", "hoverboard", "whale"];
function X3() {
  let i = new Group(),
    e = rideMat(16765498, 0.45),
    t = rideMat(16747034, 0.5),
    n = rideMat(16777215, 0.5);
  part(new SphereGeo(1, 20, 14), e, 0, 0.18, 0, i).scale.set(0.95, 0.5, 1.5), part(new CylGeo(0.7, 0.8, 0.12, 18), n, 0, 0.5, -0.15, i).scale.set(1, 1, 1.5);
  for (let l of [-1, 1]) {
    let c = part(new SphereGeo(0.5, 12, 10), e, l * 0.86, 0.3, -0.2, i);
    c.scale.set(0.3, 0.5, 1.2), c.rotation.z = l * 0.2;
  }
  let r = part(new ConeGeo(0.3, 0.6, 8), e, 0, 0.55, -1.4, i);
  r.rotation.x = -0.9;
  let o = new Group();
  o.position.set(0, 0.5, 1.15), i.add(o), part(new CylGeo(0.22, 0.3, 0.9, 12), e, 0, 0.4, 0, o), part(new SphereGeo(0.4, 16, 12), e, 0, 1, 0.05, o);
  let a = part(new ConeGeo(0.2, 0.42, 10), t, 0, 0.95, 0.5, o);
  a.rotation.x = Math.PI / 2, a.scale.set(1.2, 1, 0.6);
  for (let l of [-1, 1]) part(new SphereGeo(0.075, 10, 8), n, l * 0.2, 1.12, 0.33, o), part(new SphereGeo(0.04, 8, 6), rideMat(1118481, 0.2), l * 0.21, 1.12, 0.39, o);
  return part(new SphereGeo(0.09, 8, 6), rideMat(16740250, 0.6), 0, 1.42, 0, o), {
    root: i,
    legs: [],
    neck: o,
    phase: Math.random() * 6,
    water: true
  };
}
function q3() {
  let i = new Group(),
    e = rideMat(6000568, 0.35),
    t = rideMat(15135482, 0.4),
    n = new Group();
  i.add(n), part(new SphereGeo(1, 20, 14), e, 0, 0.35, 0, n).scale.set(0.42, 0.42, 1.35), part(new SphereGeo(1, 16, 10), t, 0, 0.24, 0.1, n).scale.set(0.36, 0.34, 1.15);
  let r = part(new ConeGeo(0.16, 0.6, 10), e, 0, 0.3, 1.45, n);
  r.rotation.x = Math.PI / 2;
  let o = part(new ConeGeo(0.2, 0.5, 8), e, 0, 0.9, -0.15, n);
  o.scale.set(0.3, 1, 1), o.rotation.x = -0.45;
  for (let c of [-1, 1]) {
    let h = part(new ConeGeo(0.16, 0.55, 8), e, c * 0.45, 0.15, 0.45, n);
    h.scale.set(1, 1, 0.3), h.rotation.z = c * 1.9, h.rotation.y = c * 0.4, part(new SphereGeo(0.05, 8, 6), rideMat(921876, 0.2), c * 0.3, 0.45, 1, n);
  }
  let a = new Group();
  a.position.set(0, 0.35, -1.15), n.add(a);
  let l = part(new ConeGeo(0.2, 0.7, 10), e, 0, 0, -0.25, a);
  l.rotation.x = -Math.PI / 2;
  for (let c of [-1, 1]) {
    let h = part(new ConeGeo(0.18, 0.5, 8), e, c * 0.24, 0, -0.62, a);
    h.scale.set(1, 1, 0.25), h.rotation.z = c * 1.35, h.rotation.x = Math.PI / 2;
  }
  return {
    root: i,
    tilt: n,
    legs: [],
    tail: a,
    phase: Math.random() * 6,
    water: true
  };
}
function $3() {
  let i = new Group(),
    e = rideMat(7301734, 0.6),
    t = rideMat(12169898, 0.6),
    n = rideMat(1381653, 0.3),
    s = new Group();
  i.add(s), part(new SphereGeo(1, 18, 12), e, 0, 0.32, -0.1, s).scale.set(0.48, 0.42, 1.1), part(new SphereGeo(1, 14, 10), t, 0, 0.24, 0.1, s).scale.set(0.4, 0.33, 0.85);
  let o = new Group();
  o.position.set(0, 0.55, 0.9), s.add(o), part(new SphereGeo(0.34, 16, 12), e, 0, 0, 0, o), part(new SphereGeo(0.16, 10, 8), t, 0, -0.08, 0.26, o).scale.set(1.3, 0.8, 1), part(new SphereGeo(0.05, 8, 6), n, 0, -0.02, 0.4, o);
  for (let l of [-1, 1]) {
    part(new SphereGeo(0.055, 8, 6), n, l * 0.14, 0.1, 0.27, o);
    for (let h = 0; h < 2; h++) {
      let f = part(new CylGeo(6e-3, 6e-3, 0.3, 4), rideMat(16777215, 0.5), l * 0.26, -0.1 + h * 0.05, 0.3, o);
      f.rotation.z = Math.PI / 2 + l * (0.2 - h * 0.3);
    }
    let c = part(new SphereGeo(0.3, 10, 8), e, l * 0.5, 0.12, 0.3, s);
    c.scale.set(1, 0.18, 0.55), c.rotation.y = l * 0.6, c.rotation.z = -l * 0.4;
  }
  let a = new Group();
  a.position.set(0, 0.3, -1.1), s.add(a);
  for (let l of [-1, 1]) {
    let c = part(new SphereGeo(0.26, 10, 8), e, l * 0.14, 0, -0.18, a);
    c.scale.set(0.5, 0.18, 1), c.rotation.y = l * 0.35;
  }
  return {
    root: i,
    tilt: s,
    legs: [],
    tail: a,
    head: o,
    phase: Math.random() * 6,
    water: true
  };
}
function Y3() {
  let i = new Group(),
    e = rideMat(4160842, 0.5),
    t = rideMat(9420650, 0.6),
    n = rideMat(2906677, 0.6),
    s = new Group();
  i.add(s), part(new SphereGeo(0.75, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), e, 0, 0.18, 0, s).scale.set(1, 0.55, 1.2), part(new CylGeo(0.75, 0.7, 0.14, 16), rideMat(15326382, 0.6), 0, 0.14, 0, s).scale.set(1, 1, 1.2);
  for (let l = 0; l < 7; l++) {
    let c = l / 6 * Math.PI * 2;
    part(new CylGeo(0.17, 0.17, 0.03, 6), n, l === 6 ? 0 : Math.cos(c) * 0.36, l === 6 ? 0.6 : 0.47, l === 6 ? 0 : Math.sin(c) * 0.45, s);
  }
  let o = new Group();
  o.position.set(0, 0.26, 1.05), s.add(o), part(new SphereGeo(0.24, 12, 10), t, 0, 0, 0, o);
  for (let l of [-1, 1]) part(new SphereGeo(0.045, 8, 6), rideMat(1118481, 0.2), l * 0.13, 0.07, 0.18, o);
  let a = [];
  for (let [l, c, h] of [[-1, 1, 1], [1, 1, 1], [-1, -1, 0.65], [1, -1, 0.65]]) {
    let f = new Group();
    f.position.set(l * 0.62, 0.16, c * 0.5), s.add(f);
    let u = part(new SphereGeo(0.34, 10, 8), t, l * 0.22, 0, c * 0.1, f);
    u.scale.set(1 * h, 0.16, 0.5 * h), u.rotation.y = -l * c * 0.5, a.push(f);
  }
  return {
    root: i,
    tilt: s,
    legs: [],
    flip: a,
    head: o,
    phase: Math.random() * 6,
    water: true
  };
}
function Z3() {
  let i = new Group(),
    e = new Group();
  i.add(e);
  let t = rideMat(5227626, 0.5),
    n = rideMat(16771488, 0.6),
    s = rideMat(3050058, 0.6),
    r = rideMat(16748464, 0.6),
    o = rideMat(16765498, 0.4);
  part(new SphereGeo(0.75, 18, 14), t, 0, 0.8, 0, e).scale.set(0.9, 0.8, 1.35), part(new SphereGeo(0.7, 16, 12), n, 0, 0.66, 0.08, e).scale.set(0.76, 0.62, 1.2), part(new CylGeo(0.26, 0.36, 0.7, 12), t, 0, 1.12, 0.74, e).rotation.x = 0.75;
  let a = new Group();
  a.position.set(0, 1.42, 1.08), e.add(a), part(new SphereGeo(0.42, 16, 12), t, 0, 0, 0, a), part(new SphereGeo(0.27, 12, 10), t, 0, -0.1, 0.34, a).scale.set(1, 0.72, 1.1);
  for (let x of [-1, 1]) {
    part(new SphereGeo(0.12, 10, 8), rideMat(16777215, 0.3), x * 0.2, 0.12, 0.3, a), part(new SphereGeo(0.06, 8, 6), rideMat(1118481, 0.2), x * 0.21, 0.13, 0.4, a), part(new SphereGeo(0.03, 6, 5), s, x * 0.09, -0.06, 0.6, a), part(new SphereGeo(0.09, 8, 6), r, x * 0.33, -0.08, 0.2, a).scale.set(0.5, 0.8, 1);
    let m = part(new ConeGeo(0.07, 0.3, 6), o, x * 0.18, 0.44, -0.1, a);
    m.rotation.x = -0.4, m.rotation.z = -x * 0.25;
  }
  for (let x = 0; x < 6; x++) part(new ConeGeo(0.1, 0.26, 4), s, 0, 1.4 - Math.abs(x - 1.5) * 0.06 - x * 0.02, 0.45 - x * 0.3, e).rotation.x = -0.3;
  let l = new Group();
  l.position.set(0, 0.8, -0.9), e.add(l);
  let c = part(new ConeGeo(0.3, 1.3, 10), t, 0, -0.05, -0.55, l);
  c.rotation.x = -Math.PI / 2 - 0.15, part(new ConeGeo(0.17, 0.3, 4), r, 0, -0.14, -1.25, l).rotation.x = -Math.PI / 2;
  let h = [];
  for (let [x, m] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    let g = new Group();
    g.position.set(x * 0.42, 0.42, m * 0.5), e.add(g), part(new CylGeo(0.15, 0.17, 0.42, 8), t, 0, -0.21, 0, g), part(new SphereGeo(0.18, 8, 6), s, 0, -0.4, 0.05, g).scale.set(1, 0.5, 1.2), h.push(g);
  }
  let f = new Sn();
  f.moveTo(0, 0.25), f.lineTo(1.55, 0.6), f.lineTo(1.35, 0.05), f.lineTo(1.05, -0.5), f.lineTo(0.75, -0.15), f.lineTo(0.45, -0.55), f.lineTo(0, -0.35), f.closePath();
  let u = new gs(f);
  u.rotateX(Math.PI / 2);
  let d = new StdMat({
      color: 16748464,
      roughness: 0.6,
      side: Ct
    }),
    p = [];
  for (let x of [-1, 1]) {
    let m = new Group();
    m.position.set(x * 0.42, 1.2, 0.05), e.add(m);
    let g = part(u, d, 0, 0, 0, m);
    g.scale.x = x, part(new CylGeo(0.035, 0.05, 1.55, 6), s, x * 0.76, 0.01, 0.42, m).rotation.set(Math.PI / 2, 0, x * 1.34, "YXZ"), p.push(m);
  }
  return {
    root: i,
    tilt: e,
    legs: h,
    tail: l,
    wings: p,
    head: a,
    phase: 0
  };
}
function J3() {
  let i = new Group(),
    e = new Group();
  e.position.y = 0.32, i.add(e);
  let t = rideMat(2832999, 0.35),
    n = rideMat(16765498, 0.4);
  part(new CylGeo(0.34, 0.34, 0.09, 20), t, 0, 0, 0, e).scale.set(1, 1, 2.3), part(new CylGeo(0.3, 0.3, 0.1, 20), rideMat(3786456, 0.4), 0, 0.012, 0, e).scale.set(0.82, 1, 2.05);
  for (let a of [-0.36, 0.36]) part(new BoxGeo(0.36, 0.012, 0.22), rideMat(1778752, 0.9), 0, 0.066, a, e);
  part(new BoxGeo(0.1, 0.03, 0.5), n, 0, 0.06, 0, e);
  let r = new BasicMat({
      color: 8386047,
      transparent: true,
      opacity: 0.85
    }),
    o = [];
  for (let a of [-0.5, 0.5]) {
    part(new CylGeo(0.18, 0.14, 0.1, 12), rideMat(9081768, 0.3), 0, -0.08, a, e);
    let l = part(new ConeGeo(0.13, 0.3, 10), r, 0, -0.26, a, e);
    l.rotation.x = Math.PI, l.castShadow = false, o.push(l);
  }
  return {
    root: i,
    tilt: e,
    legs: [],
    jets: o,
    phase: 0
  };
}
function K3() {
  let i = new Group(),
    e = new Group();
  i.add(e);
  let t = rideMat(4165600, 0.45),
    n = rideMat(16054527, 0.5),
    s = rideMat(2779829, 0.5);
  part(new SphereGeo(1, 22, 16), t, 0, 0, 0, e).scale.set(1.05, 0.85, 1.9), part(new SphereGeo(0.98, 20, 14), n, 0, -0.14, 0.12, e).scale.set(0.95, 0.75, 1.72);
  for (let c of [-1, 1]) part(new SphereGeo(0.09, 10, 8), rideMat(1118481, 0.2), c * 0.86, 0.12, 1.1, e), part(new SphereGeo(0.03, 6, 5), rideMat(16777215, 0.2), c * 0.9, 0.16, 1.14, e), part(new SphereGeo(0.13, 8, 6), rideMat(16752570, 0.6), c * 0.8, -0.1, 1.2, e).scale.set(0.4, 0.7, 1);
  let r = [];
  for (let c of [-1, 1]) {
    let h = new Group();
    h.position.set(c * 0.95, -0.3, 0.5), e.add(h);
    let f = part(new SphereGeo(0.5, 10, 8), s, c * 0.3, 0, -0.1, h);
    f.scale.set(1, 0.16, 0.55), f.rotation.y = c * 0.5, r.push(h);
  }
  let o = new Group();
  o.position.set(0, 0.05, -1.75), e.add(o), part(new ConeGeo(0.4, 0.9, 10), t, 0, 0, -0.3, o).rotation.x = -Math.PI / 2;
  for (let c of [-1, 1]) {
    let h = part(new SphereGeo(0.5, 10, 8), s, c * 0.36, 0, -0.85, o);
    h.scale.set(0.8, 0.14, 0.55), h.rotation.y = c * 0.5;
  }
  part(new CylGeo(0.07, 0.07, 0.05, 8), s, 0, 0.85, 0.5, e);
  let a = new Group();
  a.position.set(0, 0.86, 0.5), e.add(a);
  let l = new BasicMat({
    color: 14677759,
    transparent: true,
    opacity: 0.8
  });
  part(new CylGeo(0.05, 0.03, 0.7, 6), l, 0, 0.35, 0, a).castShadow = false;
  for (let c = 0; c < 5; c++) {
    let h = c / 5 * Math.PI * 2;
    part(new SphereGeo(0.09, 6, 5), l, Math.cos(h) * 0.2, 0.72 - c % 2 * 0.1, Math.sin(h) * 0.2, a).castShadow = false;
  }
  return {
    root: i,
    tilt: e,
    legs: [],
    tail: o,
    flip: r,
    spout: a,
    phase: Math.random() * 6,
    water: true
  };
}
function makeRide(i) {
  if (RIDE_MAKERS[i]) return RIDE_MAKERS[i]();
  return i === "dragon" ? Z3() : i === "hoverboard" ? J3() : i === "whale" ? K3() : i === "boar" ? G3() : i === "sheep" ? V3() : i === "bike" ? W3() : i === "duck" ? X3() : i === "dolphin" ? q3() : i === "seal" ? $3() : i === "turtle" ? Y3() : CM(9067066, true);
}
function animateRide(i, e, t, n) {
  if (RIDE_ANIM[e]) return RIDE_ANIM[e](i, t, n);
  if (e === "bike") {
    i.phase += t * n / 0.33;
    for (let s of i.wheels) s.rotation.x = i.phase;
    i.pedal.rotation.x = i.phase * 0.6;
    return;
  }
  if (e === "dragon") {
    i.phase += t * (i.flying ? 9 : 3 + Math.min(n, 6));
    let s = i.flying ? 1 : 0.25;
    i.wings.forEach((r, o) => {
      let a = o ? 1 : -1;
      r.rotation.z = a * (0.25 - s * 0.1 + Math.sin(i.phase) * 0.6 * s), r.rotation.y = i.flying ? 0 : -a * 0.5;
    }), i.tail.rotation.y = Math.sin(i.phase * 0.5) * 0.3, i.legs.forEach((r, o) => {
      r.rotation.x = i.flying ? 0.7 : Math.sin(i.phase * 2 + (o === 0 || o === 3 ? 0 : Math.PI)) * Math.min(n / 2, 1) * 0.5;
    }), i.tilt.rotation.x = i.pitch || 0, i.tilt.position.y = i.flying ? Math.sin(i.phase * 0.5) * 0.08 : 0;
    return;
  }
  if (e === "hoverboard") {
    i.phase += t * 4, i.tilt.position.y = 0.32 + Math.sin(i.phase) * 0.04, i.tilt.rotation.x = -Math.min(n, 16) * 8e-3, i.jets.forEach((s, r) => {
      s.scale.y = 0.7 + Math.min(n, 16) * 0.06 + Math.sin(i.phase * 6 + r) * 0.15;
    });
    return;
  }
  if (e === "whale" && (i.spout.visible = Math.sin(i.phase * 0.25) > 0.75 && !(i.pitch > 0.2)), RIDE_INFO[e]?.water) {
    if (i.phase += t * (2 + Math.min(n, 8) * 0.9), e === "duck") {
      i.root.rotation.z = Math.sin(i.phase * 0.7) * 0.04, i.neck.rotation.x = Math.sin(i.phase) * 0.05;
      return;
    }
    i.tail && (i.tail.rotation.x = Math.sin(i.phase * 1.6) * (e === "dolphin" ? 0.45 : 0.3)), i.flip && i.flip.forEach((s, r) => {
      s.rotation.z = Math.sin(i.phase * 1.2 + (r % 2 ? Math.PI : 0)) * 0.45;
    }), i.tilt && (i.tilt.rotation.x = Math.sin(i.phase * 0.8) * 0.05 + (i.pitch || 0));
    return;
  }
  Zg(i, t, n, e === "horse" ? "horse" : "pig");
}
function Zg(i, e, t, n) {
  i.phase += e * (n === "pig" ? 9 : 7) * Math.min(t, 3) / 1.5;
  let s = Math.min(t / 1.2, 1) * (n === "pig" ? 0.5 : 0.6);
  i.legs.forEach((r, o) => {
    r.rotation.x = Math.sin(i.phase + (o === 0 || o === 3 ? 0 : Math.PI)) * s;
  }), i.neck && (i.neck.rotation.x = 0.55 + Math.sin(i.phase * 2) * 0.04 * s + (t < 0.1 ? 0.35 + Math.sin(performance.now() * 1e-3) * 0.1 : 0));
}
function PM(i) {
  let e = rng(55),
    t = [],
    n = [],
    s = SPOT.seongeup,
    r = s.x + 13,
    o = s.z + 15;
  for (let y = 0; y < 3; y++) {
    let v = k3();
    v.root.scale.setScalar(1.3), i.add(v.root), v.x = r + (e() - 0.5) * 4, v.z = o + (e() - 0.5) * 4, v.yaw = e() * 6, v.tx = v.x, v.tz = v.z, v.wait = e() * 3, v.petted = false, v.hearts = 0, v.home = {
      x: r,
      z: o,
      r: 3.2
    }, t.push(v);
  }
  let a = SPOT.ranch,
    l = [9067066, 5913124, 12159578, 7031346, 14208960];
  for (let y = 0; y < 5; y++) {
    let v = CM(l[y], y < 3);
    i.add(v.root), v.x = a.x + 4 + (e() - 0.5) * 24, v.z = a.z + 6 + (e() - 0.5) * 16, v.yaw = e() * 6, v.tx = v.x, v.tz = v.z, v.wait = e() * 5, v.home = {
      x: a.x + 4,
      z: a.z + 6,
      rx: 20,
      rz: 13
    }, v.rideable = y < 3, v.rider = null, n.push(v);
  }
  for (let y of n) y.kind = "horse";
  let c = n.filter(y => y.rideable),
    h = [],
    f = (y, v, E, _) => {
      let w = makeRide(y);
      return i.add(w.root), w.kind = y, w.x = v, w.z = E, w.yaw = e() * 6, w.tx = v, w.tz = E, w.wait = e() * 4, w.rider = null, w.rideable = true, w.home = {
        x: v,
        z: E,
        r: _
      }, c.push(w), y !== "bike" && h.push(w), w;
    },
    u = Fr.length,
    d = (y, v) => heightAt(y, v) > 1.2 && ti(y, v) > 2.2 && SPOTS.every(E => Math.hypot(E.at.x - y, E.at.z - v) > 6),
    p = (y, v) => {
      let [E, _] = Fr[y % u],
        [w, M] = Fr[(y + 1) % u],
        S = w - E,
        I = M - _,
        P = Math.hypot(S, I) || 1;
      return [E + -I / P * v, _ + S / P * v];
    },
    x = ["boar", "sheep", "sheep", "boar", "sheep"],
    m = 0;
  for (let y = 0; y < 16; y++) {
    let v = Math.floor(y / 16 * u + e() * 2);
    for (let E of [5, -5, 8, -8]) {
      let [_, w] = p(v, E);
      if (d(_, w)) {
        f(x[m++ % x.length], _, w, 4);
        break;
      }
    }
  }
  for (let y of ["airport", "city", "hamdeok", "udo", "seongsan", "pyoseon", "jeongbang", "hyeopjae", "sanbang", "manjang"]) {
    let v = SPOT[y];
    if (v) for (let E = 0; E < 12; E++) {
      let _ = E * 0.9,
        w = 7 + E * 0.6,
        M = v.at.x + Math.cos(_) * w,
        S = v.at.z + Math.sin(_) * w,
        I = Math.max(...[[1.3, 0], [-1.3, 0], [0, 1.3], [0, -1.3]].map(([P, H]) => Math.abs(heightAt(M + P, S + H) - heightAt(M, S))));
      if (heightAt(M, S) > 0.9 && I < 0.22 && ti(M, S) < 6 && ti(M, S) > 1.8) {
        let P = f("bike", M, S, 0);
        P.yaw = _;
        break;
      }
    }
  }
  function g(y, v, E, _) {
    if (y.rider) return;
    let w = y.tx - y.x,
      M = y.tz - y.z,
      S = Math.hypot(w, M),
      I = 0;
    if (S < 0.3) {
      if (y.wait -= v, y.wait <= 0) {
        for (let P = 0; P < 10; P++) {
          let [H, $$] = _();
          y.tx = H, y.tz = $$;
          break;
        }
        y.wait = 2 + e() * 6;
      }
    } else {
      I = E;
      let H = Math.atan2(w, M) - y.yaw;
      H = Math.atan2(Math.sin(H), Math.cos(H)), y.yaw += H * Math.min(1, v * 3), y.x += Math.sin(y.yaw) * I * v, y.z += Math.cos(y.yaw) * I * v;
    }
    y.speed = I;
  }
  return {
    pigs: t,
    horses: n,
    rides: c,
    update(y, v, E = 0, _ = 0, w = 140) {
      for (let M of h) {
        let S = Math.hypot(M.x - E, M.z - _) > w;
        M.root.visible = !S || !!M.rider, !(S && !M.rider) && (M.rider || g(M, y, M.kind === "boar" ? 1 : 0.6, () => {
          let I = e() * 6.28,
            P = Math.sqrt(e()) * M.home.r,
            H = M.home.x + Math.cos(I) * P,
            $$ = M.home.z + Math.sin(I) * P;
          return heightAt(H, $$) > 1 ? [H, $$] : [M.home.x, M.home.z];
        }), M.root.position.set(M.x, heightAt(M.x, M.z), M.z), M.root.rotation.y = M.yaw, animateRide(M, M.kind, y, M.speed || 0));
      }
      for (let M of c) M.kind === "bike" && (M.root.visible = Math.hypot(M.x - E, M.z - _) < w + 20 || !!M.rider, M.rider ? animateRide(M, "bike", y, M.speed || 0) : (M.root.position.set(M.x, heightAt(M.x, M.z), M.z), M.root.rotation.y = M.yaw));
      for (let M of t) {
        if (Math.hypot(M.x - E, M.z - _) > w) {
          M.root.visible = false;
          continue;
        }
        M.root.visible = true, g(M, y, 0.7, () => {
          let S = e() * 6.28,
            I = Math.sqrt(e()) * M.home.r;
          return [M.home.x + Math.cos(S) * I, M.home.z + Math.sin(S) * I];
        }), M.root.position.set(M.x, heightAt(M.x, M.z), M.z), M.root.rotation.y = M.yaw, Zg(M, y, M.speed, "pig"), M.head.rotation.x = Math.sin(v * 2 + M.phase) * 0.12 + (M.hearts > 0 ? Math.sin(v * 20) * 0.15 : 0), M.hearts > 0 && (M.hearts -= y);
      }
      for (let M of n) M.rider || g(M, y, 1.1, () => {
        let S = e() * 6.28,
          I = Math.sqrt(e());
        return [M.home.x + Math.cos(S) * I * M.home.rx, M.home.z + Math.sin(S) * I * M.home.rz];
      }), M.root.position.set(M.x, heightAt(M.x, M.z), M.z), M.root.rotation.y = M.yaw, Zg(M, y, M.speed || 0, "horse");
    }
  };
}
var Mc = {
  name: "CopyShader",
  uniforms: {
    tDiffuse: {
      value: null
    },
    opacity: {
      value: 1
    }
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`
};
var Hs = class {
    constructor() {
      this.isPass = true, this.enabled = true, this.needsSwap = true, this.clear = false, this.renderToScreen = false;
    }
    setSize() {}
    render() {
      console.error("THREE.Pass: .render() must be implemented in derived pass.");
    }
    dispose() {}
  },
  j3 = new zr(-1, 1, 1, -1, 0, 1),
  Kg = class extends lt {
    constructor() {
      super(), this.setAttribute("position", new He([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new He([0, 2, 0, 0, 2, 0], 2));
    }
  },
  Q3 = new Kg(),
  Ec = class {
    constructor(e) {
      this._mesh = new Mesh(Q3, e);
    }
    dispose() {
      this._mesh.geometry.dispose();
    }
    render(e) {
      e.render(this._mesh, j3);
    }
    get material() {
      return this._mesh.material;
    }
    set material(e) {
      this._mesh.material = e;
    }
  };
var Da = class extends Hs {
  constructor(e, t = "tDiffuse") {
    super(), this.textureID = t, this.uniforms = null, this.material = null, e instanceof xn ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = yo.clone(e.uniforms), this.material = new xn({
      name: e.name !== void 0 ? e.name : "unspecified",
      defines: Object.assign({}, e.defines),
      uniforms: this.uniforms,
      vertexShader: e.vertexShader,
      fragmentShader: e.fragmentShader
    })), this._fsQuad = new Ec(this.material);
  }
  render(e, t, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var sf = class extends Hs {
    constructor(e, t) {
      super(), this.scene = e, this.camera = t, this.clear = true, this.needsSwap = false, this.inverse = false;
    }
    render(e, t, n) {
      let s = e.getContext(),
        r = e.state;
      r.buffers.color.setMask(false), r.buffers.depth.setMask(false), r.buffers.color.setLocked(true), r.buffers.depth.setLocked(true);
      let o, a;
      this.inverse ? (o = 0, a = 1) : (o = 1, a = 0), r.buffers.stencil.setTest(true), r.buffers.stencil.setOp(s.REPLACE, s.REPLACE, s.REPLACE), r.buffers.stencil.setFunc(s.ALWAYS, o, 4294967295), r.buffers.stencil.setClear(a), r.buffers.stencil.setLocked(true), e.setRenderTarget(n), this.clear && e.clear(), e.render(this.scene, this.camera), e.setRenderTarget(t), this.clear && e.clear(), e.render(this.scene, this.camera), r.buffers.color.setLocked(false), r.buffers.depth.setLocked(false), r.buffers.color.setMask(true), r.buffers.depth.setMask(true), r.buffers.stencil.setLocked(false), r.buffers.stencil.setFunc(s.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(s.KEEP, s.KEEP, s.KEEP), r.buffers.stencil.setLocked(true);
    }
  },
  cp = class extends Hs {
    constructor() {
      super(), this.needsSwap = false;
    }
    render(e) {
      e.state.buffers.stencil.setLocked(false), e.state.buffers.stencil.setTest(false);
    }
  };
var hp = class {
  constructor(e, t) {
    if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === void 0) {
      let n = e.getSize(new be());
      this._width = n.width, this._height = n.height, t = new Rn(this._width * this._pixelRatio, this._height * this._pixelRatio, {
        type: kn
      }), t.texture.name = "EffectComposer.rt1";
    } else this._width = t.width, this._height = t.height;
    this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = true, this.passes = [], this.copyPass = new Da(Mc), this.copyPass.material.blending = er, this.timer = new Nr();
  }
  swapBuffers() {
    let e = this.readBuffer;
    this.readBuffer = this.writeBuffer, this.writeBuffer = e;
  }
  addPass(e) {
    this.passes.push(e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  insertPass(e, t) {
    this.passes.splice(t, 0, e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  removePass(e) {
    let t = this.passes.indexOf(e);
    t !== -1 && this.passes.splice(t, 1);
  }
  isLastEnabledPass(e) {
    for (let t = e + 1; t < this.passes.length; t++) if (this.passes[t].enabled) return false;
    return true;
  }
  render(e) {
    this.timer.update(), e === void 0 && (e = this.timer.getDelta());
    let t = this.renderer.getRenderTarget(),
      n = false;
    for (let s = 0, r = this.passes.length; s < r; s++) {
      let o = this.passes[s];
      if (o.enabled !== false) {
        if (o.renderToScreen = this.renderToScreen && this.isLastEnabledPass(s), o.render(this.renderer, this.writeBuffer, this.readBuffer, e, n), o.needsSwap) {
          if (n) {
            let a = this.renderer.getContext(),
              l = this.renderer.state.buffers.stencil;
            l.setFunc(a.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e), l.setFunc(a.EQUAL, 1, 4294967295);
          }
          this.swapBuffers();
        }
        sf !== void 0 && (o instanceof sf ? n = true : o instanceof cp && (n = false));
      }
    }
    this.renderer.setRenderTarget(t);
  }
  reset(e) {
    if (e === void 0) {
      let t = this.renderer.getSize(new be());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = t.width, this._height = t.height, e = this.renderTarget1.clone(), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2;
  }
  setSize(e, t) {
    this._width = e, this._height = t;
    let n = this._width * this._pixelRatio,
      s = this._height * this._pixelRatio;
    this.renderTarget1.setSize(n, s), this.renderTarget2.setSize(n, s);
    for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, s);
  }
  setPixelRatio(e) {
    this._pixelRatio = e, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
};
var up = class extends Hs {
  constructor(e, t, n = null, s = null, r = null) {
    super(), this.scene = e, this.camera = t, this.overrideMaterial = n, this.clearColor = s, this.clearAlpha = r, this.clear = true, this.clearDepth = false, this.needsSwap = false, this.isRenderPass = true, this._oldClearColor = new Color();
  }
  render(e, t, n) {
    let s = e.autoClear;
    e.autoClear = false;
    let r, o;
    this.overrideMaterial !== null && (o = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (e.getClearColor(this._oldClearColor), e.setClearColor(this.clearColor, e.getClearAlpha())), this.clearAlpha !== null && (r = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha)), this.clearDepth == true && e.clearDepth(), e.setRenderTarget(this.renderToScreen ? null : n), this.clear === true && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), e.render(this.scene, this.camera), this.clearColor !== null && e.setClearColor(this._oldClearColor), this.clearAlpha !== null && e.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = o), e.autoClear = s;
  }
};
var IM = {
  name: "LuminosityHighPassShader",
  uniforms: {
    tDiffuse: {
      value: null
    },
    luminosityThreshold: {
      value: 1
    },
    smoothWidth: {
      value: 1
    },
    defaultColor: {
      value: new Color(0)
    },
    defaultOpacity: {
      value: 0
    }
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`
};
var _c = class i extends Hs {
  constructor(e, t = 1, n, s) {
    super(), this.strength = t, this.radius = n, this.threshold = s, this.resolution = e !== void 0 ? new be(e.x, e.y) : new be(256, 256), this.clearColor = new Color(0, 0, 0), this.needsSwap = false, this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2),
      o = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new Rn(r, o, {
      type: kn,
      depthBuffer: false
    }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = false;
    for (let h = 0; h < this.nMips; h++) {
      let f = new Rn(r, o, {
        type: kn,
        depthBuffer: false
      });
      f.texture.name = "UnrealBloomPass.h" + h, f.texture.generateMipmaps = false, this.renderTargetsHorizontal.push(f);
      let u = new Rn(r, o, {
        type: kn,
        depthBuffer: false
      });
      u.texture.name = "UnrealBloomPass.v" + h, u.texture.generateMipmaps = false, this.renderTargetsVertical.push(u), r = Math.round(r / 2), o = Math.round(o / 2);
    }
    let a = IM;
    this.highPassUniforms = yo.clone(a.uniforms), this.highPassUniforms.luminosityThreshold.value = s, this.highPassUniforms.smoothWidth.value = 0.01, this.materialHighPassFilter = new xn({
      uniforms: this.highPassUniforms,
      vertexShader: a.vertexShader,
      fragmentShader: a.fragmentShader
    }), this.separableBlurMaterials = [];
    let l = [6, 10, 14, 18, 22];
    r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    for (let h = 0; h < this.nMips; h++) this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])), this.separableBlurMaterials[h].uniforms.invSize.value = new be(1 / r, 1 / o), r = Math.round(r / 2), o = Math.round(o / 2);
    this.compositeMaterial = this._getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = t, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    let c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new Vec3(1, 1, 1), new Vec3(1, 1, 1), new Vec3(1, 1, 1), new Vec3(1, 1, 1), new Vec3(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, this.copyUniforms = yo.clone(Mc.uniforms), this.blendMaterial = new xn({
      uniforms: this.copyUniforms,
      vertexShader: Mc.vertexShader,
      fragmentShader: Mc.fragmentShader,
      premultipliedAlpha: true,
      blending: ys,
      depthTest: false,
      depthWrite: false,
      transparent: true
    }), this._oldClearColor = new Color(), this._oldClearAlpha = 1, this._basic = new BasicMat(), this._fsQuad = new Ec(null);
  }
  dispose() {
    for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose();
    for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose();
    this.renderTargetBright.dispose();
    for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose();
    this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this._basic.dispose(), this._fsQuad.dispose();
  }
  setSize(e, t) {
    let n = Math.round(e / 2),
      s = Math.round(t / 2);
    this.renderTargetBright.setSize(n, s);
    for (let r = 0; r < this.nMips; r++) this.renderTargetsHorizontal[r].setSize(n, s), this.renderTargetsVertical[r].setSize(n, s), this.separableBlurMaterials[r].uniforms.invSize.value = new be(1 / n, 1 / s), n = Math.round(n / 2), s = Math.round(s / 2);
  }
  render(e, t, n, s, r) {
    e.getClearColor(this._oldClearColor), this._oldClearAlpha = e.getClearAlpha();
    let o = e.autoClear;
    e.autoClear = false, e.setClearColor(this.clearColor, 0), r && e.state.buffers.stencil.setTest(false), this.renderToScreen && (this._fsQuad.material = this._basic, this._basic.map = n.texture, e.setRenderTarget(null), e.clear(), this._fsQuad.render(e)), this.highPassUniforms.tDiffuse.value = n.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this._fsQuad.material = this.materialHighPassFilter, e.setRenderTarget(this.renderTargetBright), e.clear(), this._fsQuad.render(e);
    let a = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++) this._fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = a.texture, this.separableBlurMaterials[l].uniforms.direction.value = i.BlurDirectionX, e.setRenderTarget(this.renderTargetsHorizontal[l]), e.clear(), this._fsQuad.render(e), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = i.BlurDirectionY, e.setRenderTarget(this.renderTargetsVertical[l]), e.clear(), this._fsQuad.render(e), a = this.renderTargetsVertical[l];
    this._fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, e.setRenderTarget(this.renderTargetsHorizontal[0]), e.clear(), this._fsQuad.render(e), this._fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, r && e.state.buffers.stencil.setTest(true), this.renderToScreen ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(n), this._fsQuad.render(e)), e.setClearColor(this._oldClearColor, this._oldClearAlpha), e.autoClear = o;
  }
  _getSeparableBlurMaterial(e) {
    let t = [],
      n = e / 3;
    for (let o = 0; o < e; o++) t.push(0.39894 * Math.exp(-0.5 * o * o / (n * n)) / n);
    let s = [],
      r = [];
    for (let o = 1; o < e; o += 2) {
      let a = t[o],
        l = o + 1 < e ? t[o + 1] : 0,
        c = a + l;
      s.push((o * a + (o + 1) * l) / c), r.push(c);
    }
    return new xn({
      defines: {
        KERNEL_PAIRS: s.length
      },
      uniforms: {
        colorTexture: {
          value: null
        },
        invSize: {
          value: new be(0.5, 0.5)
        },
        direction: {
          value: new be(0.5, 0.5)
        },
        centerWeight: {
          value: t[0]
        },
        gaussianOffsets: {
          value: s
        },
        gaussianWeights: {
          value: r
        }
      },
      vertexShader: `

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,
      fragmentShader: `

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`
    });
  }
  _getCompositeMaterial(e) {
    return new xn({
      defines: {
        NUM_MIPS: e
      },
      uniforms: {
        blurTexture1: {
          value: null
        },
        blurTexture2: {
          value: null
        },
        blurTexture3: {
          value: null
        },
        blurTexture4: {
          value: null
        },
        blurTexture5: {
          value: null
        },
        bloomStrength: {
          value: 1
        },
        bloomFactors: {
          value: null
        },
        bloomTintColors: {
          value: null
        },
        bloomRadius: {
          value: 0
        }
      },
      vertexShader: `

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,
      fragmentShader: `

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`
    });
  }
};
_c.BlurDirectionX = new be(1, 0);
_c.BlurDirectionY = new be(0, 1);
var LM = {
  name: "FXAAShader",
  uniforms: {
    tDiffuse: {
      value: null
    },
    resolution: {
      value: new be(1 / 1024, 1 / 512)
    }
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`
};
var eR = {
  uniforms: {
    tDiffuse: {
      value: null
    },
    uExposure: {
      value: 0.74
    },
    uSaturation: {
      value: 1.18
    },
    uContrast: {
      value: 0.2
    },
    uLift: {
      value: new Vec3(-6e-3, 0, 0.012)
    },
    uGain: {
      value: new Vec3(1.035, 1, 0.955)
    },
    uVignette: {
      value: 0.16
    },
    uAspect: {
      value: 1.6
    }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uExposure, uSaturation, uContrast, uVignette, uAspect;
    uniform vec3 uLift, uGain;
    varying vec2 vUv;
    vec3 rrtOdt( vec3 v ) {
      vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
      vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
      return a / b;
    }
    vec3 aces( vec3 c ) {
      const mat3 m1 = mat3( vec3( 0.59719, 0.07600, 0.02840 ), vec3( 0.35458, 0.90834, 0.13383 ), vec3( 0.04823, 0.01566, 0.83777 ) );
      const mat3 m2 = mat3( vec3( 1.60475, - 0.10208, - 0.00327 ), vec3( - 0.53108, 1.10813, - 0.07276 ), vec3( - 0.07367, - 0.00605, 1.07602 ) );
      return clamp( m2 * rrtOdt( m1 * ( c / 0.6 ) ), 0.0, 1.0 );
    }
    // 그늘이 새까맣게 눌리지 않도록 아주 어두운 부분만 밝기를 되돌린다 (색감은 ACES 그대로)
    vec3 film( vec3 c ) {
      vec3 a = aces( c );
      const vec3 W = vec3( 0.2126, 0.7152, 0.0722 );
      float lx = dot( max( c, 0.0 ), W ), la = dot( a, W );
      float k = clamp( lx * 0.7 / max( la, 1e-5 ), 1.0, 3.0 );
      return a * mix( 1.0, k, 0.6 * ( 1.0 - smoothstep( 0.03, 0.08, lx ) ) );
    }
    vec3 toSrgb( vec3 c ) { return mix( c * 12.92, 1.055 * pow( max( c, 0.0 ), vec3( 1.0 / 2.4 ) ) - 0.055, step( vec3( 0.0031308 ), c ) ); }
    float rand( vec2 co ) { return fract( sin( dot( co, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
    void main() {
      vec3 hdr = texture2D( tDiffuse, vUv ).rgb;
      vec3 c = toSrgb( film( hdr * uExposure ) );
      float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
      c = mix( vec3( l ), c, uSaturation );
      c = mix( c, c * c * ( 3.0 - 2.0 * c ), uContrast * smoothstep( 0.04, 0.4, c ) );
      c = c * uGain + uLift * ( 1.0 - c );
      vec2 q = ( vUv - 0.5 ) * vec2( uAspect, 1.0 );
      c *= 1.0 - uVignette * smoothstep( 0.35, 1.25, length( q ) );
      c += ( rand( vUv * 997.0 ) - 0.5 ) / 255.0;
      gl_FragColor = vec4( clamp( c, 0.0, 1.0 ), 1.0 );
    }`
};
function createPost(i, e, t) {
  let n = i.getDrawingBufferSize(new be()),
    s = new Rn(n.x, n.y, {
      type: kn,
      samples: 4
    }),
    r = new hp(i, s),
    o = new up(e, t);
  r.addPass(o);
  let a = new _c(new be(n.x, n.y), 0.28, 0.5, 2.2);
  r.addPass(a);
  let l = new Da(eR);
  r.addPass(l);
  let c = new Da(LM);
  r.addPass(c);
  function h(f, u, d) {
    r.setPixelRatio(d), r.setSize(f, u), c.material.uniforms.resolution.value.set(1 / (f * d), 1 / (u * d)), l.uniforms.uAspect.value = f / u;
  }
  return {
    composer: r,
    bloom: a,
    grade: l,
    fxaa: c,
    setSize: h,
    setQuality(f) {
      a.enabled = f.bloom, c.enabled = f.fxaa, r.renderTarget1.samples = r.renderTarget2.samples = f.msaa;
    },
    render(f) {
      r.render(f);
    }
  };
}
var SKINS = ["#f7ddc9", "#efcdb0", "#e0b592", "#c79270", "#946446"],
  Na = ["tshirt", "stripe", "overall", "dress", "hoodie", "galot"],
  NM = {
    tshirt: "티셔츠",
    stripe: "줄무늬",
    overall: "멜빵바지",
    dress: "원피스",
    hoodie: "후드티",
    galot: "갈옷",
    wetsuit: "해녀복"
  },
  wc = ["short", "bob", "long", "pony", "curly", "bun", "buzz", "perm", "twoblock", "dread", "h_cap", "h_crown", "h_cake", "h_star", "h_banana", "h_heli", "h_hallabong", "h_straw"],
  Qg = {
    short: "짧은 머리",
    bob: "단발",
    long: "긴 생머리",
    pony: "포니테일",
    curly: "곱슬머리",
    bun: "똥머리",
    buzz: "스포츠 머리",
    perm: "파마 머리",
    twoblock: "투블럭",
    dread: "레게 머리",
    h_cap: "🧢 캡모자",
    h_crown: "👑 왕관",
    h_cake: "🎂 케이크",
    h_star: "⭐ 별 인형",
    h_banana: "🍌 바나나 인형",
    h_heli: "🚁 헬리콥터 모자",
    h_hallabong: "🍊 한라봉 모자",
    h_straw: "👒 밀짚모자"
  },
  ex = ["#2f6fb5", "#e8e4da", "#d94a3d", "#f2a33a", "#3d9b6e", "#8b6cc4", "#ef8fb0", "#2b2f3a", "#58b8c9", "#c8b28e"],
  ar = ["#231915", "#4a2d1d", "#7a4a2a", "#b07a45", "#e0be78", "#c43d5a", "#e889b4", "#6a7cc2", "#8a8f99"],
  tR = {
    h_cap: "bob",
    h_crown: "long",
    h_cake: "bob",
    h_star: "short",
    h_banana: "short",
    h_heli: "short",
    h_hallabong: "bob",
    h_straw: "long",
    h_goggles: "short"
  };
function bc(i, e) {
  let t = document.createElement("canvas");
  return t.width = i, t.height = e, [t, t.getContext("2d")];
}
function fp(i, e) {
  let t = new Color(i);
  return t.multiplyScalar(e), "#" + t.getHexString();
}
var tx = '"Jua","Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif',
  jg = /* @__PURE__ */new Map(),
  HM = /* @__PURE__ */new Set();
function zM(i, e = "smile") {
  let t = i + e;
  if (jg.has(t)) return jg.get(t);
  let [n, s] = bc(512, 256);
  s.fillStyle = i, s.fillRect(0, 0, 512, 256);
  let r = 128,
    o = 136;
  s.fillStyle = "rgba(245,120,120,0.32)";
  for (let l of [-1, 1]) s.beginPath(), s.ellipse(r + l * 34, o + 24, 13, 8, 0, 0, Math.PI * 2), s.fill();
  if (s.fillStyle = "#2a1c18", s.strokeStyle = "#2a1c18", s.lineCap = "round", e === "happy") {
    s.lineWidth = 5;
    for (let l of [-1, 1]) s.beginPath(), s.arc(r + l * 22, o + 4, 8, Math.PI * 1.15, Math.PI * 1.85), s.stroke();
  } else if (e === "wink") s.lineWidth = 5, s.beginPath(), s.arc(r - 22, o + 4, 8, Math.PI * 1.15, Math.PI * 1.85), s.stroke(), s.beginPath(), s.ellipse(r + 22, o, 6.5, 9, 0, 0, Math.PI * 2), s.fill();else for (let l of [-1, 1]) s.fillStyle = "#2a1c18", s.beginPath(), s.ellipse(r + l * 22, o, 7, 9.5, 0, 0, Math.PI * 2), s.fill(), s.fillStyle = "#fff", s.beginPath(), s.arc(r + l * 22 + 2.5, o - 4, 2.6, 0, Math.PI * 2), s.fill();
  s.strokeStyle = "rgba(60,40,30,0.85)", s.lineWidth = 3.2, s.lineCap = "round";
  for (let l of [-1, 1]) s.beginPath(), s.moveTo(r + l * 14, o - 15), s.quadraticCurveTo(r + l * 22, o - 19, r + l * 30, o - 15), s.stroke();
  s.fillStyle = fp(i, 0.82), s.beginPath(), s.ellipse(r, o + 14, 3, 2, 0, 0, Math.PI * 2), s.fill(), s.strokeStyle = "#8a3b32", s.lineWidth = 3.5, s.beginPath(), s.arc(r, o + 20, 7, Math.PI * 0.18, Math.PI * 0.82), s.stroke();
  let a = new CanvasTex(n);
  return a.colorSpace = SRGB, a.anisotropy = 4, jg.set(t, a), HM.add(a), a;
}
function nR(i, e) {
  let [t, n] = bc(512, 256),
    s = fp(e, 0.68),
    r = fp(e, 1.2),
    o = 256,
    a = h => {
      n.fillStyle = h, n.fillRect(0, 170, 512, 86);
    };
  if (n.fillStyle = e, n.fillRect(0, 0, 512, 256), i === "tshirt") a("#3b4a6b"), n.fillStyle = "#fff", n.font = `bold 44px ${tx}`, n.textAlign = "center", n.fillText("제주", o, 120);else if (i === "stripe") {
    n.fillStyle = "#f4f1ea", n.fillRect(0, 0, 512, 170), n.fillStyle = e;
    for (let h = 22; h < 165; h += 22) n.fillRect(0, h, 512, 9);
    a("#2b3550");
  } else if (i === "overall") {
    n.fillStyle = "#f6f3ea", n.fillRect(0, 0, 512, 256), n.fillStyle = "#4a6fa5", n.fillRect(0, 120, 512, 136), n.fillRect(o - 46, 60, 92, 70);
    for (let h of [-1, 1]) n.fillRect(o + h * 38 - 8, 0, 16, 70);
    n.fillStyle = "#e8c35a";
    for (let h of [-1, 1]) n.beginPath(), n.arc(o + h * 34, 70, 6, 0, 7), n.fill();
    n.fillStyle = e, n.fillRect(0, 0, 512, 22);
  } else if (i === "dress") {
    n.fillStyle = "#fff";
    for (let h = 0; h < 80; h++) n.beginPath(), n.arc(h * 73 % 512, 40 + h * 131 % 210, 5, 0, 7), n.fill();
    n.fillStyle = "#fff", n.beginPath(), n.moveTo(o - 50, 0), n.lineTo(o, 34), n.lineTo(o + 50, 0), n.fill();
  } else if (i === "hoodie") {
    n.fillStyle = s, n.fillRect(o - 60, 110, 120, 50), n.strokeStyle = "#fafafa", n.lineWidth = 5;
    for (let h of [-1, 1]) n.beginPath(), n.moveTo(o + h * 16, 6), n.lineTo(o + h * 18, 70), n.stroke();
    a("#3a3a42");
  } else i === "galot" ? (n.fillStyle = "#b4652f", n.fillRect(0, 0, 512, 256), n.fillStyle = "#8c4a22", n.fillRect(o - 3, 0, 6, 170), n.fillRect(0, 168, 512, 6), n.strokeStyle = "#7a3e1c", n.lineWidth = 4, n.beginPath(), n.moveTo(o, 60), n.lineTo(o + 30, 100), n.stroke(), n.beginPath(), n.moveTo(o, 60), n.lineTo(o + 14, 108), n.stroke()) : i === "wetsuit" && (n.fillStyle = "#1b1d22", n.fillRect(0, 0, 512, 256), n.fillStyle = "#ff7a1a", n.fillRect(0, 90, 512, 8), n.fillRect(o - 4, 0, 8, 90));
  let l = n.createLinearGradient(0, 0, 0, 20);
  l.addColorStop(0, "rgba(0,0,0,0.3)"), l.addColorStop(1, "rgba(0,0,0,0)"), n.fillStyle = l, n.fillRect(0, 0, 512, 20);
  let c = new CanvasTex(t);
  return c.colorSpace = SRGB, c.anisotropy = 4, c.wrapS = Yn, c.offset.x = 0.5, c;
}
var Ao = null;
function iR() {
  if (Ao) return Ao;
  let [i, e] = bc(256, 64);
  e.fillStyle = "#d8d8d8", e.fillRect(0, 0, 256, 64);
  for (let t = 0; t < 260; t++) {
    let n = Math.random() * 256;
    e.fillStyle = `rgba(${Math.random() < 0.5 ? "255,255,255" : "90,90,90"},${0.15 + Math.random() * 0.25})`, e.fillRect(n, 0, 1 + Math.random() * 1.5, 64);
  }
  return Ao = new CanvasTex(i), Ao.wrapS = Ao.wrapT = Yn, Ao.colorSpace = SRGB, Ao;
}
var Jt = 0.34,
  Co = (i, e, t) => new Vec3(t * Math.sin(i) * Math.sin(e), t * Math.cos(i), t * Math.sin(i) * Math.cos(e));
function za(i = 0.62, e = 0.3, t = Jt + 0.014, n = 0.012) {
  let o = [],
    a = [],
    l = [],
    c = [];
  for (let f = 0; f <= 14; f++) for (let u = 0; u <= 40; u++) {
    let d = u / 40 * Math.PI * 2,
      p = Math.pow(Math.max(0, Math.cos(d)), 1.4),
      x = (i + (e - i) * p) * Math.PI,
      m = f / 14 * x,
      g = t + Math.sin(d * 7 + m * 5) * n * (f / 14) + (f === 14 ? 4e-3 : 0),
      y = Co(m, d, g);
    o.push(y.x, y.y, y.z), l.push(u / 40 * 6, f / 14);
    let v = 0.78 + 0.32 * Math.sin(m * 2.4) ** 2;
    a.push(v, v, v);
  }
  for (let f = 0; f < 14; f++) for (let u = 0; u < 40; u++) {
    let d = f * 41 + u,
      p = d + 40 + 1;
    c.push(d, p, d + 1, p, p + 1, d + 1);
  }
  let h = new lt();
  return h.setAttribute("position", new He(o, 3)), h.setAttribute("color", new He(a, 3)), h.setAttribute("uv", new He(l, 2)), h.setIndex(c), h.computeVertexNormals(), h;
}
function or(i, e, t = 0.02) {
  let n = i.length,
    s = [],
    r = [],
    o = [],
    a = [];
  for (let c = 0; c < n; c++) {
    let h = i[c],
      f = c / (n - 1),
      u = (c < n - 1 ? i[c + 1].clone().sub(h) : h.clone().sub(i[c - 1])).normalize(),
      d = h.clone().setY(h.y * 0.3).normalize(),
      p = new Vec3().crossVectors(u, d).normalize(),
      x = e * (Math.pow(1 - f, 0.55) * 0.85 + 0.15);
    for (let [m, g] of [[0, 0], [0.5, t], [1, 0]]) {
      let y = h.clone().addScaledVector(p, (m - 0.5) * x).addScaledVector(d, g * (1 - f * 0.5));
      s.push(y.x, y.y, y.z), o.push(m, f * 2);
      let v = 0.75 + 0.35 * Math.sin(f * Math.PI) - 0.1 * f;
      r.push(v, v, v);
    }
  }
  for (let c = 0; c < n - 1; c++) {
    let h = c * 3;
    a.push(h, h + 3, h + 1, h + 1, h + 3, h + 4, h + 1, h + 4, h + 2, h + 2, h + 4, h + 5);
  }
  let l = new lt();
  return l.setAttribute("position", new He(s, 3)), l.setAttribute("color", new He(r, 3)), l.setAttribute("uv", new He(o, 2)), l.setIndex(a), l.computeVertexNormals(), l;
}
function kr(i, e, t, n, s = Jt + 0.02, r = 0.04, o = 0, a = 12) {
  let l = [];
  for (let c = 0; c <= a; c++) {
    let h = c / a,
      f = (e + (t - e) * Math.min(1, h * 1.6)) * Math.PI,
      u = Co(f, i, s + r * h * h);
    if (h > 0.62 && n !== null) {
      let d = (h - 0.62) / 0.38,
        p = Co(t * Math.PI, i, s + r * 0.4);
      u = new Vec3(p.x * (1 + d * 0.12), p.y + (n - p.y) * d, p.z * (1 + d * 0.12));
    }
    o && (u.x += Math.sin(h * 9 + i * 3) * o * h, u.z += Math.cos(h * 9 + i * 2) * o * h), l.push(u);
  }
  return l;
}
function sR(i, e, t = false, n = t) {
  let s = [],
    r = rR(i.length * 7 + e.length),
    o = (f, u, d = 1, p = 0) => {
      for (let x = 0; x < f; x++) {
        let m = f === 1 ? 0 : x / (f - 1) - 0.5,
          g = m * 1.35 * d + p,
          y = 0.4 + u * (0.6 + r() * 0.5) * (1 - Math.abs(m) * 0.3);
        if (t) s.push(or(kr(g, 0.33, y + 0.02, null, Jt + 8e-3, 0.01, 0, 6), 0.15 + r() * 0.03, 0.012));else {
          let v = kr(g, 0.12, Math.min(y, 0.42), null, Jt + 0.018, 0.02, 0, 8);
          v.forEach((E, _) => {
            let w = _ / (v.length - 1);
            w > 0.7 && E.setLength(E.length() - (w - 0.7) / 0.3 * 0.03);
          }), s.push(or(v, 0.2 + r() * 0.03, 0.012));
        }
      }
    },
    a = (f, u, d = 0.62, p = 0.17, x = 0, m = 0.95) => {
      for (let g = 0; g < f; g++) {
        let y = m + g / (f - 1) * (Math.PI * 2 - m * 2) + (r() - 0.5) * 0.08;
        t ? s.push(or(kr(y, 0.44, Math.max(d, 0.56), u !== null ? u + (r() - 0.5) * 0.06 : null, Jt + 0.01, 0.03, x), p + r() * 0.04, 0.016)) : s.push(or(kr(y, 0.3, d, u !== null ? u + (r() - 0.5) * 0.06 : null, Jt + 0.018, 0.05, x), p + r() * 0.04, 0.02));
      }
    };
  if (i === "dread") {
    s.push(za(0.58, 0.3, Jt + 0.012, 0));
    let f = new Vec3(0, 1, 0);
    for (let u = 0; u < 34; u++) {
      let d = 0.55 + u / 33 * (Math.PI * 2 - 1.1) + (r() - 0.5) * 0.1,
        p = 0.12 * Math.PI + r() * 0.2,
        x = [];
      for (let v = 0; v <= 8; v++) {
        let E = v / 8,
          _ = p + E * (0.62 - p / Math.PI) * Math.PI,
          w = Co(Math.min(_, Math.PI * 0.5), d, Jt + 0.03 + E * 0.05);
        _ > Math.PI * 0.5 && (w.y -= (_ - Math.PI * 0.5) * 0.35), w.y -= E * E * 0.32 * (0.7 + r() * 0.15), w.x += Math.sin(E * 9 + u) * 6e-3, x.push(w);
      }
      let m = new Ks(new ps(x), 16, 0.032 + r() * 0.01, 6, false),
        g = [],
        y = m.attributes.position;
      for (let v = 0; v < y.count; v++) {
        let E = 0.75 + 0.25 * Math.sin(v * 0.9) ** 2 + r() * 0.08;
        g.push(E, E, E);
      }
      m.setAttribute("color", new He(g, 3)), s.push(m);
    }
    for (let u = 0; u < 6; u++) {
      let d = (u / 5 - 0.5) * 1.1;
      s.push(or(kr(d, 0.1, 0.34, null, Jt + 0.02, 0.02, 0, 6), 0.12, 0.03));
    }
  } else if (i === "buzz") {
    s.push(za(0.54, 0.32, Jt + 0.012, 3e-3));
    for (let f = 0; f < 9; f++) {
      let u = (f / 8 - 0.5) * 1.3;
      s.push(or(kr(u, 0.06, 0.3, null, Jt + 0.02, 0.02, 0, 5), 0.13, 0.03));
    }
  } else if (i === "perm") {
    s.push(za(0.56, 0.32, Jt + 0.016, 0));
    let f = new bi(0.075, 1);
    for (let u = 0; u < 60; u++) {
      let d = r() * Math.PI * 2,
        p = Math.max(0, Math.cos(d)),
        x = r() * (0.5 - p * 0.22) * Math.PI,
        m = Co(x, d, Jt + 0.045 + r() * 0.02),
        g = f.clone();
      g.scale(1.1, 0.85, 1.1), g.translate(m.x, m.y, m.z);
      let y = [];
      for (let v = 0; v < g.attributes.position.count; v++) {
        let E = 0.82 + r() * 0.3;
        y.push(E, E, E);
      }
      g.setAttribute("color", new He(y, 3)), g.setAttribute("uv", new He(new Float32Array(g.attributes.position.count * 2), 2)), s.push(g);
    }
  } else if (i === "twoblock") {
    s.push(za(0.52, 0.3, Jt + 0.01, 2e-3));
    for (let f = 0; f < 14; f++) {
      let u = (f / 13 - 0.5) * 2.2,
        d = kr(u * 0.5 + 0.25, 0.04, 0.33, null, Jt + 0.05, 0.03, 0, 8);
      s.push(or(d, 0.2, 0.03));
    }
    for (let f = 0; f < 10; f++) {
      let u = Math.PI + (f / 9 - 0.5) * 2.4;
      s.push(or(kr(u, 0.05, 0.3, null, Jt + 0.045, 0.02, 0, 6), 0.22, 0.03));
    }
  } else if (i === "curly") {
    s.push(za(0.6, 0.3, Jt + 0.02, 0));
    let f = new bi(0.085, 1);
    for (let u = 0; u < 70; u++) {
      let d = r() * Math.PI * 2,
        p = Math.max(0, Math.cos(d)),
        x = r() * (0.6 - p * 0.32) * Math.PI,
        m = Co(x, d, Jt + 0.04 + r() * 0.02),
        g = f.clone();
      g.scale(1, 0.9, 1), g.translate(m.x, m.y, m.z);
      let y = [];
      for (let v = 0; v < g.attributes.position.count; v++) {
        let E = 0.8 + r() * 0.3;
        y.push(E, E, E);
      }
      g.setAttribute("color", new He(y, 3)), g.setAttribute("uv", new He(new Float32Array(g.attributes.position.count * 2), 2)), s.push((g.toNonIndexed, g));
    }
  } else {
    if (t ? s.push(za(0.6, 0.42, Jt + 6e-3, 0)) : s.push(za(i === "short" ? 0.56 : 0.62, i === "pony" || i === "bun" ? 0.26 : 0.3)), i === "short" && n) o(7, 0.02), a(12, null, 0.6, 0.18);else if (i === "short") {
      a(12, null, 0.6, 0.18);
      let f = new ConeGeo(0.07, 1, 6),
        u = new Vec3(0, 1, 0),
        d = (p, x, m, g, y = 0) => {
          let v = f.clone();
          v.scale(1, m, 1), v.translate(0, m * 0.42, 0);
          let E = Co(p, x, 1).normalize(),
            _ = E.clone().lerp(u, g).add(new Vec3(0, 0, y)).normalize();
          v.applyQuaternion(new Tn().setFromUnitVectors(u, _));
          let w = Co(p, x, Jt - 5e-3);
          v.translate(w.x, w.y, w.z);
          let M = [];
          for (let S = 0; S < v.attributes.position.count; S++) {
            let I = 0.85 + r() * 0.25;
            M.push(I, I, I);
          }
          v.setAttribute("color", new He(M, 3)), s.push(v);
        };
      for (let p = 0; p < 7; p++) d(0.3 * Math.PI, (p - 3) * 0.26, 0.26 + (3 - Math.abs(p - 3)) * 0.025, 0.7, 0.25);
      for (let p = 0; p < 7; p++) d(0.17 * Math.PI, (p - 3) * 0.42, 0.18, 0.55, 0.15);
      for (let p = 0; p < 9; p++) d(0.08 * Math.PI + p % 2 * 0.05, p * 0.7, 0.13, 0.45);
      for (let p = 0; p < 10; p++) d(0.36 * Math.PI, Math.PI * 0.45 + p * 0.12, 0.1, 0.3);
      for (let p = 0; p < 10; p++) d(0.36 * Math.PI, -Math.PI * 0.45 - p * 0.12, 0.1, 0.3);
    }
    if (i === "bob" && (o(8, 0.05), a(16, -0.28, 0.6, 0.2, 0, 1.15)), i === "long" && (o(6, 0.04, 1, 0.25), a(20, -0.5, 0.6, 0.2, 0.025, 1.2)), i === "pony" || i === "bun") {
      o(5, 0, 0.9);
      for (let f of [-1, 1]) s.push(or(kr(f * 1.45, 0.35, 0.62, -0.18, Jt + 0.015, 0.02), 0.1, 0.015));
    }
    if (i === "pony") {
      let f = [];
      for (let u = 0; u <= 12; u++) {
        let d = u / 12;
        f.push(new Vec3(Math.sin(d * 3) * 0.04, 0.12 - d * 0.75 + Math.sin(d * 2.5) * 0.05, -Jt - 0.05 - Math.sin(d * Math.PI * 0.8) * 0.18));
      }
      for (let u = 0; u < 5; u++) {
        let d = (u - 2) * 0.03;
        s.push(or(f.map(p => p.clone().add(new Vec3(d, 0, Math.abs(d) * 0.5))), 0.12, 0.03));
      }
    }
    if (i === "bun") {
      let f = new SphereGeo(0.15, 16, 12);
      f.translate(0, Jt + 0.06, -0.12);
      let u = [];
      for (let d = 0; d < f.attributes.position.count; d++) u.push(0.9, 0.9, 0.9);
      f.setAttribute("color", new He(u, 3)), s.push(f);
    }
  }
  let l = Ri(s.map(f => (f.attributes.uv || f.setAttribute("uv", new He(new Float32Array(f.attributes.position.count * 2), 2)), f.attributes.normal || f.computeVertexNormals(), f.index ? f.toNonIndexed() : f))),
    c = new StdMat({
      color: e,
      vertexColors: true,
      roughness: 0.5,
      map: iR(),
      side: Ct
    }),
    h = new Mesh(l, c);
  return h.castShadow = true, h;
}
function rR(i) {
  return () => {
    i |= 0, i = i + 1831565813 | 0;
    let e = Math.imul(i ^ i >>> 15, 1 | i);
    return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
  };
}
var xt = (i, e = 0.5, t = {}) => new StdMat({
  color: i,
  roughness: e,
  ...t
});
function nt(i, e, t, n = 0, s = 0, r = 0) {
  let o = new Mesh(e, t);
  return o.position.set(n, s, r), o.castShadow = true, i.add(o), o;
}
function Sc(i, e, t, n = 1) {
  for (let r of [-1, 1]) nt(i, new SphereGeo(0.018 * n, 8, 6), xt(1710618, 0.3), r * 0.045 * n, t, e);
  let s = nt(i, new on(0.025 * n, 6e-3 * n, 4, 10, Math.PI), xt(5909018), 0, t - 0.03 * n, e);
  s.rotation.z = Math.PI;
  for (let r of [-1, 1]) {
    let o = nt(i, new Ln(0.016 * n, 10), new BasicMat({
      color: 16747146,
      transparent: true,
      opacity: 0.7
    }), r * 0.075 * n, t - 0.02 * n, e + 1e-3);
    o.castShadow = false;
  }
}
function oR(i, e) {
  let t = new Group(),
    n = Jt + 0.04;
  if (i === "h_cap") {
    let s = e.color || "#2f6fb5";
    nt(t, new SphereGeo(Jt + 0.045, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), xt(s, 0.6));
    let r = nt(t, new CylGeo(0.22, 0.22, 0.025, 20, 1, false, -Math.PI / 2, Math.PI), xt(fp(s, 0.8), 0.6), 0, 0.06, 0.24);
    r.rotation.x = 0.12, nt(t, new SphereGeo(0.03, 8, 6), xt(s), 0, Jt + 0.045, 0);
  } else if (i === "h_crown") {
    let s = new CylGeo(0.21, 0.19, 0.2, 20, 2, true),
      r = s.attributes.position;
    for (let a = 0; a < r.count; a++) if (r.getY(a) > 0.05) {
      let l = Math.atan2(r.getZ(a), r.getX(a));
      r.setY(a, 0.1 + Math.max(0, Math.cos(l * 5)) * 0.09);
    }
    s.computeVertexNormals();
    let o = xt(15910205, 0.25, {
      metalness: 0.85,
      side: Ct,
      emissive: new Color(0.15, 0.1, 0)
    });
    nt(t, s, o, 0, n + 0.06, 0);
    for (let a = 0; a < 5; a++) {
      let l = a / 5 * Math.PI * 2;
      nt(t, new SphereGeo(0.03, 8, 6), xt([15022389, 2001125, 4431943][a % 3], 0.2, {
        emissive: new Color(0.2, 0.05, 0.05)
      }), Math.sin(l) * 0.205, n + 0.05, Math.cos(l) * 0.205);
    }
    for (let a = 0; a < 5; a++) {
      let l = a / 5 * Math.PI * 2;
      nt(t, new SphereGeo(0.025, 8, 6), o, Math.cos(l) * 0.2, n + 0.25, Math.sin(l) * 0.2);
    }
  } else if (i === "h_cake") {
    nt(t, new CylGeo(0.24, 0.24, 0.15, 24), xt(16774634, 0.6), 0, n + 0.06, 0), nt(t, new on(0.23, 0.03, 8, 24), xt(16758472, 0.5), 0, n + 0.13, 0).rotation.x = Math.PI / 2, nt(t, new CylGeo(0.16, 0.16, 0.12, 20), xt(16763350, 0.6), 0, n + 0.19, 0);
    for (let r = 0; r < 6; r++) {
      let o = r / 6 * Math.PI * 2;
      nt(t, new SphereGeo(0.03, 8, 6), xt(16777215, 0.4), Math.sin(o) * 0.15, n + 0.26, Math.cos(o) * 0.15);
    }
    nt(t, new SphereGeo(0.045, 10, 8), xt(14690874, 0.3), 0.06, n + 0.28, 0.04), nt(t, new CylGeo(0.012, 0.012, 0.12, 6), xt(6992127, 0.4), -0.04, n + 0.31, -0.02);
    let s = nt(t, new SphereGeo(0.02, 8, 6), new BasicMat({
      color: new Color(4, 2.6, 0.8)
    }), -0.04, n + 0.39, -0.02);
    s.scale.y = 1.6, s.castShadow = false, t.userData.flame = s;
  } else if (i === "h_star") {
    let s = new Sn();
    for (let a = 0; a < 10; a++) {
      let l = a / 10 * Math.PI * 2 + Math.PI / 2,
        c = a % 2 ? 0.08 : 0.19;
      a ? s.lineTo(Math.cos(l) * c, Math.sin(l) * c) : s.moveTo(Math.cos(l) * c, Math.sin(l) * c);
    }
    let r = new mi(s, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 3
    });
    r.translate(0, 0, -0.03);
    let o = new Group();
    o.position.set(0.02, n + 0.15, 0.02), o.rotation.z = -0.25, t.add(o), nt(o, r, xt(16765498, 0.45, {
      emissive: new Color(0.12, 0.08, 0)
    })), Sc(o, 0.065, 0.01, 1);
  } else if (i === "h_banana") {
    let s = new ao(new Vec3(-0.24, 0.05, 0), new Vec3(0, -0.12, 0), new Vec3(0.24, 0.07, 0)),
      r = new Ks(s, 20, 0.075, 10, false),
      o = r.attributes.position;
    for (let l = 0; l < o.count; l++) {
      let c = Math.min(1, Math.max(0, (o.getX(l) + 0.24) / 0.48)),
        h = 0.35 + 0.65 * Math.sin(c * Math.PI) ** 0.5,
        f = s.getPoint(c);
      o.setY(l, f.y + (o.getY(l) - f.y) * h), o.setZ(l, o.getZ(l) * h);
    }
    r.computeVertexNormals();
    let a = new Group();
    a.position.set(0, n + 0.07, 0), a.rotation.y = 0.2, a.scale.setScalar(1.35), t.add(a), nt(a, r, xt(16769357, 0.5)), nt(a, new SphereGeo(0.025, 8, 6), xt(5913114), -0.245, 0.06, 0), nt(a, new CylGeo(0.018, 0.022, 0.06, 6), xt(5913114), 0.255, 0.1, 0).rotation.z = -0.6, Sc(a, 0.074, -0.03, 0.9);
  } else if (i === "h_heli") {
    let s = new SphereGeo(Jt + 0.05, 40, 12, 0, Math.PI * 2, 0, Math.PI * 0.36).toNonIndexed();
    s.translate(0, 0.035, 0);
    let r = ["#e53935", "#fdd835", "#1e88e5", "#43a047", "#8e44ad"].map(c => new Color(c)),
      o = [],
      a = s.attributes.position;
    for (let c = 0; c < a.count; c += 3) {
      let h = (a.getX(c) + a.getX(c + 1) + a.getX(c + 2)) / 3,
        f = (a.getZ(c) + a.getZ(c + 1) + a.getZ(c + 2)) / 3,
        u = Math.atan2(h, f) + Math.PI,
        d = r[Math.floor(u / (Math.PI * 2 / 5)) % 5];
      for (let p = 0; p < 3; p++) o.push(d.r, d.g, d.b);
    }
    s.setAttribute("color", new He(o, 3)), s.computeVertexNormals(), nt(t, s, new StdMat({
      vertexColors: true,
      roughness: 0.6
    })), nt(t, new on((Jt + 0.05) * Math.sin(Math.PI * 0.36), 0.018, 6, 40), xt(16777215, 0.5), 0, 0.035 + (Jt + 0.05) * Math.cos(Math.PI * 0.36), 0).rotation.x = Math.PI / 2, nt(t, new CylGeo(0.015, 0.015, 0.1, 6), xt(8947848, 0.3, {
      metalness: 0.6
    }), 0, Jt + 0.12, 0);
    let l = new Group();
    l.position.set(0, Jt + 0.17, 0), t.add(l);
    for (let c of [-1, 1]) {
      let h = nt(l, new BoxGeo(0.34, 0.012, 0.06), xt(c > 0 ? 15022389 : 2001125, 0.4), c * 0.17, 0, 0);
      h.rotation.x = c * 0.25;
    }
    nt(l, new SphereGeo(0.03, 8, 6), xt(16635957, 0.4)), t.userData.prop = l;
  } else if (i === "h_hallabong") {
    let s = nt(t, new SphereGeo(0.2, 20, 16), xt(16747546, 0.45, {
      emissive: new Color(0.1, 0.03, 0)
    }), 0, n + 0.12, 0);
    s.scale.y = 0.85, nt(t, new SphereGeo(0.08, 12, 10), xt(16747546, 0.45), 0, n + 0.29, 0);
    let r = nt(t, new SphereGeo(0.06, 8, 6), xt(3967534, 0.5), 0.06, n + 0.36, 0);
    r.scale.set(1.6, 0.3, 0.8), r.rotation.z = 0.4, nt(t, new CylGeo(0.01, 0.012, 0.05, 5), xt(5913114), 0, n + 0.36, 0), Sc(s, 0.19, 0, 1.1);
  } else if (i === "h_straw") {
    let s = xt(15255672, 0.85);
    nt(t, new CylGeo(0.5, 0.5, 0.02, 28), s, 0, 0.1, 0), nt(t, new SphereGeo(Jt + 0.045, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), s, 0, 0, 0).scale.y = 1.05, nt(t, new CylGeo(Jt + 0.05, Jt + 0.05, 0.06, 24, 1, true), xt(14240317, 0.6), 0, 0.14, 0);
  } else if (i === "h_goggles") {
    nt(t, new on(Jt + 0.012, 0.018, 6, 30), xt(1710618, 0.6), 0, 0.12, 0).rotation.x = Math.PI / 2 - 0.4;
    for (let s of [-1, 1]) {
      let r = nt(t, new CylGeo(0.07, 0.07, 0.04, 16), xt(10475519, 0.05, {
        metalness: 0.3,
        transparent: true,
        opacity: 0.8
      }), s * 0.08, 0.2, 0.3);
      r.rotation.x = Math.PI / 2 - 0.5;
    }
    nt(t, new SphereGeo(Jt + 0.04, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), xt(1776930, 0.4));
  }
  return t;
}
function aR(i, e) {
  let [t, n] = bc(512, 96);
  n.font = `44px ${tx}`;
  let s = e === "bot" ? "🤖 " : e === "npc" ? "" : e === "remote" ? "🧳 " : "",
    r = Math.min(500, n.measureText(s + i).width + 40);
  n.fillStyle = e === "npc" ? "rgba(40,110,70,0.75)" : e === "remote" ? "rgba(200,90,40,0.7)" : "rgba(20,24,32,0.55)", n.beginPath(), n.roundRect(256 - r / 2, 14, r, 66, 33), n.fill(), n.fillStyle = "#fff", n.textAlign = "center", n.textBaseline = "middle", n.fillText(s + i, 256, 49);
  let o = new CanvasTex(t);
  o.colorSpace = SRGB;
  let a = new Sprite(new SpriteMat({
    map: o,
    depthWrite: false,
    transparent: true,
    color: new Color(1.25, 1.25, 1.25)
  }));
  return a.scale.set(1.9, 0.36, 1), a.renderOrder = 20, a;
}
function lR(i) {
  let [e, t] = bc(512, 160);
  t.font = `40px ${tx}`;
  let n = i;
  for (; t.measureText(n).width > 440 && n.length > 2;) n = n.slice(0, -2);
  n !== i && (n += "…");
  let s = t.measureText(n).width + 48;
  t.fillStyle = "#fff", t.beginPath(), t.roundRect(256 - s / 2, 20, s, 84, 30), t.fill(), t.beginPath(), t.moveTo(240, 102), t.lineTo(256, 126), t.lineTo(272, 102), t.fill(), t.fillStyle = "#1d2433", t.textAlign = "center", t.textBaseline = "middle", t.fillText(n, 256, 63);
  let r = new CanvasTex(e);
  r.colorSpace = SRGB;
  let o = new Sprite(new SpriteMat({
    map: r,
    depthWrite: false,
    transparent: true,
    color: new Color(1.4, 1.4, 1.4)
  }));
  return o.scale.set(2.4, 0.75, 1), o.renderOrder = 21, o;
}
function markerSprite(i, e = "#ffd23a") {
  let [t, n] = bc(128, 128);
  n.fillStyle = e, n.beginPath(), n.arc(64, 56, 44, 0, 7), n.fill(), n.beginPath(), n.moveTo(44, 90), n.lineTo(64, 122), n.lineTo(84, 90), n.fill(), i === "check" ? (n.strokeStyle = "#ffffff", n.lineWidth = 15, n.lineCap = "round", n.lineJoin = "round", n.beginPath(), n.moveTo(40, 58), n.lineTo(58, 76), n.lineTo(90, 38), n.stroke(), n.strokeStyle = "#1f7a3e", n.lineWidth = 4, n.beginPath(), n.arc(64, 56, 42, 0, 7), n.stroke()) : (n.fillStyle = "#3a2a00", n.font = "bold 64px sans-serif", n.textAlign = "center", n.textBaseline = "middle", n.fillText(i, 64, 58));
  let s = new CanvasTex(t);
  s.colorSpace = SRGB;
  let r = new Sprite(new SpriteMat({
    map: s,
    depthWrite: false,
    transparent: true,
    color: new Color(1.3, 1.3, 1.3)
  }));
  return r.scale.set(0.6, 0.6, 1), r.renderOrder = 22, r;
}
function dp(i = Math.random) {
  let e = t => t[Math.floor(i() * t.length)];
  return {
    skin: e(SKINS.slice(0, 4)),
    outfit: e(Na),
    color: e(ex),
    hair: e(wc),
    hairColor: e(ar)
  };
}
var NPC_LOOKS = {
  guide: {
    skin: SKINS[1],
    outfit: "tshirt",
    color: "#2f6fb5",
    hair: "h_cap",
    hairColor: ar[1]
  },
  ranger: {
    skin: SKINS[2],
    outfit: "hoodie",
    color: "#3d7a4e",
    hair: "h_straw",
    hairColor: ar[0]
  },
  local: {
    skin: SKINS[2],
    outfit: "galot",
    color: "#b4652f",
    hair: "short",
    hairColor: ar[0]
  },
  granny: {
    skin: SKINS[1],
    outfit: "galot",
    color: "#b4652f",
    hair: "bun",
    hairColor: "#b9b9b9"
  },
  haenyeo: {
    skin: SKINS[2],
    outfit: "wetsuit",
    color: "#1b1d22",
    hair: "h_goggles",
    hairColor: ar[0]
  },
  rancher: {
    skin: SKINS[3],
    outfit: "overall",
    color: "#8a5a3a",
    hair: "h_straw",
    hairColor: ar[2]
  },
  farmer: {
    skin: SKINS[1],
    outfit: "overall",
    color: "#3d9b6e",
    hair: "h_straw",
    hairColor: ar[1]
  },
  lifeguard: {
    skin: SKINS[3],
    outfit: "tshirt",
    color: "#d94a3d",
    hair: "h_cap",
    hairColor: ar[0]
  }
};
function createDoll(i, e, t = "me") {
  let n = new Group(),
    s = new Group();
  n.add(s);
  let r = new StdMat({
      color: i.skin,
      roughness: 0.55
    }),
    o = [[0, 0.12], [0.24, 0.125], [0.31, 0.22], [0.33, 0.38], [0.31, 0.56], [0.25, 0.74], [0.15, 0.84], [0, 0.86]].map(([M, S]) => new be(M, S)),
    a = new Ls(o, 28),
    l = new Mesh(a, new StdMat({
      map: nR(i.outfit, i.color),
      roughness: 0.7
    }));
  l.castShadow = l.receiveShadow = true, s.add(l);
  let c = new StdMat({
      color: i.outfit === "wetsuit" ? "#1b1d22" : "#f3f3f3",
      roughness: 0.5
    }),
    h = [];
  for (let M of [-1, 1]) {
    let S = new Mesh(new SphereGeo(0.1, 12, 8), c);
    S.scale.set(1, 0.7, 1.75), S.position.set(M * 0.13, 0.06, 0.09), S.castShadow = true, s.add(S), h.push(S);
  }
  let f = [];
  for (let M of [-1, 1]) {
    let S = new Group();
    S.position.set(M * 0.3, 0.66, 0), s.add(S);
    let I = new Mesh(new ss(0.075, 0.16, 4, 10), l.material.map ? new StdMat({
      color: i.outfit === "overall" ? "#f6f3ea" : i.outfit === "galot" ? "#b4652f" : i.outfit === "wetsuit" ? "#1b1d22" : i.outfit === "stripe" ? "#f4f1ea" : i.color,
      roughness: 0.7
    }) : r);
    I.position.y = -0.11, I.rotation.z = M * 0.25, I.castShadow = true, S.add(I);
    let P = new Mesh(new SphereGeo(0.065, 10, 8), r);
    P.position.set(M * 0.06, -0.24, 0), P.castShadow = true, S.add(P), f.push(S);
  }
  let u = 1.13,
    d = new Group();
  d.position.y = u, s.add(d);
  let p = new Mesh(new SphereGeo(Jt, 36, 24), new StdMat({
    map: zM(i.skin),
    roughness: 0.5
  }));
  p.castShadow = true, d.add(p);
  for (let M of [-1, 1]) {
    let S = new Mesh(new SphereGeo(0.06, 10, 8), r);
    S.scale.set(0.5, 1, 0.8), S.position.set(M * Jt * 0.98, -0.02, 0), d.add(S);
  }
  let x = new Mesh(new CylGeo(0.1, 0.12, 0.12, 12), r);
  x.position.y = 0.86, s.add(x);
  let m = i.hair.startsWith("h_") ? tR[i.hair] : i.hair,
    g = ["h_cap", "h_heli", "h_straw", "h_goggles"].includes(i.hair),
    y = sR(m, i.hairColor, g, i.hair.startsWith("h_"));
  d.add(y);
  let v = null;
  i.hair.startsWith("h_") && (v = oR(i.hair, i), d.add(v));
  let E = aR(e, t);
  E.position.y = u + 0.85, n.add(E);
  let _ = {
      phase: 0,
      speed: 0,
      bubble: null,
      bubbleT: 0,
      emote: null,
      emoteT: 0,
      mood: "smile"
    },
    w = {
      root: n,
      tilt: s,
      head: p,
      headG: d,
      body: l,
      tag: E,
      look: i,
      name: e,
      kind: t,
      st: _,
      arms: f,
      feet: h,
      hat: v,
      sitting: false,
      say(M) {
        _.bubble && (n.remove(_.bubble), _.bubble.material.map.dispose()), _.bubble = lR(M), _.bubble.position.y = u + 1.35, n.add(_.bubble), _.bubbleT = 5 + M.length * 0.08;
      },
      face(M) {
        _.mood !== M && (_.mood = M, p.material.map = zM(i.skin, M));
      },
      emote(M) {
        _.emote = M, _.emoteT = M === "jump" ? 0.9 : M === "dance" ? 4 : 2.2, (M === "wave" || M === "happy" || M === "clap" || M === "dance" || M === "heart") && w.face("happy"), M === "wink" && w.face("wink");
      },
      update(M, S, I, P) {
        _.speed += (S - _.speed) * Math.min(1, M * 8);
        let H = _.speed,
          $$ = Math.min(H / 2.5, 1);
        _.phase += M * (5 + H * 1.7) * (H > 0.1 ? 1 : 0);
        let N = performance.now() * 1e-3,
          b = Math.sin(_.phase) * 0.06 * $$,
          R = Math.min(H / 7, 1) * 0.12,
          F = I ? 0 : Math.abs(Math.sin(_.phase)) * 0.05 * $$;
        if (f[0].rotation.x = Math.sin(_.phase) * 0.8 * $$, f[1].rotation.x = -Math.sin(_.phase) * 0.8 * $$, h[0].position.z = 0.09 + Math.sin(_.phase) * 0.12 * $$, h[1].position.z = 0.09 - Math.sin(_.phase) * 0.12 * $$, h[0].position.y = 0.06 + Math.max(0, Math.cos(_.phase)) * 0.05 * $$, h[1].position.y = 0.06 + Math.max(0, -Math.cos(_.phase)) * 0.05 * $$, w.sitting && (h.forEach(ne => {
          ne.position.z = 0.22, ne.position.y = 0;
        }), f.forEach(ne => {
          ne.rotation.x = -0.5;
        })), P && (b = Math.sin(N * 2) * 0.05, R = 0.25, F = 0, f[0].rotation.x = Math.sin(N * 5) * 1.4 - 1.2, f[1].rotation.x = -Math.sin(N * 5) * 1.4 - 1.2), I && !P ? (f[0].rotation.z = -0.6, f[1].rotation.z = 0.6) : f[0].rotation.z = f[1].rotation.z = 0, d.rotation.z = Math.sin(_.phase * 0.5) * 0.03 * $$ + Math.sin(N * 0.9 + _.phase) * 0.02, _.emoteT > 0) {
          _.emoteT -= M;
          let ne = _.emoteT;
          _.emote === "wave" && (f[1].rotation.z = 2.4 + Math.sin(ne * 16) * 0.4, f[1].rotation.x = 0), _.emote === "happy" && (b += Math.sin(ne * 14) * 0.15, f[0].rotation.z = -2.2, f[1].rotation.z = 2.2), _.emote === "jump" && (F += Math.sin((0.9 - ne) / 0.9 * Math.PI) * 0.6), _.emote === "bow" && (R = 0.5 * Math.sin(Math.min(1, (2.2 - ne) / 0.4) * Math.PI / 2) * (ne > 0.5 ? 1 : ne / 0.5)), _.emote === "spin" && (s.rotation.y = (2.2 - ne) * 6), _.emote === "clap" && (f[0].rotation.x = f[1].rotation.x = -1.5, f[0].rotation.z = 0.35 + Math.sin(ne * 22) * 0.3, f[1].rotation.z = -0.35 - Math.sin(ne * 22) * 0.3), _.emote === "dance" && (b += Math.sin(ne * 9) * 0.22, s.rotation.y = Math.sin(ne * 4.5) * 0.7, F += Math.abs(Math.sin(ne * 9)) * 0.12, f[0].rotation.z = -1.4 + Math.sin(ne * 9) * 0.9, f[1].rotation.z = 1.4 + Math.sin(ne * 9) * 0.9), _.emote === "heart" && (f[0].rotation.z = -2.75, f[1].rotation.z = 2.75, b += Math.sin(ne * 5) * 0.08), _.emoteT <= 0 && (_.emote = null, s.rotation.y = 0, w.face("smile"));
        }
        s.rotation.z = b, s.rotation.x = R, s.position.y = F;
        let U = 1 + Math.sin(N * 2 + _.phase) * 0.01;
        l.scale.set(1 / Math.sqrt(U), U, 1 / Math.sqrt(U)), uR(w, N), v?.userData.prop && (v.userData.prop.rotation.y += M * (8 + H * 5)), v?.userData.flame && v.userData.flame.scale.set(1, 1.6 + Math.sin(N * 20) * 0.3, 1), _.bubble && (_.bubbleT -= M, _.bubbleT < 0.4 && (_.bubble.material.opacity = Math.max(0, _.bubbleT / 0.4)), _.bubbleT <= 0 && (n.remove(_.bubble), _.bubble.material.map.dispose(), _.bubble = null));
      },
      dispose() {
        n.traverse(M => {
          (M.isMesh || M.isSprite) && (M.material?.map && !HM.has(M.material.map) && M.material.map !== Ao && M.material.map.dispose?.(), M.material?.dispose(), M.geometry?.dispose());
        });
      }
    };
  return w;
}
var COSTUMES = {
  neck: {
    gyul: {
      name: "귤 목걸이",
      icon: "🍊"
    },
    shell: {
      name: "조개 목걸이",
      icon: "🐚"
    },
    lei: {
      name: "꽃 목걸이",
      icon: "🌺"
    },
    camellia: {
      name: "동백 목걸이",
      icon: "🌹"
    },
    pearl: {
      name: "진주 목걸이",
      icon: "🦪"
    },
    starfish: {
      name: "불가사리 목걸이",
      icon: "⭐"
    },
    medal: {
      name: "금메달",
      icon: "🥇"
    },
    scarf: {
      name: "빨간 목도리",
      icon: "🧣"
    }
  },
  balloon: {
    sun: {
      name: "해돋이 풍선",
      icon: "☀️"
    },
    heart: {
      name: "하트 풍선",
      icon: "❤️"
    },
    star: {
      name: "별 풍선",
      icon: "⭐"
    },
    harubang: {
      name: "돌하르방 풍선",
      icon: "🗿"
    },
    whale: {
      name: "고래 풍선",
      icon: "🐳"
    },
    gyul: {
      name: "귤 풍선",
      icon: "🍊"
    },
    dolphin: {
      name: "돌고래 풍선",
      icon: "🐬"
    },
    rainbow: {
      name: "무지개 풍선",
      icon: "🌈"
    },
    cloud: {
      name: "구름 풍선",
      icon: "☁️"
    },
    rocket: {
      name: "로켓 풍선",
      icon: "🚀"
    },
    fish: {
      name: "물고기 풍선",
      icon: "🐠"
    }
  }
};
function cR(i) {
  let e = new Group(),
    t = new Mesh(new on(0.2, 0.012, 6, 32), xt(7031338, 0.6));
  if (t.rotation.x = Math.PI / 2 - 0.25, e.add(t), i === "scarf") {
    e.remove(t);
    let s = xt(14169146, 0.8),
      r = new Mesh(new on(0.17, 0.06, 10, 24), s);
    return r.rotation.x = Math.PI / 2 - 0.2, e.add(r), nt(e, new BoxGeo(0.11, 0.3, 0.04), s, 0.09, -0.17, 0.17).rotation.z = -0.15, nt(e, new BoxGeo(0.11, 0.05, 0.045), xt(16777215, 0.8), 0.11, -0.3, 0.17).rotation.z = -0.15, e.position.y = 0.86, e;
  }
  if (i === "medal") {
    t.material = xt(3108824, 0.6);
    let s = nt(e, new CylGeo(0.075, 0.075, 0.02, 20), xt(16762938, 0.25, {
      metalness: 0.7,
      emissive: new Color(0.2, 0.13, 0)
    }), 0, -0.16, 0.2);
    return s.rotation.x = Math.PI / 2 - 0.25, nt(e, new BoxGeo(0.03, 0.14, 0.01), xt(3108824, 0.6), -0.03, -0.07, 0.2).rotation.z = 0.35, nt(e, new BoxGeo(0.03, 0.14, 0.01), xt(3108824, 0.6), 0.03, -0.07, 0.2).rotation.z = -0.35, e.position.y = 0.83, e;
  }
  let n = i === "shell" ? 9 : 11;
  for (let s = 0; s < n; s++) {
    let r = Math.PI * 0.15 + s / (n - 1) * Math.PI * 0.7,
      o = Math.cos(r) * 0.21,
      a = Math.sin(r) * 0.21,
      l = -Math.sin(r) * 0.05,
      c;
    if (i === "gyul") c = nt(e, new SphereGeo(0.045, 10, 8), xt(16747024, 0.4, {
      emissive: new Color(0.12, 0.04, 0)
    }), o, l, a), s % 2 && nt(e, new SphereGeo(0.02, 6, 4), xt(3967534), o, l + 0.04, a);else if (i === "shell") c = nt(e, new ConeGeo(0.035, 0.07, 8), xt(s % 2 ? 15983312 : 15907014, 0.4), o, l - 0.02, a), c.rotation.x = Math.PI;else if (i === "pearl") c = nt(e, new SphereGeo(0.04, 12, 10), xt(16644850, 0.15, {
      metalness: 0.3,
      emissive: new Color(0.12, 0.12, 0.13)
    }), o, l, a);else if (i === "starfish") c = nt(e, new ms(0.05, 0), xt(s % 2 ? 16742970 : 16756794, 0.6), o, l, a), c.rotation.set(0.6, s, 0.3);else if (i === "lei") {
      let h = [16740259, 16765498, 16777215, 16747082][s % 4];
      c = nt(e, new SphereGeo(0.05, 8, 6), xt(h, 0.6), o, l, a), c.scale.set(1, 0.6, 1);
    } else c = nt(e, new SphereGeo(0.05, 8, 6), xt(s % 2 ? 13639722 : 2906652, 0.5), o, l, a), c.scale.set(1, 0.7, 1);
    c.castShadow = false;
  }
  return e.position.y = 0.83, e;
}
function hR(i) {
  let e = new Group(),
    t = new Group();
  t.position.set(0.45, 1.85, -0.25), e.add(t);
  let n = o => xt(o, 0.18, {
    emissive: new Color(o).multiplyScalar(0.12)
  });
  if (i === "heart") {
    let o = new Sn();
    o.moveTo(0, -0.18), o.bezierCurveTo(-0.24, 0, -0.18, 0.2, 0, 0.1), o.bezierCurveTo(0.18, 0.2, 0.24, 0, 0, -0.18);
    let a = new mi(o, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.06,
      bevelSegments: 4,
      curveSegments: 16
    });
    a.translate(0, 0, -0.04), nt(t, a, n(15217482)).scale.setScalar(1.4);
  } else if (i === "star") {
    let o = new Sn();
    for (let l = 0; l < 10; l++) {
      let c = l / 10 * Math.PI * 2 + Math.PI / 2,
        h = l % 2 ? 0.09 : 0.21;
      l ? o.lineTo(Math.cos(c) * h, Math.sin(c) * h) : o.moveTo(Math.cos(c) * h, Math.sin(c) * h);
    }
    let a = new mi(o, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSize: 0.04,
      bevelThickness: 0.05,
      bevelSegments: 3
    });
    a.translate(0, 0, -0.03), nt(t, a, n(16765498));
  } else if (i === "sun") {
    nt(t, new SphereGeo(0.2, 18, 14), n(16747034));
    for (let o = 0; o < 10; o++) {
      let a = o / 10 * Math.PI * 2,
        l = nt(t, new ConeGeo(0.04, 0.1, 6), n(16761402), Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0);
      l.rotation.z = a - Math.PI / 2;
    }
    Sc(t, 0.2, 0, 1.2);
  } else if (i === "harubang") {
    let o = nt(t, new ss(0.15, 0.18, 6, 14), xt(5920854, 0.5));
    nt(t, new CylGeo(0.15, 0.16, 0.06, 14), xt(4868166, 0.5), 0, 0.2, 0), nt(t, new SphereGeo(0.05, 10, 8), xt(4868166, 0.5), 0, 0, 0.15).scale.set(1, 1.3, 0.8);
    for (let a of [-1, 1]) nt(t, new SphereGeo(0.03, 8, 6), xt(2762790, 0.4), a * 0.06, 0.07, 0.13);
  } else if (i === "whale") {
    nt(t, new SphereGeo(0.2, 18, 14), n(3837912)).scale.set(1.5, 1, 1);
    let a = nt(t, new ConeGeo(0.1, 0.18, 6), n(3837912), -0.34, 0.05, 0);
    a.rotation.z = Math.PI / 2 + 0.4, nt(t, new SphereGeo(0.12, 12, 8), xt(14676223, 0.4), 0.05, -0.08, 0.06).scale.set(1.4, 0.5, 0.8);
    for (let l of [-1, 1]) nt(t, new SphereGeo(0.022, 8, 6), xt(1118481, 0.3), 0.2, 0.05, l * 0.13);
  } else if (i === "gyul") nt(t, new SphereGeo(0.21, 18, 14), n(16751130)).scale.set(1, 0.9, 1), nt(t, new SphereGeo(0.05, 8, 6), xt(3967534, 0.6), 0.03, 0.2, 0).scale.set(1.6, 0.5, 1), Sc(t, 0.2, 0, 1.2);else if (i === "dolphin") {
    nt(t, new SphereGeo(0.17, 16, 12), n(7317720)).scale.set(1.9, 0.9, 0.9);
    let a = nt(t, new ConeGeo(0.06, 0.2, 8), n(7317720), 0.4, -0.02, 0);
    a.rotation.z = -Math.PI / 2, nt(t, new ConeGeo(0.07, 0.18, 6), n(7317720), -0.02, 0.2, 0).rotation.z = 0.5;
    for (let l of [-1, 1]) {
      let c = nt(t, new ConeGeo(0.06, 0.2, 6), n(7317720), -0.38, l * 0.07, 0);
      c.rotation.z = Math.PI / 2 + l * 0.7;
    }
    for (let l of [-1, 1]) nt(t, new SphereGeo(0.022, 8, 6), xt(1118481, 0.3), 0.2, 0.04, l * 0.12);
  } else if (i === "rainbow") {
    [15217482, 16756794, 16769354, 4178026, 3837912].forEach((o, a) => {
      let l = nt(t, new on(0.26 - a * 0.04, 0.02, 6, 20, Math.PI), n(o));
      l.position.y = -0.08;
    });
    for (let o of [-1, 1]) nt(t, new SphereGeo(0.07, 10, 8), xt(16777215, 0.6), o * 0.2, -0.09, 0).scale.set(1.4, 0.8, 1);
  } else if (i === "cloud") {
    for (let [o, a, l] of [[-0.14, 0, 0.14], [0.02, 0.06, 0.18], [0.17, 0, 0.13], [0.02, -0.03, 0.16]]) nt(t, new SphereGeo(l, 14, 10), xt(16777215, 0.5, {
      emissive: new Color(0.1, 0.1, 0.12)
    }), o, a, 0);
    Sc(t, 0.17, 0.02, 1);
  } else if (i === "rocket") {
    nt(t, new CylGeo(0.1, 0.1, 0.3, 14), n(15921906)), nt(t, new ConeGeo(0.1, 0.16, 14), n(15217482), 0, 0.23, 0);
    for (let o = 0; o < 3; o++) {
      let a = o / 3 * Math.PI * 2,
        l = nt(t, new BoxGeo(0.02, 0.12, 0.1), n(15217482), Math.cos(a) * 0.11, -0.13, Math.sin(a) * 0.11);
      l.rotation.y = -a;
    }
    nt(t, new SphereGeo(0.04, 10, 8), n(3837912), 0, 0.05, 0.09), nt(t, new ConeGeo(0.06, 0.14, 8), xt(16756794, 0.4, {
      emissive: new Color(0.5, 0.25, 0)
    }), 0, -0.22, 0).rotation.x = Math.PI;
  } else if (i === "fish") {
    nt(t, new SphereGeo(0.17, 16, 12), n(16747066)).scale.set(1.4, 1, 0.7);
    let a = nt(t, new ConeGeo(0.12, 0.18, 6), n(16747066), -0.3, 0, 0);
    a.rotation.z = -Math.PI / 2, a.scale.set(1, 1, 0.4);
    for (let l of [-0.05, 0.08]) nt(t, new on(0.15, 0.015, 6, 16), xt(16777215, 0.5), l, 0, 0).rotation.y = Math.PI / 2;
    for (let l of [-1, 1]) nt(t, new SphereGeo(0.025, 8, 6), xt(1118481, 0.3), 0.16, 0.04, l * 0.1);
  }
  let s = new lt().setFromPoints([new Vec3(0.36, 0.45, 0.02), new Vec3(0.45, 1.65, -0.25)]),
    r = new oi(s, new _n({
      color: 16777215
    }));
  return e.add(r), e.userData.top = t, e.userData.line = s, e;
}
function rf(i, e = {}) {
  let t = i.costume || {};
  t.neck !== e.neck && (i.neckObj && i.tilt.remove(i.neckObj), i.neckObj = e.neck && COSTUMES.neck[e.neck] ? cR(e.neck) : null, i.neckObj && i.tilt.add(i.neckObj)), t.balloon !== e.balloon && (i.balloonObj && i.root.remove(i.balloonObj), i.balloonObj = e.balloon && COSTUMES.balloon[e.balloon] ? hR(e.balloon) : null, i.balloonObj && i.root.add(i.balloonObj)), i.costume = {
    neck: e.neck || null,
    balloon: e.balloon || null
  };
}
function uR(i, e) {
  let t = i.balloonObj;
  if (!t) return;
  let n = t.userData.top;
  n.position.x = 0.45 + Math.sin(e * 1.3 + i.st.phase * 0.2) * 0.08, n.position.y = 1.85 + Math.sin(e * 1.7) * 0.05 - Math.min(i.st.speed, 6) * 0.03, n.position.z = -0.25 - Math.min(i.st.speed, 6) * 0.08, n.rotation.z = Math.sin(e * 1.1) * 0.15;
  let s = t.userData.line.attributes.position;
  s.setXYZ(1, n.position.x, n.position.y - 0.2, n.position.z), s.needsUpdate = true;
}
var fR = "wss://jeju-hamkke.time-interview-server.workers.dev/ws";
function UM({
  onPeers: i,
  onStatus: e
}) {
  let t = null,
    n = null,
    s = 0,
    r = 0,
    o = {},
    a = 0,
    l = null,
    c = /* @__PURE__ */new Set(),
    h = N => e?.(N),
    f = null;
  function u() {
    return f = f || d(), f;
  }
  async function d() {
    if (!window.claude?.use && /^https?:$/.test(location.protocol)) return I(location.origin.replace(/^http/, "ws") + "/ws");
    if (await I(fR, 5e3)) return true;
    if (g) {
      w = true;
      try {
        g.close();
      } catch {}
      g = null;
    }
    try {
      return window.claude?.use ? (t = await window.claude.use("room"), t ? (t.onPeers(() => {}, () => h({
        mode: "solo",
        why: "error"
      })), h({
        mode: "lobby"
      }), true) : (h({
        mode: "solo",
        why: "no-room"
      }), false)) : (h({
        mode: "solo",
        why: "no-runtime"
      }), false);
    } catch {
      return h({
        mode: "solo",
        why: "error"
      }), false;
    }
  }
  function p() {
    let N = {};
    for (let b of t.peers()) {
      if (b.sameTab || b.kind !== "viewer") continue;
      let R = b.presence?.r;
      Number.isInteger(R) && R > 0 && (N[R] = (N[R] || 0) + 1);
    }
    return N;
  }
  async function x(N) {
    if (o = N, f && (await f), g) {
      E = true, g.readyState === 1 && g.send(JSON.stringify({
        t: "join",
        s: o
      }));
      for (let b = 0; b < 150 && !v; b++) await new Promise(R => setTimeout(R, 100));
      return v || null;
    }
    if (!t) return null;
    await new Promise(b => setTimeout(b, 1500));
    for (let b = 0; b < 1; b++) {
      r = Date.now();
      try {
        await t.presence({
          r: 1,
          t: r
        }), n = await t.join("jeju-1");
      } catch {
        return h({
          mode: "solo",
          why: "join-failed"
        }), null;
      }
      s = 1, await n.presence({
        ...o,
        t: r
      }), await new Promise(U => setTimeout(U, 1800));
      let F = n.peers().filter(U => U.kind === "viewer");
      if (F.length > 999 && [...F].sort((q, j) => (q.presence?.t || 0) - (j.presence?.t || 0) || (q.peer < j.peer ? -1 : 1)).findIndex(q => q.sameTab) >= 999) {
        c.add(1), await n.leave(), n = null;
        continue;
      }
      return n.onPeers(U => i?.(U.peers.filter(ne => !ne.sameTab && ne.kind === "viewer"), U), () => h({
        mode: "solo",
        why: "lost"
      })), n.onConnection(U => h({
        mode: U ? "online" : "reconnecting",
        room: s
      })), h({
        mode: "online",
        room: s
      }), i?.(n.peers().filter(U => !U.sameTab && U.kind === "viewer"), null), s;
    }
    return h({
      mode: "solo",
      why: "full"
    }), null;
  }
  let m = false,
    g = null,
    y = /* @__PURE__ */new Map(),
    v = 0,
    E = false,
    _ = 1e3,
    w = false;
  setInterval(() => {
    g && g.readyState === 1 && v && (a = performance.now(), g.send(JSON.stringify({
      t: "p",
      s: o
    })));
  }, 1e4);
  function M() {
    return [...y.values()];
  }
  function S() {
    i?.(M(), null);
  }
  function I(N, b = 6e3, R = b === 6e3) {
    return new Promise(F => {
      let U = false,
        ne = ae => {
          U || (U = true, F(ae));
        },
        q = () => {
          if (!w) {
            try {
              g = new WebSocket(N);
            } catch {
              if (!U) return ne(false);
              h({
                mode: "solo",
                why: "ws"
              });
              return;
            }
            g.onopen = () => {
              m = true, _ = 1e3, h({
                mode: "lobby"
              }), ne(true), E && g.send(JSON.stringify({
                t: "join",
                s: o
              }));
            }, g.onmessage = ae => {
              let Ie;
              try {
                Ie = JSON.parse(ae.data);
              } catch {
                return;
              }
              if (Ie.t === "room") {
                v = Ie.room, s = Ie.room, y.clear();
                for (let _e of Ie.peers) y.set(_e.peer, j(_e));
                h({
                  mode: "online",
                  room: v
                }), S();
              } else Ie.t === "lb" ? setBoard(Ie.list) : Ie.t === "up" ? (y.set(Ie.peer, j(Ie)), S()) : Ie.t === "left" && (y.delete(Ie.peer), S());
            }, g.onclose = () => {
              ne(false), !(w || !m && !R) && (h(v ? {
                mode: "reconnecting",
                room: v
              } : {
                mode: "solo",
                why: "ws"
              }), y.clear(), S(), setTimeout(q, _), _ = Math.min(15e3, _ * 2));
            };
          }
        },
        j = ae => ({
          peer: ae.peer,
          presence: ae.s || {},
          kind: "viewer",
          sameTab: false,
          isMe: false,
          updatedAt: Date.now()
        });
      q(), setTimeout(() => ne(false), b);
    });
  }
  function P(N, b = performance.now()) {
    if (Object.assign(o, N), g) {
      if (!v || g.readyState !== 1) return;
      if (b - a < H()) {
        l = true;
        return;
      }
      a = b, l = false, g.send(JSON.stringify({
        t: "p",
        s: o
      }));
      return;
    }
    if (n) {
      if (b - a < H()) {
        l = true;
        return;
      }
      a = b, l = false, n.presence(o).catch(() => {});
    }
  }
  function H() {
    let N = g ? y.size : n ? n.peers().length : 0;
    return N > 20 ? 170 : N > 10 ? 130 : 100;
  }
  function $$(N = performance.now()) {
    l && N - a >= H() && P({}, N);
  }
  return {
    init: u,
    enter: x,
    send: P,
    flush: $$,
    get room() {
      return s;
    },
    get online() {
      return !!n || !!v;
    }
  };
}
var ROOM_Y = 400,
  of = 'Jua, "Gowun Dodum", sans-serif',
  ix = /* @__PURE__ */new Map(),
  Ce = (i, e = 0.7, t) => {
    let n = i + "|" + e + "|" + (t ? JSON.stringify(t) : "");
    return ix.has(n) || ix.set(n, new StdMat({
      color: i,
      roughness: e,
      ...t
    })), ix.get(n);
  },
  Io = i => new BasicMat({
    color: i
  });
function Fs(i, e) {
  let t = document.createElement("canvas");
  return t.width = i, t.height = e, [t, t.getContext("2d")];
}
function Rc(i, e = 1, t = 1) {
  let n = new CanvasTex(i);
  return n.colorSpace = SRGB, n.wrapS = n.wrapT = Yn, n.repeat.set(e, t), n.anisotropy = 4, n;
}
function signBoard(i, e, t, n = "#6b3f22", s = "#fff", r = 0) {
  let a = Math.round(512 * t / e),
    [l, c] = Fs(512, a);
  c.fillStyle = n, c.fillRect(0, 0, 512, a), c.strokeStyle = "rgba(0,0,0,.25)", c.lineWidth = 10, c.strokeRect(5, 5, 502, a - 10), c.fillStyle = s, c.textAlign = "center", c.textBaseline = "middle";
  let h = Array.isArray(i) ? i : [i],
    f = r || Math.min(a / (h.length + 0.6), 90);
  return h.forEach((u, d) => {
    let p = d === 0 ? f : f * 0.72;
    for (c.font = `${p}px ${of}`; c.measureText(u).width > 472 && p > 14;) p -= 2, c.font = `${p}px ${of}`;
    c.fillText(u, 512 / 2, a * (d + 0.5) / h.length + (d === 0 ? 2 : 0));
  }), new Mesh(new Zt(e, t), new StdMat({
    map: Rc(l),
    roughness: 0.8
  }));
}
function pp(i, e, t) {
  let [n, s] = Fs(512, Math.round(512 * e / i));
  return t(s, 512, n.height), new Mesh(new Zt(i, e), new BasicMat({
    map: Rc(n)
  }));
}
var sx = (i, e, t) => {
  let n = i.createLinearGradient(0, 0, 0, t);
  n.addColorStop(0, "#8fd0ff"), n.addColorStop(0.55, "#d8f1ff"), n.addColorStop(0.56, "#2aa7c9"), n.addColorStop(1, "#3fd0c0"), i.fillStyle = n, i.fillRect(0, 0, e, t), i.fillStyle = "#fff";
  for (let [s, r, o] of [[90, 60, 34], [130, 50, 44], [180, 64, 30], [370, 90, 28], [410, 82, 38]]) i.beginPath(), i.arc(s, r * t / 300, o, 0, 7), i.fill();
  i.fillStyle = "#ffe27a", i.beginPath(), i.arc(e - 70, 50 * t / 300, 26, 0, 7), i.fill();
};
function dR(i, e) {
  let t = [];
  return [{
    id: "airport",
    name: "제주공항 터미널",
    w: 26,
    d: 16,
    h: 6.5,
    wall: 15659765,
    tip: "✈️ 공항 안이에요 · 체크인 카운터, 대합실, 짐 찾는 곳을 둘러봐요"
  }, {
    id: "choga",
    name: "초가집",
    w: 11,
    d: 7.6,
    h: 3,
    wall: 13610620,
    tip: "🏡 옛날 제주 초가집 안이에요 · 정지(부엌), 구들(방), 물허벅을 찾아봐요"
  }, {
    id: "haenyeo",
    name: "해녀의 집",
    w: 11,
    d: 8,
    h: 3.4,
    wall: 15986662,
    tip: "🤿 해녀의 집 안이에요 · 테왁, 망사리, 불턱이 있어요"
  }, {
    id: "stay",
    name: "제주 숙소",
    w: 10,
    d: 8,
    h: 3.2,
    wall: 16183783,
    tip: "🛏 숙소 안이에요 · 침대에 눕고 소파에 앉아 쉴 수 있어요"
  }, {
    id: "cafe",
    name: "바당 카페",
    w: 12,
    d: 9,
    h: 3.4,
    wall: 11130572,
    tip: "☕ 카페 안이에요 · 자리에 앉아 쉬어 가요"
  }, {
    id: "museum",
    name: "오설록 티뮤지엄",
    w: 14,
    d: 10,
    h: 4.6,
    wall: 15327954,
    tip: "🍵 티뮤지엄 안이에요 · 녹차가 만들어지는 과정을 알아봐요"
  }].forEach((s, r) => {
    let o = -150 + r * 60,
      a = -480,
      {
        w: l,
        d: c,
        h
      } = s,
      f = new Group();
    f.position.set(o, ROOM_Y, a), f.visible = false, i.add(f);
    let u = [],
      d = (N, b, R, F, U = 0, ne = true) => (N.position.set(b, R, F), N.rotation.y = U, N.castShadow = ne, N.receiveShadow = true, f.add(N), N),
      p = (N, b, R, F, U, ne, q, j = 0) => d(new Mesh(new BoxGeo(N, b, R), F), U, ne, q, j),
      x = (N, b, R, F, U, ne, q, j = 14) => d(new Mesh(new CylGeo(N, b, R, j), F), U, ne, q),
      m = (N, b, R, F, U, ne = 1, q = 1, j = 1) => {
        let ae = d(new Mesh(new SphereGeo(N, 14, 10), b), R, F, U);
        return ae.scale.set(ne, q, j), ae;
      },
      g = (N, b, R, F) => e.boxes.push({
        x: o + N,
        z: a + b,
        hw: R / 2,
        hd: F / 2,
        c: 1,
        s: 0
      }),
      y = (N, b, R) => e.solids.push({
        x: o + N,
        z: a + b,
        r: R
      }),
      v = (N, b, R, F, U = false, ne = null) => e.seats.push({
        x: o + N,
        y: ROOM_Y + b,
        z: a + R,
        yaw: F,
        lie: U,
        used: false,
        label: ne
      }),
      E = (N, b, R, F, U = 0, ne = 1.5, q = 0.5) => d(signBoard(N, ne * 1.45, q * 1.45), b, R, F, U, false),
      _ = (N, b, R = 1) => {
        x(0.26 * R, 0.2 * R, 0.45 * R, Ce(15921128, 0.6), N, 0.22 * R, b);
        let F = Ce(4168266, 0.8, {
          flatShading: true
        });
        for (let U = 0; U < 5; U++) {
          let ne = U * 1.3,
            q = d(new Mesh(new ConeGeo(0.16 * R, 1 * R, 5), F), N + Math.cos(ne) * 0.12 * R, 0.9 * R, b + Math.sin(ne) * 0.12 * R);
          q.rotation.z = Math.cos(ne) * 0.5, q.rotation.x = Math.sin(ne) * 0.5;
        }
        y(N, b, 0.3 * R);
      },
      w = (N, b, R, F = 9067066) => {
        p(0.5, 0.45, 0.5, Ce(F, 0.7), N, 0.225, b), p(0.5, 0.5, 0.08, Ce(F, 0.7), N - Math.sin(R) * 0.22, 0.7, b - Math.cos(R) * 0.22, R), v(N, 0.45, b, R);
      },
      M = (N, b, R = 0.55, F = 14268810) => {
        x(R, R, 0.06, Ce(F, 0.6), N, 0.75, b, 20), x(0.06, 0.1, 0.72, Ce(4864556, 0.6), N, 0.36, b), y(N, b, R * 0.7);
      },
      S = (N, b, R, F, U, ne, q = sx) => {
        d(pp(U, ne, q), N, b, R, F, false);
        let j = Ce(5916210, 0.6),
          ae = Math.abs(Math.sin(F)) > 0.5;
        p(ae ? 0.08 : U + 0.16, 0.08, ae ? U + 0.16 : 0.08, j, N, b + ne / 2, R), p(ae ? 0.08 : U + 0.16, 0.08, ae ? U + 0.16 : 0.08, j, N, b - ne / 2, R), p(ae ? 0.08 : 0.07, ne, ae ? 0.07 : 0.08, j, N, b, R);
      },
      I = {
        airport: (N, b) => {
          N.fillStyle = "#e6e9ec", N.fillRect(0, 0, b, b), N.strokeStyle = "#c9d0d6", N.lineWidth = 4;
          for (let R = 0; R <= 4; R++) N.beginPath(), N.moveTo(R * b / 4, 0), N.lineTo(R * b / 4, b), N.moveTo(0, R * b / 4), N.lineTo(b, R * b / 4), N.stroke();
        },
        choga: (N, b) => {
          N.fillStyle = "#b08a5a", N.fillRect(0, 0, b, b);
          for (let R = 0; R < 400; R++) N.fillStyle = `rgba(${90 + Math.random() * 60},${60 + Math.random() * 40},30,.25)`, N.fillRect(Math.random() * b, Math.random() * b, 6, 3);
        },
        wood: (N, b) => {
          for (let R = 0; R < 8; R++) N.fillStyle = `hsl(${28 + R % 3 * 3},45%,${52 + R % 2 * 6}%)`, N.fillRect(0, R * b / 8, b, b / 8), N.fillStyle = "rgba(60,30,10,.35)", N.fillRect(0, R * b / 8, b, 3), N.fillRect(R * 97 % b, R * b / 8, 3, b / 8);
        }
      },
      [P, H] = Fs(256, 256);
    (I[s.id] || I.wood)(H, 256), d(new Mesh(new BoxGeo(l, 0.4, c), new StdMat({
      map: Rc(P, l / 4, c / 4),
      roughness: 0.75
    })), 0, -0.2, 0, 0, false);
    let $$ = Ce(s.wall, 0.9);
    for (let [N, b, R, F] of [[0, -c / 2, 0, l], [0, c / 2, Math.PI, l], [-l / 2, 0, Math.PI / 2, c], [l / 2, 0, -Math.PI / 2, c]]) d(new Mesh(new Zt(F, h), $$), N, h / 2, b, R, false);
    {
      let N = new Mesh(new Zt(l, c), Ce(s.id === "choga" ? 9071170 : 16777215, 0.9));
      N.rotation.x = Math.PI / 2, N.position.y = h, N.receiveShadow = false, f.add(N);
    }
    p(1.5, 2.3, 0.12, Ce(8014374, 0.6), 0, 1.15, c / 2 - 0.07), p(1.8, 0.16, 0.16, Ce(4860950, 0.6), 0, 2.38, c / 2 - 0.08), m(0.06, Ce(16765498, 0.3, {
      metalness: 0.6
    }), 0.5, 1.1, c / 2 - 0.16);
    {
      let N = signBoard(["🚪 나가는 곳", "EXIT"], 1.5, 0.5, "#2f9a5a");
      d(N, 0, 2.78, c / 2 - 0.06, Math.PI, false);
    }
    if (s.id === "airport") {
      for (let N = -2; N <= 2; N++) S(N * 4.6, 3.6, -c / 2 + 0.05, 0, 4.2, 4.2, (b, R, F) => {
        sx(b, R, F), N === 0 && (b.fillStyle = "#fff", b.beginPath(), b.ellipse(R / 2, F * 0.32, 120, 22, -0.12, 0, 7), b.fill(), b.fillStyle = "#ff8a1a", b.beginPath(), b.moveTo(R / 2 - 110, F * 0.34), b.lineTo(R / 2 - 150, F * 0.22), b.lineTo(R / 2 - 90, F * 0.32), b.fill(), b.fillRect(R / 2 - 30, F * 0.31, 90, 34));
      });
      for (let N = 0; N < 4; N++) {
        let b = -4.5 + N * 2.6;
        p(0.9, 1.05, 1.8, Ce(16777215, 0.5), -l / 2 + 2.2, 0.52, b), p(0.92, 0.12, 1.84, Ce(16747034, 0.5), -l / 2 + 2.2, 1.1, b), p(0.06, 0.4, 0.6, Ce(2238513, 0.4), -l / 2 + 2, 1.4, b), g(-l / 2 + 2.2, b, 0.9, 1.8), p(0.5, 0.5, 0.9, Ce([3837912, 15217482, 4178026, 16765498][N], 0.6), -l / 2 + 3.6, 0.25, b + 0.3);
      }
      d(signBoard(["✈ 출발  DEPARTURES", "김포 GMP   10:25   탑승 중", "부산 PUS   11:10   수속 중", "청주 CJJ   11:40   수속 중", "광주 KWJ   12:05   정시"], 5.2, 2.6, "#10151c", "#ffd86b", 58), -l / 2 + 0.06, 4.2, -0.6, Math.PI / 2, false), E(["체크인 카운터", "비행기 표를 받고 짐을 부쳐요"], -l / 2 + 0.06, 2.2, -0.6, Math.PI / 2, 3.2, 0.8);
      for (let N = 0; N < 2; N++) for (let b = 0; b < 5; b++) {
        let R = -2.4 + b * 0.75,
          F = -1.5 + N * 2.2;
        p(0.62, 0.12, 0.6, Ce(3108789, 0.6), R, 0.42, F), p(0.62, 0.55, 0.08, Ce(3108789, 0.6), R, 0.75, F + 0.3), p(0.08, 0.4, 0.5, Ce(10134701, 0.4), R, 0.2, F), v(R, 0.48, F, Math.PI);
      }
      {
        let N = l / 2 - 5,
          b = -1,
          R = x(2.3, 2.3, 0.5, Ce(3817544, 0.6), N, 0.25, b, 28);
        R.scale.z = 1.5;
        let F = x(1.3, 1.3, 0.9, Ce(13226198, 0.4), N, 0.45, b, 24);
        F.scale.z = 1.9, g(N, b, 4.2, 6.4);
        let U = [15217482, 3837912, 16765498, 4178026, 9137348, 16747034].map((ne, q) => {
          let j = p(0.5, 0.36, 0.7, Ce(ne, 0.5), N, 0.68, b);
          return p(0.3, 0.06, 0.06, Ce(2236962, 0.5), 0, 0, 0).visible = false, [j, q];
        });
        u.push(ne => {
          for (let [q, j] of U) {
            let ae = ne * 0.35 + j * 1.05;
            q.position.set(N + Math.cos(ae) * 1.8, 0.68, b + Math.sin(ae) * 2.75), q.rotation.y = -ae;
          }
        }), E(["짐 찾는 곳", "BAGGAGE CLAIM"], l / 2 - 0.06, 3.4, -1, -Math.PI / 2, 3.2, 0.9);
      }
      {
        let R = Ce(6973542, 0.9);
        x(0.5, 0.6, 1.5, R, 4.5, 0.75, 4.8), m(0.5, R, 4.5, 1.75, 4.8, 1, 1.05, 1), x(0.55, 0.5, 0.25, R, 4.5, 2.25, 4.8), m(0.11, R, 4.5, 1.75, 4.8 + 0.47, 1, 1.4, 0.8), y(4.5, 4.8, 0.7);
      }
      d(signBoard(["혼저옵서예!", "제주에 오신 것을 환영합니다"], 7, 1.3, "#ff8a1a"), -5, 4.6, c / 2 - 0.06, Math.PI, false);
      {
        let N = l / 2 - 4,
          b = 5.4;
        p(4, 1, 1, Ce(14268810, 0.7), N, 0.5, b), g(N, b, 4, 1);
        for (let R = 0; R < 9; R++) m(0.14, Ce(16747024, 0.4), N - 1.6 + R % 5 * 0.4 + (R > 4 ? 0.2 : 0), 1.12 + (R > 4 ? 0.22 : 0), b);
        p(4, 1.6, 0.25, Ce(13214826, 0.7), N, 1.6, b + 1.3);
        for (let R = 0; R < 6; R++) p(0.4, 0.5, 0.2, Ce([15217482, 4178026, 16765498][R % 3], 0.5), N - 1.5 + R * 0.6, 1.5, b + 1.1);
        E(["기념품 가게", "감귤 초콜릿 · 돌하르방 인형"], N, 2.9, c / 2 - 0.06, Math.PI, 3.6, 0.9);
      }
      for (let [N, b] of [[-10, 6.6], [10.5, -6.6], [-10.5, -6.6], [1.5, 6.6]]) _(N, b, 1.4);
      for (let N = -2; N <= 2; N++) d(new Mesh(new BoxGeo(3, 0.08, 9), Io(16774876)), N * 4.8, h - 0.06, 0, 0, false);
    } else if (s.id === "choga") {
      for (let b of [-l / 2 + 0.15, -1.6, 2.2, l / 2 - 0.15]) p(0.22, h, 0.22, Ce(5913890, 0.8), b, h / 2, -c / 2 + 0.15);
      let N = (b, R, F) => {
        b.fillStyle = "#f6efdc", b.fillRect(0, 0, R, F), b.strokeStyle = "#6b4a2a", b.lineWidth = 8;
        for (let U = 0; U <= 6; U++) b.beginPath(), b.moveTo(U * R / 6, 0), b.lineTo(U * R / 6, F), b.stroke();
        for (let U = 0; U <= 4; U++) b.beginPath(), b.moveTo(0, U * F / 4), b.lineTo(R, U * F / 4), b.stroke();
      };
      d(pp(1.6, 1.1, N), -3.6, 1.6, -c / 2 + 0.05, 0, false), d(pp(1.2, 1.1, N), 0.3, 1.6, -c / 2 + 0.05, 0, false), p(4.4, 0.12, 3.2, Ce(14862480, 0.9), -3, 0.06, -1.9), [14240317, 4037486, 15901498, 3108789].forEach((b, R) => p(1.5, 0.16, 0.9, Ce(b, 0.9), -4.5, 0.2 + R * 0.16, -3.1)), m(0.2, Ce(16777215, 0.9), -4.5, 0.95, -3.1, 1.6, 0.7, 1), p(1.5, 0.9, 0.7, Ce(7028514, 0.6), -1.4, 0.45, -3.3);
      for (let b of [-0.5, 0.5]) p(0.12, 0.3, 0.04, Ce(2763306, 0.4, {
        metalness: 0.5
      }), -1.4 + b, 0.5, -2.94);
      g(-1.4, -3.3, 1.5, 0.7), x(0.5, 0.5, 0.05, Ce(7028514, 0.6), -2.8, 0.35, -1.4, 18), x(0.05, 0.05, 0.3, Ce(7028514, 0.6), -2.8, 0.18, -1.4);
      for (let [b, R, F] of [[-0.18, 0, 15921128], [0.16, 0.12, 9067066], [0.05, -0.2, 15921128]]) x(0.1, 0.07, 0.08, Ce(F, 0.5), -2.8 + b, 0.42, -1.4 + R);
      v(-2.8, 0.14, -0.6, Math.PI, false, "🍚 밥상 앞에 앉기"), p(0.5, 0.06, 0.5, Ce(14240317, 0.9), -2.8, 0.15, -0.6), x(0.04, 0.08, 0.5, Ce(3811868, 0.6), -4.8, 0.37, -1), d(new Mesh(new SphereGeo(0.07, 8, 6), Io(16761418)), -4.8, 0.68, -1, 0, false), E(["구들 (방)", "따뜻한 바닥에서 먹고 자요"], -3, 2.45, -c / 2 + 0.06, 0, 2.2, 0.6), E(["반닫이 · 옷을 넣어 두는 궤"], -1.4, 1.25, -c / 2 + 0.06, 0, 1.7, 0.36);
      {
        let b = Ce(7828334, 0.95);
        x(0.42, 0.45, 0.2, b, 0.6, 0.1, 0.4, 18), x(0.4, 0.4, 0.18, b, 0.6, 0.3, 0.4, 18), p(0.06, 0.25, 0.06, Ce(7028514, 0.6), 0.9, 0.5, 0.4), y(0.6, 0.4, 0.5), E(["맷돌 · 곡식을 갈아요"], 0.6, 0.75, 1.15, Math.PI, 1.5, 0.34).rotation.x = 0;
      }
      {
        p(2.2, 0.7, 1.2, Ce(6052182, 0.95), 3.6, 0.35, -3), p(0.7, 0.4, 0.1, Io(1707270), 3.6 - 0.3, 0.28, -2.39), d(new Mesh(new ConeGeo(0.16, 0.34, 6), Io(16742938)), 3.6 - 0.3, 0.24, -2.42, 0, false), m(0.5, Ce(1842206, 0.5, {
          metalness: 0.4
        }), 3.6 - 0.3, 0.72, -3, 1, 0.55, 1), x(0.42, 0.42, 0.06, Ce(2763308, 0.5), 3.6 - 0.3, 0.98, -3, 18), m(0.07, Ce(2763308, 0.5), 3.6 - 0.3, 1.05, -3), g(3.6, -3, 2.2, 1.2);
        for (let F = 0; F < 5; F++) {
          let U = x(0.07, 0.07, 0.8, Ce(9067066, 0.9), 4.5 + F % 2 * 0.15, 0.08 + Math.floor(F / 2) * 0.14, -1.9, 8);
          U.rotation.z = Math.PI / 2;
        }
        E(["정지 (부엌)", "아궁이에 불을 때 가마솥에 밥을 지어요"], 3.6, 2.45, -c / 2 + 0.06, 0, 2.6, 0.6), p(1, 0.5, 0.8, Ce(6052182, 0.95), 4.7, 0.25, 0.6);
        let R = m(0.36, Ce(4860956, 0.5), 4.7, 0.85, 0.6, 1, 1, 1);
        x(0.1, 0.16, 0.2, Ce(4860956, 0.5), 4.7, 1.2, 0.6), g(4.7, 0.6, 1, 0.8), E(["물허벅 · 물을 길어 등에 지고 나르던 항아리"], l / 2 - 0.06, 1.9, 0.6, -Math.PI / 2, 2.4, 0.4);
        for (let [F, U, ne] of [[4.6, 2.3, 0.4], [3.8, 2.6, 0.32], [4.7, 3.1, 0.28]]) m(ne, Ce(5913126, 0.4), F, ne * 0.95, U, 1, 1.15, 1), x(ne * 0.6, ne * 0.6, 0.05, Ce(3810328, 0.5), F, ne * 2.05, U), y(F, U, ne);
      }
      for (let b = 0; b < 2; b++) {
        let R = m(0.12, Ce(14268810, 0.95), 2 + b * 0.3, 1.5, c / 2 - 0.12, 1, 1.8, 0.5);
      }
    } else if (s.id === "haenyeo") {
      p(l, 0.9, 0.1, Ce(4867908, 0.95), 0, 0.45, -c / 2 + 0.06), p(0.1, 0.9, c, Ce(4867908, 0.95), -l / 2 + 0.06, 0.45, 0), p(0.1, 0.9, c, Ce(4867908, 0.95), l / 2 - 0.06, 0.45, 0), S(-2.6, 2.1, -c / 2 + 0.07, 0, 2.6, 1.4), S(2.6, 2.1, -c / 2 + 0.07, 0, 2.6, 1.4);
      for (let R = 0; R < 3; R++) {
        let F = -2.4 + R * 1.6;
        m(0.3, Ce(16747034, 0.5), -l / 2 + 0.4, 1.9, F);
        let U = d(new Mesh(new ConeGeo(0.3, 0.8, 8, 3, true), new BasicMat({
          color: 3111498,
          wireframe: true
        })), -l / 2 + 0.4, 1.25, F, 0, false);
        U.rotation.x = Math.PI;
      }
      E(["테왁과 망사리", "물에 띄워 쉬고, 잡은 것을 담아요"], -l / 2 + 0.07, 2.75, -0.8, Math.PI / 2, 2.6, 0.6);
      for (let R = 0; R < 2; R++) {
        let F = 0.6 + R * 1.2;
        p(0.1, 1, 0.6, Ce(1382171, 0.6), l / 2 - 0.2, 1.5, F), p(0.1, 0.5, 0.2, Ce(1382171, 0.6), l / 2 - 0.2, 1.75, F - 0.42), p(0.1, 0.5, 0.2, Ce(1382171, 0.6), l / 2 - 0.2, 1.75, F + 0.42), m(0.16, Ce(1382171, 0.6), l / 2 - 0.22, 2.2, F), p(0.06, 0.12, 0.3, Ce(8376552, 0.2), l / 2 - 0.36, 2.22, F);
      }
      E(["고무옷과 물안경", "차가운 바다에서 몸을 지켜 줘요"], l / 2 - 0.07, 2.95, 1.2, -Math.PI / 2, 2.6, 0.6);
      for (let R = 0; R < 9; R++) {
        let F = R / 9 * Math.PI * 2;
        m(0.26, Ce(5591630, 0.95, {
          flatShading: true
        }), Math.cos(F) * 0.85, 0.16, 0.6 + Math.sin(F) * 0.85, 1, 0.8, 1);
      }
      let N = d(new Mesh(new ConeGeo(0.3, 0.8, 7), Io(16747034)), 0, 0.45, 0.6, 0, false),
        b = d(new Mesh(new ConeGeo(0.16, 0.5, 6), Io(16769146)), 0, 0.36, 0.6, 0, false);
      u.push(R => {
        N.scale.set(1 + Math.sin(R * 9) * 0.12, 1 + Math.sin(R * 13) * 0.18, 1), b.scale.y = 1 + Math.sin(R * 17) * 0.2;
      }), y(0, 0.6, 0.9);
      for (let R of [0.6, 2.2, 3.9, 5.4]) {
        let F = Math.cos(R) * 1.75,
          U = 0.6 + Math.sin(R) * 1.75;
        x(0.25, 0.25, 0.4, Ce(9067066, 0.8), F, 0.2, U, 10), v(F, 0.4, U, Math.atan2(-F, 0.6 - U), false, "🔥 불턱에서 불 쬐기");
      }
      E(["불턱", "물질을 마친 해녀들이 불을 쬐며 쉬는 곳"], 0, 2.6, -c / 2 + 0.08, 0, 3, 0.7);
      for (let R of [-3.2, 3.2]) {
        M(R, -2.4, 0.6);
        for (let F of [-0.25, 0.25]) x(0.13, 0.09, 0.09, Ce(15921128, 0.4), R + F, 0.82, -2.4), x(0.11, 0.11, 0.02, Ce(15258762, 0.6), R + F, 0.86, -2.4);
        w(R - 0.95, -2.4, Math.PI / 2, 3108789), w(R + 0.95, -2.4, -Math.PI / 2, 3108789);
      }
      {
        p(1.8, 0.5, 0.8, Ce(6052182, 0.9), 3.4, 0.25, 3.2), d(new Mesh(new BoxGeo(1.7, 0.8, 0.7), new StdMat({
          color: 7327976,
          transparent: true,
          opacity: 0.45,
          roughness: 0.1
        })), 3.4, 0.9, 3.2, 0, false);
        for (let U = 0; U < 5; U++) {
          let ne = d(new Mesh(new ConeGeo(0.09, 0.2, 7), Ce(U % 2 ? 14268810 : 9071194, 0.6)), 2.8 + U * 0.3, 0.6, 3.2 + (U % 2 ? 0.1 : -0.1));
          ne.rotation.z = 1.2;
        }
        g(3.4, 3.2, 1.8, 0.8), E(["갓 잡은 소라와 전복"], 3.4, 1.6, c / 2 - 0.07, Math.PI, 1.8, 0.36);
      }
      d(signBoard(["해녀의 약속", "욕심내지 않고 필요한 만큼만"], 3.2, 0.9, "#1f5c99"), -3.2, 2.5, c / 2 - 0.07, Math.PI, false);
    } else if (s.id === "stay") {
      S(0, 1.9, -c / 2 + 0.05, 0, 4.4, 1.8), p(2, 0.35, 2.6, Ce(9067066, 0.7), -3.2, 0.18, -2.4), p(1.9, 0.22, 2.5, Ce(16777215, 0.9), -3.2, 0.45, -2.4), p(1.9, 0.14, 1.5, Ce(5814473, 0.9), -3.2, 0.6, -2.4 + 0.5), m(0.3, Ce(16777215, 0.9), -3.2, 0.68, -2.4 - 0.9, 1.6, 0.5, 1), p(2, 1.1, 0.14, Ce(9067066, 0.7), -3.2, 0.75, -2.4 - 1.33), g(-3.2, -2.4 - 1, 2, 0.8), v(-3.2, 0.62, -2.4 + 0.2, 0, true, "🛏 침대에 눕기"), p(0.5, 0.5, 0.5, Ce(14268810, 0.7), -1.8, 0.25, -3.4), x(0.05, 0.1, 0.4, Ce(13214826, 0.5), -1.8, 0.7, -3.4), d(new Mesh(new ConeGeo(0.22, 0.26, 12, 1, true), Io(16771504)), -1.8, 1, -3.4, 0, false);
      {
        p(2.4, 0.4, 0.9, Ce(15699888, 0.9), 2.4, 0.25, 1.6), p(2.4, 0.7, 0.2, Ce(15699888, 0.9), 2.4, 0.6, 1.6 + 0.45);
        for (let R of [-1.2, 1.2]) p(0.2, 0.55, 0.9, Ce(15699888, 0.9), 2.4 + R, 0.45, 1.6);
        g(2.4, 1.6 + 0.35, 2.4, 0.3);
        for (let R of [-0.6, 0.6]) v(2.4 + R, 0.45, 1.6 - 0.05, Math.PI, false, "🛋 소파에 앉기");
      }
      x(1.5, 1.5, 0.03, Ce(15901498, 0.95), 2.4, 0.02, 0, 24), M(2.4, -0.2, 0.45);
      for (let N = 0; N < 4; N++) m(0.09, Ce(16747024, 0.4), 2.4 + Math.cos(N * 1.6) * 0.14, 0.86, -0.2 + Math.sin(N * 1.6) * 0.14);
      p(1.8, 0.5, 0.45, Ce(5916210, 0.6), 2.4, 0.25, -3.5), g(2.4, -3.5, 1.8, 0.45), p(1.5, 0.9, 0.06, Ce(1382171, 0.4), 2.4, 1.05, -3.5), d(pp(1.4, 0.8, (N, b, R) => {
        sx(N, b, R), N.fillStyle = "#fff", N.font = `44px ${of}`, N.fillText("오늘의 제주 날씨 ☀", 40, R - 30);
      }), 2.4, 1.05, -3.46, 0, false), p(1.2, 2, 0.6, Ce(13214826, 0.7), -4.2, 1, 2.6), g(-4.2, 2.6, 1.2, 0.6), _(4.3, 3.2, 1.2), _(-4.4, 0.2, 1), d(signBoard(["제주에서 푹 쉬어요", "바다 소리를 들으며 쿨쿨"], 3, 0.8, "#3d9b6e"), -2.6, 2.5, c / 2 - 0.06, Math.PI, false);
    } else if (s.id === "cafe") {
      S(-3, 1.9, -c / 2 + 0.05, 0, 4.6, 1.9), S(3, 1.9, -c / 2 + 0.05, 0, 4.6, 1.9), p(5.5, 1.05, 0.8, Ce(8014374, 0.6), -2.4, 0.52, 3), p(5.6, 0.08, 0.9, Ce(15921128, 0.4), -2.4, 1.09, 3), g(-2.4, 3, 5.5, 0.8), p(0.7, 0.6, 0.5, Ce(12106946, 0.3, {
        metalness: 0.7
      }), -4.2, 1.43, 3), x(0.05, 0.05, 0.2, Ce(2236962, 0.4), -4.2, 1.2, 3 - 0.2), x(0.07, 0.05, 0.1, Ce(16777215, 0.4), -4.2, 1.18, 3 - 0.3), d(new Mesh(new BoxGeo(1.6, 0.6, 0.6), new StdMat({
        color: 14677247,
        transparent: true,
        opacity: 0.35,
        roughness: 0.1
      })), -1.6, 1.43, 3, 0, false), [[16777215, 15217482], [7028514, 16765498], [10473610, 16777215]].forEach(([b, R], F) => {
        x(0.16, 0.16, 0.16, Ce(b, 0.6), -2.1 + F * 0.5, 1.26, 3, 16), m(0.05, Ce(R, 0.5), -2.1 + F * 0.5, 1.38, 3);
      }), d(signBoard(["MENU", "한라봉 주스 · 감귤 에이드", "녹차 라떼 · 땅콩 아이스크림", "오메기떡 · 한라봉 케이크"], 4.4, 1.7, "#22252b", "#ffe9b0", 64), -2.4, 2.4, c / 2 - 0.06, Math.PI, false);
      for (let [N, b] of [[-3.4, -1.6], [0, -2.2], [3.4, -1.6], [3.6, 1.4]]) M(N, b), x(0.07, 0.05, 0.12, Ce(16777215, 0.4), N + 0.15, 0.84, b), x(0.08, 0.06, 0.16, Ce(16751130, 0.5), N - 0.15, 0.86, b + 0.1), w(N - 0.95, b, Math.PI / 2, 10117690), w(N + 0.95, b, -Math.PI / 2, 10117690);
      for (let [N, b] of [[-3.4, -1.6], [0, -2.2], [3.4, -1.6], [-2.4, 2.4]]) x(0.01, 0.01, 1, Ce(2236962, 0.5), N, h - 0.5, b, 4), d(new Mesh(new SphereGeo(0.16, 12, 8), Io(16771504)), N, h - 1.05, b, 0, false);
      _(5.3, 3.6, 1.3), _(-5.4, -3.8, 1.2);
    } else if (s.id === "museum") {
      let N = (b, R, F) => {
        b.fillStyle = "#8fd0ff", b.fillRect(0, 0, R, F * 0.4);
        for (let U = 0; U < 9; U++) b.fillStyle = U % 2 ? "#3f8f2a" : "#5cb83a", b.fillRect(0, F * 0.4 + U * F * 0.07, R, F * 0.07);
      };
      for (let b of [-4.4, 0, 4.4]) S(b, 2.5, -c / 2 + 0.05, 0, 3.8, 2.6, N);
      {
        let b = Ce(5212762, 0.35);
        x(1, 1.1, 0.5, Ce(14273974, 0.8), 0, 0.25, 0, 24), m(0.8, b, 0, 1.25, 0, 1, 0.85, 1), x(0.3, 0.34, 0.1, b, 0, 1.95, 0, 18), m(0.1, b, 0, 2.06, 0);
        let R = x(0.09, 0.16, 0.8, b, 0.95, 1.4, 0, 10);
        R.rotation.z = -0.9;
        let F = d(new Mesh(new on(0.36, 0.07, 8, 18, Math.PI), b), -0.82, 1.3, 0);
        F.rotation.z = Math.PI / 2, y(0, 0, 1.15), E(["차를 우리는 다관(찻주전자)"], 0, 0.3, 1.14, 0, 1.6, 0.3);
      }
      for (let b of [-4.6, 4.6]) {
        p(2.6, 0.9, 1, Ce(13214826, 0.7), b, 0.45, 1.6), g(b, 1.6, 2.6, 1);
        for (let R = 0; R < 6; R++) x(0.13, 0.13, 0.3, Ce([4037486, 15901498, 14240317, 3108789][R % 4], 0.5, {
          metalness: 0.3
        }), b - 1 + R * 0.4, 1.05, 1.45 + R % 2 * 0.3, 14);
        for (let R = 0; R < 3; R++) x(0.09, 0.06, 0.09, Ce(16777215, 0.4), b - 0.6 + R * 0.6, 0.95, 1.95);
      }
      d(signBoard(["녹차가 만들어지기까지", "① 찻잎 따기  →  ② 덖기(볶기)", "③ 비비기  →  ④ 말리기"], 5.4, 1.8, "#3f7d4a", "#fff", 60), -l / 2 + 0.06, 2.6, -0.5, Math.PI / 2, false), d(signBoard(["제주는 비가 넉넉하고", "화산 흙이 물이 잘 빠져서", "차나무가 잘 자라요"], 4.6, 1.8, "#6b3f22", "#fff", 56), l / 2 - 0.06, 2.6, -0.5, -Math.PI / 2, false);
      {
        p(3, 1, 0.8, Ce(16777215, 0.5), 4.4, 0.5, 3.9), g(4.4, 3.9, 3, 0.8);
        let F = d(new Mesh(new ConeGeo(0.22, 0.6, 12), Ce(14262362, 0.7)), 4.4, 1.4, 3.9);
        F.rotation.x = Math.PI;
        for (let U = 0; U < 3; U++) m(0.24 - U * 0.05, Ce(10473610, 0.6), 4.4, 1.75 + U * 0.2, 3.9);
        E(["녹차 아이스크림"], 4.4, 2.7, c / 2 - 0.06, Math.PI, 2.2, 0.44);
      }
      for (let b of [-2.6, -4.2]) p(1.3, 0.4, 0.5, Ce(9067066, 0.7), b, 0.2, 3.8), v(b, 0.4, 3.8, Math.PI, false, "🪑 긴 의자에 앉기");
      _(-6.2, -4.2, 1.5), _(6.2, -4.2, 1.5);
    }
    e.floors.push({
      x: o,
      z: a,
      hw: l / 2 + 1,
      hd: c / 2 + 1,
      y: ROOM_Y,
      top: true
    }), t.push({
      ...s,
      cx: o,
      cz: a,
      group: f,
      movers: u,
      spawn: {
        x: o,
        z: a + c / 2 - 2.4
      },
      exit: {
        x: o,
        z: a + c / 2 - 0.9
      }
    });
  }), t;
}
function pR(i, e, t) {
  let n = rng(777),
    s = new Group();
  i.add(s);
  let r = [...rr$o.map(R => [R.x, R.z]), ...["hado", "seongsan", "yongduam", "jeongbang", "jusang", "udo"].map(R => [SPOT[R].at.x, SPOT[R].at.z])],
    o = [];
  for (let [R, F] of r) {
    let U = R - 10,
      ne = F,
      q = Math.hypot(U, ne) || 1;
    for (let j = 2; j < 70; j += 2) {
      let ae = R + U / q * j,
        Ie = F + ne / q * j;
      if (heightAt(ae, Ie) < -7 && Math.hypot(ae - 10, Ie) < 285) {
        o.push({
          x: ae,
          z: Ie
        });
        break;
      }
    }
  }
  let a = (R, F, U, ne, q = 24) => {
      let j = [];
      for (let ae = 0; ae < F * 6 && j.length < F; ae++) {
        let Ie = n() * 6.283,
          _e = Math.sqrt(n()) * q,
          T = R.x + Math.cos(Ie) * _e,
          k = R.z + Math.sin(Ie) * _e,
          G = heightAt(T, k);
        G < U && G > ne && j.push([T, G, k]);
      }
      return j;
    },
    l = new Lt(),
    c = new Color(),
    h = (R, F, U, ne) => {
      if (!U.length) return null;
      let q = new pi(R, F, U.length);
      return U.forEach((j, ae) => {
        l.position.set(j[0], j[1], j[2]), l.rotation.set(0, n() * 6.28, 0), l.scale.setScalar(1), ne?.(l, ae, j), l.updateMatrix(), q.setMatrixAt(ae, l.matrix);
      }), q.frustumCulled = false, s.add(q), q;
    },
    f = e ? 0.5 : 1;
  {
    let R = new Zt(0.42, 1, 1, 6);
    R.translate(0, 0.5, 0);
    let F = [];
    for (let q = 0; q < R.attributes.position.count; q++) {
      let j = R.attributes.position.getY(q);
      R.attributes.position.setX(q, R.attributes.position.getX(q) * (1 - 0.65 * j)), F.push(0.03 + j * 0.08, 0.22 + j * 0.26, 0.1 + j * 0.03);
    }
    R.setAttribute("color", new He(F, 3));
    let U = new StdMat({
      vertexColors: true,
      side: Ct,
      roughness: 0.8
    });
    U.onBeforeCompile = q => {
      q.uniforms.uSway = t, q.vertexShader = `uniform float uSway;
` + q.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 transformed.x += sin( uSway * 1.3 + instanceMatrix[3].x * 0.7 + position.y * 2.2 ) * 0.32 * position.y;
 transformed.z += cos( uSway * 1.1 + instanceMatrix[3].z * 0.9 + position.y * 1.7 ) * 0.2 * position.y;`);
    }, U.customProgramCacheKey = () => "kelp";
    let ne = o.flatMap(q => a(q, Math.round(42 * f), -2.5, -17));
    h(R, U, ne, q => {
      let j = 0.8 + n() * 0.8;
      q.scale.set(j, 2 + n() * 4.5, j);
    });
  }
  {
    let R = [];
    for (let _e = 0; _e < 6; _e++) {
      let T = new CylGeo(0.05, 0.11, 0.7 + _e % 3 * 0.25, 6);
      T.translate(0, 0.4, 0), T.rotateZ((_e - 2.5) * 0.3), T.rotateY(_e * 1.1), R.push(T);
    }
    let F = Ri(R),
      U = o.flatMap(_e => a(_e, Math.round(14 * f), -3, -16)),
      ne = h(F, new StdMat({
        roughness: 0.7
      }), U, _e => _e.scale.setScalar(0.8 + n() * 1.3)),
      q = [16740250, 16751178, 11565800, 16765514, 16736111, 7329984];
    ne && (U.forEach((_e, T) => ne.setColorAt(T, c.setHex(q[T % q.length]))), ne.instanceColor.needsUpdate = true);
    let j = new SphereGeo(0.5, 10, 7);
    j.scale(1, 0.65, 1);
    let ae = o.flatMap(_e => a(_e, Math.round(7 * f), -3, -16)),
      Ie = h(j, new StdMat({
        roughness: 0.9,
        flatShading: true
      }), ae, _e => _e.scale.setScalar(0.7 + n() * 1.2));
    Ie && (ae.forEach((_e, T) => Ie.setColorAt(T, c.setHex(q[(T + 2) % q.length]))), Ie.instanceColor.needsUpdate = true);
  }
  h(new Zi(0.8, 0), new StdMat({
    color: 3881532,
    roughness: 0.95,
    flatShading: true
  }), o.flatMap(R => a(R, Math.round(10 * f), -2, -18)), R => {
    R.scale.set(0.6 + n() * 1.6, 0.4 + n() * 0.9, 0.6 + n() * 1.6);
  });
  {
    let R = new Sn();
    for (let q = 0; q < 10; q++) {
      let j = q / 10 * Math.PI * 2,
        ae = q % 2 ? 0.12 : 0.32;
      q ? R.lineTo(Math.cos(j) * ae, Math.sin(j) * ae) : R.moveTo(Math.cos(j) * ae, Math.sin(j) * ae);
    }
    let F = new mi(R, {
      depth: 0.07,
      bevelEnabled: false
    });
    F.rotateX(-Math.PI / 2);
    let U = o.flatMap(q => a(q, Math.round(8 * f), -2, -16)),
      ne = h(F, new StdMat({
        roughness: 0.7
      }), U, (q, j, ae) => {
        q.position.y = ae[1] + 0.08;
      });
    ne && (U.forEach((q, j) => ne.setColorAt(j, c.setHex([16742970, 15217482, 11565800, 16756794][j % 4]))), ne.instanceColor.needsUpdate = true);
  }
  let u = [];
  {
    let R = new SphereGeo(0.25, 8, 6);
    R.scale(0.32, 0.6, 1);
    let F = new ConeGeo(0.16, 0.26, 4);
    F.rotateX(Math.PI / 2), F.scale(0.25, 1, 1), F.translate(0, 0, -0.33);
    let U = Ri([R, F]),
      ne = e ? 8 : 14,
      q = o.length * 2 * ne,
      j = new pi(U, new StdMat({
        roughness: 0.4
      }), q);
    j.frustumCulled = false, s.add(j);
    let ae = [16747066, 16765498, 4892904, 16743080, 13161696, 7332016],
      Ie = 0;
    o.forEach((_e, T) => {
      for (let k = 0; k < 2; k++) {
        let G = n() * 6.28,
          ie = 6 + n() * 10,
          Y = _e.x + Math.cos(G) * ie,
          re = _e.z + Math.sin(G) * ie,
          de = heightAt(Y, re);
        if (de > -3) {
          for (let Q$ = 0; Q$ < ne; Q$++) l.position.set(0, -50, 0), l.updateMatrix(), j.setMatrixAt(Ie + Q$, l.matrix);
          Ie += ne;
          continue;
        }
        let V = Math.max(de + 1.2, -1.6 - n() * Math.min(8, -de - 2.5));
        u.push({
          x: Y,
          y: V,
          z: re,
          r: 2.5 + n() * 3,
          sp: (0.25 + n() * 0.3) * (n() < 0.5 ? -1 : 1),
          i0: Ie,
          n: ne,
          s: 0.8 + n() * 0.9
        });
        for (let Q$ = 0; Q$ < ne; Q$++) j.setColorAt(Ie + Q$, c.setHex(ae[(T + k * 3) % ae.length]));
        Ie += ne;
      }
    }), j.instanceColor.needsUpdate = true, u.mesh = j;
  }
  let d = [];
  {
    let R = new SphereGeo(0.45, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
      F = [];
    for (let j = 0; j < 6; j++) {
      let ae = new CylGeo(0.02, 0.012, 1.1, 4);
      ae.translate(Math.cos(j * 1.05) * 0.24, -0.55, Math.sin(j * 1.05) * 0.24), F.push(ae);
    }
    let U = Ri([R, ...F]),
      ne = o.flatMap(j => a(j, e ? 1 : 2, -6, -18, 16)),
      q = ne.length ? new pi(U, new StdMat({
        color: 16763112,
        transparent: true,
        opacity: 0.6,
        roughness: 0.3,
        emissive: new Color(0.25, 0.1, 0.2),
        depthWrite: false
      }), ne.length) : null;
    q && (q.frustumCulled = false, q.renderOrder = 4, s.add(q), ne.forEach((j, ae) => d.push({
      x: j[0],
      z: j[2],
      y: j[1] + 2 + n() * 3,
      ph: n() * 6
    })), d.mesh = q);
  }
  let p = [],
    x = [];
  {
    let R = Ri([new ConeGeo(0.22, 0.42, 8), new SphereGeo(0.2, 8, 6).translate(0, -0.2, 0)]);
    R.rotateZ(1.1);
    let F = new StdMat({
      color: 15915192,
      roughness: 0.4,
      emissive: new Color(0.35, 0.28, 0.1)
    });
    o.forEach(q => {
      for (let j of a(q, 3, -4, -15, 20)) {
        let ae = new Mesh(R, F);
        ae.position.set(j[0], j[1] + 0.25, j[2]), ae.rotation.y = n() * 6, s.add(ae), p.push({
          x: j[0],
          y: j[1] + 0.25,
          z: j[2],
          mesh: ae,
          back: 0
        });
      }
    });
    let U = new StdMat({
        color: 8014374,
        roughness: 0.7
      }),
      ne = new StdMat({
        color: 16762938,
        roughness: 0.3,
        metalness: 0.6,
        emissive: new Color(0.3, 0.2, 0)
      });
    o.forEach((q, j) => {
      if (j % 2) return;
      let ae = a(q, 1, -8, -17, 14)[0];
      if (!ae) return;
      let Ie = new Group();
      Ie.position.set(ae[0], ae[1], ae[2]), Ie.rotation.y = n() * 6;
      let _e = new Mesh(new BoxGeo(1, 0.55, 0.7), U);
      _e.position.y = 0.28, Ie.add(_e);
      let T = new Group();
      T.position.set(0, 0.55, -0.35), Ie.add(T);
      let k = new Mesh(new CylGeo(0.35, 0.35, 1, 12, 1, false, 0, Math.PI), U);
      k.rotation.z = Math.PI / 2, k.position.set(0, 0, 0.35), T.add(k);
      for (let Y of [-0.35, 0.35]) {
        let re = new Mesh(new BoxGeo(0.1, 0.58, 0.73), ne);
        re.position.set(Y, 0.28, 0), Ie.add(re);
      }
      let G = new Mesh(new BoxGeo(0.16, 0.2, 0.06), ne);
      G.position.set(0, 0.45, 0.37), Ie.add(G);
      let ie = new Mesh(new SphereGeo(0.3, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), ne);
      ie.scale.set(1.3, 0.5, 0.8), ie.position.y = 0.5, ie.visible = false, Ie.add(ie), s.add(Ie), x.push({
        id: "c" + x.length,
        x: ae[0],
        y: ae[1] + 0.3,
        z: ae[2],
        group: Ie,
        lid: T,
        coins: ie,
        open: false
      });
    });
  }
  let [m, g] = Fs(256, 256);
  g.fillStyle = "#7fd6e6", g.fillRect(0, 0, 256, 256);
  for (let R = 0; R < 90; R++) {
    g.strokeStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.35})`, g.lineWidth = 2 + Math.random() * 4, g.beginPath();
    let F = Math.random() * 256,
      U = Math.random() * 256;
    g.ellipse(F, U, 10 + Math.random() * 26, 6 + Math.random() * 14, Math.random() * 3, 0, 7), g.stroke();
  }
  let y = Rc(m, 14, 14),
    v = new Mesh(new Ln(94, 32), new BasicMat({
      map: y,
      side: On
    }));
  v.rotation.x = -Math.PI / 2, v.visible = false, v.frustumCulled = false, v.renderOrder = 6, i.add(v);
  let E = 36,
    _ = new Float32Array(E * 3).fill(-999),
    w = [];
  for (let R = 0; R < E; R++) w.push({
    t: 0
  });
  let M = new lt();
  M.setAttribute("position", new Gt(_, 3));
  let [S, I] = Fs(64, 64);
  I.strokeStyle = "#fff", I.lineWidth = 5, I.beginPath(), I.arc(32, 32, 24, 0, 7), I.stroke(), I.fillStyle = "rgba(255,255,255,.35)", I.fill(), I.fillStyle = "#fff", I.beginPath(), I.arc(24, 24, 5, 0, 7), I.fill();
  let P = new ro(M, new Pr({
    map: new CanvasTex(S),
    size: 0.22,
    transparent: true,
    depthWrite: false,
    sizeAttenuation: true
  }));
  P.frustumCulled = false, i.add(P);
  let H = 0,
    $$ = 0,
    N = new Mesh(new SphereGeo(95, 24, 12), new BasicMat({
      side: On,
      fog: false,
      depthWrite: false
    }));
  N.visible = false, N.frustumCulled = false, N.renderOrder = -1, i.add(N);
  let b = o.map(R => {
    let F = new Group(),
      U = new Mesh(new SphereGeo(0.55, 14, 10), new StdMat({
        color: 16742938,
        roughness: 0.5
      }));
    U.scale.y = 0.8, F.add(U);
    let ne = new Mesh(new CylGeo(0.56, 0.56, 0.16, 14), new StdMat({
      color: 16777215,
      roughness: 0.5
    }));
    F.add(ne);
    let q = new Mesh(new CylGeo(0.04, 0.04, 2.2, 6), new StdMat({
      color: 16777215,
      roughness: 0.5
    }));
    q.position.y = 1.3, F.add(q);
    let [j, ae] = Fs(128, 96);
    ae.fillStyle = "#e8334a", ae.fillRect(0, 0, 128, 96), ae.fillStyle = "#fff", ae.save(), ae.translate(64, 48), ae.rotate(-0.64), ae.fillRect(-90, -11, 180, 22), ae.restore();
    let Ie = new Mesh(new Zt(0.95, 0.7), new BasicMat({
      map: Rc(j),
      side: Ct
    }));
    return Ie.position.set(0.5, 2, 0), F.add(Ie), F.position.set(R.x, 0, R.z), i.add(F), F;
  });
  return {
    sites: o,
    pickups: p,
    chests: x,
    ceiling: v,
    group: s,
    buoys: b,
    tint(R) {
      N.visible && N.material.color.copy(R);
    },
    bubble(R, F, U) {
      let ne = w[H];
      ne.t = 2.2, _[H * 3] = R + (Math.random() - 0.5) * 0.4, _[H * 3 + 1] = F, _[H * 3 + 2] = U + (Math.random() - 0.5) * 0.4, H = (H + 1) % E;
    },
    update(R, F, U, ne, q, j) {
      v.visible = N.visible = ne, ne && (v.position.set(U.x, -0.06, U.z), N.position.set(U.x, U.y, U.z), y.offset.set(F * 0.01, F * 0.013));
      for (let _e of b) {
        let T = Math.abs(_e.position.x - U.x) > 150 || Math.abs(_e.position.z - U.z) > 150;
        _e.visible = !T, T || (_e.position.y = waveHeight(_e.position.x, _e.position.z, F, 8) + 0.1, _e.rotation.z = Math.sin(F * 1.3 + _e.position.x) * 0.08);
      }
      j && ($$ -= R, $$ < 0 && ($$ = 0.16, this.bubble(q.x, q.y + 1.2, q.z)));
      for (let _e = 0; _e < E; _e++) {
        let T = w[_e];
        T.t > 0 && (T.t -= R, _[_e * 3 + 1] += R * 1.6, _[_e * 3] += Math.sin(F * 5 + _e) * R * 0.2, (T.t <= 0 || _[_e * 3 + 1] > -0.1) && (T.t = 0, _[_e * 3 + 1] = -999));
      }
      M.attributes.position.needsUpdate = true;
      let ae = u.mesh,
        Ie = false;
      for (let _e of u) if (!(Math.abs(_e.x - U.x) > 90 || Math.abs(_e.z - U.z) > 90)) {
        Ie = true;
        for (let T = 0; T < _e.n; T++) {
          let k = F * _e.sp + T * (6.283 / _e.n) + Math.sin(T * 7.3) * 0.5,
            G = _e.r * (0.7 + 0.3 * Math.sin(T * 3.1 + F * 0.3));
          l.position.set(_e.x + Math.cos(k) * G, _e.y + Math.sin(F * 0.8 + T) * 0.5 + T % 3 * 0.4, _e.z + Math.sin(k) * G), l.rotation.set(0, Math.atan2(-Math.sin(k) * _e.sp, Math.cos(k) * _e.sp), Math.sin(F * 6 + T) * 0.12), l.scale.setScalar(_e.s), l.updateMatrix(), ae.setMatrixAt(_e.i0 + T, l.matrix);
        }
      }
      Ie && (ae.instanceMatrix.needsUpdate = true), d.mesh && (d.forEach((_e, T) => {
        let k = 1 + Math.sin(F * 1.6 + _e.ph) * 0.14;
        l.position.set(_e.x + Math.sin(F * 0.2 + _e.ph) * 1.5, _e.y + Math.sin(F * 0.5 + _e.ph) * 0.8, _e.z + Math.cos(F * 0.17 + _e.ph) * 1.5), l.rotation.set(0, 0, 0), l.scale.set(k, 2 - k, k), l.updateMatrix(), d.mesh.setMatrixAt(T, l.matrix);
      }), d.mesh.instanceMatrix.needsUpdate = true);
      for (let _e of p) _e.back > 0 ? (_e.back -= R, _e.back <= 0 && (_e.mesh.visible = true)) : _e.mesh.rotation.y += R * 0.8;
    }
  };
}
function mR(i, e, t) {
  let n = rng(4242),
    s = [],
    r = (a, l, c, h = 80) => {
      let f = a - 10,
        u = l,
        d = Math.hypot(f, u) || 1;
      for (let p = 1; p < h; p += 1) {
        let x = a + f / d * p,
          m = l + u / d * p;
        if (heightAt(x, m) < c) return [x, m];
      }
      return null;
    },
    o = (a, l, c, h) => {
      if (!l) return;
      let f = makeRide(a);
      i.add(f.root), f.kind = a, f.x = l[0], f.z = l[1], f.yaw = n() * 6.28, f.tx = f.x, f.tz = f.z, f.wait = n() * 4, f.rider = null, f.rideable = true, f.speed = 0, f.home = {
        x: f.x,
        z: f.z,
        r: c
      }, f.minDepth = h, f.leapT = 4 + n() * 8, f.leap = 0, e.rides.push(f), s.push(f);
    };
  for (let a of rr$o) {
    let l = r(a.x, a.z, -1.25);
    if (!l) continue;
    o("duck", l, 5, -1.1);
    let c = r(a.x + 4, a.z + 3, -1.5);
    c && o("duck", c, 5, -1.1);
  }
  for (let a of ["hamdeok", "hyeopjae", "seongsan", "jusang", "yongduam", "pyoseon"]) o("dolphin", r(SPOT[a].at.x, SPOT[a].at.z, -7), 16, -3);
  for (let a of ["hado", "udo", "jusang"]) {
    let l = r(SPOT[a].at.x, SPOT[a].at.z, -3.5);
    l && o("seal", [l[0] + 3, l[1] - 2], 9, -2);
  }
  for (let a of ["pyoseon", "jeongbang", "hamdeok"]) {
    let l = r(SPOT[a].at.x, SPOT[a].at.z, -4.5);
    l && o("turtle", [l[0] - 4, l[1] + 3], 10, -2.5);
  }
  return {
    list: s,
    update(a, l, c, h, f) {
      for (let u of s) {
        let d = RIDE_INFO[u.kind];
        if (u.rider) {
          animateRide(u, u.kind, a, u.speed || 0);
          continue;
        }
        let p = Math.hypot(u.x - c, u.z - h) > f;
        if (u.root.visible = !p, p) continue;
        let x = u.tx - u.x,
          m = u.tz - u.z,
          g = Math.hypot(x, m),
          y = 0;
        if (g < 0.4) {
          if (u.wait -= a, u.wait <= 0) {
            for (let E = 0; E < 8; E++) {
              let _ = n() * 6.28,
                w = Math.sqrt(n()) * u.home.r,
                M = u.home.x + Math.cos(_) * w,
                S = u.home.z + Math.sin(_) * w;
              if (heightAt(M, S) < u.minDepth) {
                u.tx = M, u.tz = S;
                break;
              }
            }
            u.wait = u.kind === "duck" ? 3 + n() * 8 : 0.5 + n() * 3;
          }
        } else {
          y = u.kind === "duck" ? 0.5 : u.kind === "turtle" ? 0.9 : u.kind === "dolphin" ? 3.2 : 1.6;
          let E = Math.atan2(x, m) - u.yaw;
          E = Math.atan2(Math.sin(E), Math.cos(E)), u.yaw += E * Math.min(1, a * 2.5), u.x += Math.sin(u.yaw) * y * a, u.z += Math.cos(u.yaw) * y * a;
        }
        u.speed = y;
        let v = waveHeight(u.x, u.z, l, -heightAt(u.x, u.z)) + d.float;
        if (u.pitch = 0, u.kind === "dolphin" && (u.leapT -= a, u.leapT < 0 && y > 0 && (u.leap = 1.1, u.leapT = 5 + n() * 9), u.leap > 0)) {
          u.leap -= a;
          let E = 1 - Math.max(u.leap, 0) / 1.1;
          v += Math.sin(E * Math.PI) * 1.5, u.pitch = -Math.cos(E * Math.PI) * 0.75;
        }
        u.root.position.set(u.x, v, u.z), u.root.rotation.y = u.yaw, animateRide(u, u.kind, a, y);
      }
    }
  };
}
function gR(i) {
  let e = createDoll({
    skin: SKINS[1],
    outfit: "hoodie",
    color: "#3a5fa8",
    hair: "twoblock",
    hairColor: "#231915"
  }, "이주성 선생님", "npc");
  {
    let l = new StdMat({
      color: 1776930,
      roughness: 0.4
    });
    for (let h of [-1, 1]) {
      let f = new Mesh(new on(0.075, 0.012, 6, 18), l);
      f.position.set(h * 0.115, 0.03, 0.315), e.headG.add(f);
    }
    let c = new Mesh(new BoxGeo(0.08, 0.012, 0.012), l);
    c.position.set(0, 0.04, 0.33), e.headG.add(c);
  }
  {
    let l = new Mesh(new BoxGeo(0.16, 0.2, 0.04), new StdMat({
      color: 16765498,
      roughness: 0.6
    }));
    l.position.set(0.06, -0.26, 0.08), e.arms[1].add(l);
  }
  let [t, n] = Fs(256, 128);
  n.fillStyle = "#7b4fd0", n.beginPath(), n.roundRect(8, 8, 240, 84, 30), n.fill(), n.beginPath(), n.moveTo(108, 90), n.lineTo(128, 122), n.lineTo(148, 90), n.fill(), n.fillStyle = "#fff", n.font = `54px ${of}`, n.textAlign = "center", n.textBaseline = "middle", n.fillText("📚 퀴즈", 128, 52);
  let s = new Sprite(new SpriteMat({
    map: new CanvasTex(t),
    depthTest: false
  }));
  s.scale.set(1.5, 0.75, 1), s.position.y = 2.9, s.renderOrder = 20, e.root.add(s), i.add(e.root);
  let r = [[-80, -57.5], [-60, -67.5], [-30, -77.5], [-14, -80.5]],
    o = {
      doll: e,
      x: r[0][0],
      z: r[0][1],
      yaw: 0,
      i: 1,
      dir: 1,
      wait: 2,
      speed: 0,
      sayT: 6,
      marker: s
    },
    a = ["사회 퀴즈 풀고 🪙 받아 가요!", "오늘의 문제, 도전해 볼래요?", "3학년 사회 박사는 누구?", "맞히면 🪙 10개!"];
  return o.update = (l, c, h) => {
    let f = c && Math.hypot(c.x - o.x, c.z - o.z) < 5.5,
      u = 0;
    if (f || h) {
      let p = (c ? Math.atan2(c.x - o.x, c.z - o.z) : o.yaw) - o.yaw;
      p = Math.atan2(Math.sin(p), Math.cos(p)), o.yaw += p * Math.min(1, l * 5);
    } else if (o.wait > 0) o.wait -= l;else {
      let [d, p] = r[o.i],
        x = d - o.x,
        m = p - o.z,
        g = Math.hypot(x, m);
      if (g < 0.4) o.i += o.dir, o.i >= r.length || o.i < 0 ? (o.dir *= -1, o.i += o.dir * 2, o.wait = 4) : o.wait = 1.2;else {
        u = 1.5;
        let y = Math.atan2(x, m) - o.yaw;
        y = Math.atan2(Math.sin(y), Math.cos(y)), o.yaw += y * Math.min(1, l * 5), o.x += x / g * u * l, o.z += m / g * u * l;
      }
    }
    o.speed = u, e.root.position.set(o.x, heightAt(o.x, o.z), o.z), e.root.rotation.y = o.yaw, e.update(l, u, false, false), s.position.y = 2.9 + Math.sin(performance.now() * 3e-3) * 0.08, o.sayT -= l, o.sayT < 0 && c && Math.hypot(c.x - o.x, c.z - o.z) < 30 && !h && (o.sayT = 14 + Math.random() * 10, e.say(a[Math.floor(Math.random() * a.length)]));
  }, o;
}
function xR(i) {
  let t = [],
    n = new Lr(0.75, 1, 24);
  n.rotateX(-Math.PI / 2);
  for (let r = 0; r < 12; r++) {
    let o = new Mesh(n, new BasicMat({
      color: 16777215,
      transparent: true,
      opacity: 0,
      depthWrite: false
    }));
    o.visible = false, o.renderOrder = 7, i.add(o), t.push({
      m: o,
      t: 0
    });
  }
  let s = 0;
  return {
    add(r, o, a) {
      let l = t[s];
      s = (s + 1) % 12, l.t = 1, l.m.position.set(r, o + 0.04, a), l.m.visible = true;
    },
    update(r) {
      for (let o of t) if (o.t > 0) {
        o.t -= r * 1.1;
        let a = 1 - Math.max(o.t, 0);
        o.m.scale.setScalar(0.25 + a * 1.3), o.m.material.opacity = Math.max(o.t, 0) * 0.7, o.t <= 0 && (o.m.visible = false);
      }
    }
  };
}
function OM(i, e = 1) {
  let t = new Group();
  t.scale.setScalar(e);
  let n = i ? Ce(14262314, 0.35, {
      metalness: 0.55,
      emissive: 3810816
    }) : Ce(8014374, 0.7),
    s = i ? Ce(16773296, 0.25, {
      metalness: 0.7,
      emissive: 4864528
    }) : Ce(16762938, 0.3, {
      metalness: 0.6,
      emissive: 5059328
    }),
    r = (h, f, u, d, p = t) => (h.position.set(f, u, d), h.castShadow = true, p.add(h), h);
  r(new Mesh(new BoxGeo(1, 0.55, 0.7), n), 0, 0.28, 0);
  let o = new Group();
  o.position.set(0, 0.55, -0.35), t.add(o);
  let a = r(new Mesh(new CylGeo(0.35, 0.35, 1, 12, 1, false, 0, Math.PI), n), 0, 0, 0.35, o);
  a.rotation.z = Math.PI / 2;
  for (let h of [-0.35, 0.35]) {
    r(new Mesh(new BoxGeo(0.1, 0.58, 0.73), s), h, 0.28, 0);
    let f = r(new Mesh(new CylGeo(0.365, 0.365, 0.1, 12, 1, false, 0, Math.PI), s), h, 0, 0.35, o);
    f.rotation.z = Math.PI / 2;
  }
  r(new Mesh(new BoxGeo(0.18, 0.22, 0.06), s), 0, 0.45, 0.37), i && r(new Mesh(new ms(0.09), new BasicMat({
    color: 16730746
  })), 0, 0.47, 0.42);
  let l = r(new Mesh(new SphereGeo(0.3, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), s), 0, 0.5, 0);
  l.scale.set(1.3, 0.5, 0.8), l.visible = false;
  let c = new Mesh(new CylGeo(0.45, 0.45, 26, 10, 1, true), new BasicMat({
    color: i ? 16759024 : 16769658,
    transparent: true,
    opacity: i ? 0.3 : 0.2,
    depthWrite: false,
    side: Ct,
    blending: ys
  }));
  return c.position.y = 13.5, c.castShadow = false, t.add(c), {
    group: t,
    lid: o,
    coins: l,
    beam: c
  };
}
function FM(i, e = "#7b4fd0", t = true) {
  let [n, s] = Fs(512, 128);
  s.font = `50px ${of}`;
  let r = Math.min(496, s.measureText(i).width + 56);
  s.fillStyle = e, s.beginPath(), s.roundRect(256 - r / 2, 8, r, 84, 30), s.fill(), s.beginPath(), s.moveTo(236, 90), s.lineTo(256, 122), s.lineTo(276, 90), s.fill(), s.fillStyle = "#fff", s.textAlign = "center", s.textBaseline = "middle", s.fillText(i, 256, 52);
  let o = new Sprite(new SpriteMat({
    map: new CanvasTex(n),
    depthTest: t
  }));
  return o.scale.set(3, 0.75, 1), o.renderOrder = 20, o;
}
function yR(i, e, t) {
  let n = (o, a = 0, l = 0) => [SPOT[o].at.x + a, SPOT[o].at.z + l],
    s = [[...n("airport", -7, 5), "magnet"], [...n("yongduam", 5, 4)], [...n("city", 7, 6)], [...n("hamdeok", -18, 7)], [...n("manjang", 6, -5)], [...n("bija", 5, 6)], [...n("hado", -9, 7)], [ei.x + 2, ei.z + 1, "cape"], [wn.x, wn.z, "wings"], [...n("seongeup", -8, 9)], [...n("ranch", 9, 7)], [...n("pyoseon", -11, -7)], [...n("gyul", 7, -7)], [...n("jeongbang", 9, -15)], [...n("jusang", 7, -7)], [...n("sanbang", 11, -13)], [...n("osulloc", 10, 10)], [...n("hyeopjae", 9, 10)], [Mo.x, Mo.z, "jetfin"], [Kt.x + 14, Kt.z + 2, "clover"], [-113, 14], [145, -60], [74, -26], [-150, 104], [86, -50], [40, -60], [-40, 70], [180, 0]],
    r = [];
  return s.forEach(([o, a, l], c) => {
    let h = null;
    e: for (let x of [false, true]) for (let m = 0; m <= 14; m += 1.5) for (let g = 0; g < (m ? 10 : 1); g++) {
      let y = g / 10 * 6.283 + c,
        v = o + Math.cos(y) * m,
        E = a + Math.sin(y) * m;
      if (t(v, E, x)) {
        h = [v, E];
        break e;
      }
    }
    if (!h) return;
    let [f, u] = h,
      d = heightAt(f, u),
      p = OM(!!l, l ? 1.25 : 1);
    p.group.position.set(f, d, u), p.group.rotation.y = c * 1.7, i.add(p.group), e.solids.push({
      x: f,
      z: u,
      r: l ? 0.8 : 0.65
    }), r.push({
      id: "L" + c,
      x: f,
      y: d + 0.3,
      z: u,
      land: true,
      gold: !!l,
      reward: l ? {
        item: l
      } : {
        coins: 30 + c * 7 % 4 * 10
      },
      open: false,
      ...p
    });
  }), r;
}
var BM = (i, e) => {
  let t = Math.sin(i * 127.1 + e * 311.7) * 43758.5453;
  return t - Math.floor(t);
};
function vR() {
  let i = new Group(),
    e = Ce(15229050, 0.5),
    t = Ce(12995174, 0.6),
    n = Ce(16777215, 0.3),
    s = Ce(1382171, 0.3),
    r = (c, h, f, u, d, p = i) => {
      let x = new Mesh(c, h);
      return x.position.set(f, u, d), p.add(x), x;
    },
    o = new Group();
  o.position.y = 1.55, i.add(o), r(new SphereGeo(0.9, 18, 14), e, 0, 0, 0, o).scale.set(1, 1.15, 1);
  for (let c of [-1, 1]) r(new SphereGeo(0.2, 10, 8), n, c * 0.34, -0.05, 0.76, o), r(new SphereGeo(0.1, 8, 6), s, c * 0.34, -0.05, 0.92, o), r(new on(0.25, 0.028, 6, 18), s, c * 0.34, -0.05, 0.9, o), r(new SphereGeo(0.13, 8, 6), Ce(16752570, 0.6), c * 0.62, -0.32, 0.6, o).scale.set(1, 0.6, 0.5);
  r(new BoxGeo(0.2, 0.03, 0.03), s, 0, -0.03, 0.96, o), r(new on(0.14, 0.03, 6, 12, Math.PI), s, 0, -0.38, 0.84, o).rotation.z = Math.PI, r(new CylGeo(0.4, 0.44, 0.2, 14), s, 0, 1, 0, o);
  let a = r(new BoxGeo(1, 0.06, 1), s, 0, 1.13, 0, o);
  a.rotation.y = 0.6, r(new SphereGeo(0.07, 6, 5), Ce(16765498, 0.4), 0.5, 0.95, 0.3, o);
  let l = [];
  for (let c = 0; c < 8; c++) {
    let h = c / 8 * Math.PI * 2 + 0.39,
      f = new Group();
    f.position.set(Math.cos(h) * 0.5, 0.85, Math.sin(h) * 0.5), f.rotation.y = -h, i.add(f);
    for (let u = 0; u < 6; u++) r(new SphereGeo(0.25 - u * 0.032, 8, 6), u % 2 ? t : e, u * 0.3, -0.14 * u + 0.018 * u * u - (u > 3 ? 0 : 0.05), 0, f);
    l.push(f);
  }
  return {
    root: i,
    update(c) {
      o.position.y = 1.55 + Math.sin(c * 1.4) * 0.08, o.rotation.z = Math.sin(c * 0.9) * 0.05, l.forEach((h, f) => {
        h.rotation.z = Math.sin(c * 1.6 + f * 0.8) * 0.16;
      });
    }
  };
}
function MR() {
  let i = makeRide("turtle"),
    e = new Group();
  i.root.scale.setScalar(1.9), i.root.position.y = 0.35, e.add(i.root);
  let t = Ce(16777215, 0.8),
    n = Ce(1382171, 0.3),
    s = (r, o, a, l, c) => {
      let h = new Mesh(r, o);
      return h.position.set(a, l, c), i.head.add(h), h;
    };
  for (let r of [-1, 1]) s(new SphereGeo(0.05, 6, 5), t, r * 0.13, 0.16, 0.16).scale.set(1.8, 0.5, 0.8), s(new on(0.07, 0.012, 6, 14), n, r * 0.12, 0.07, 0.22);
  return s(new ConeGeo(0.12, 0.34, 8), t, 0, -0.24, 0.1).rotation.x = Math.PI, s(new SphereGeo(0.1, 8, 6), t, 0, -0.1, 0.16).scale.set(1.4, 0.6, 0.8), i.head.rotation.x = -0.35, {
    root: e,
    update(r) {
      i.root.position.y = 0.35 + Math.sin(r * 1.1) * 0.06, i.head.rotation.y = Math.sin(r * 0.7) * 0.25, i.flip && i.flip.forEach((o, a) => {
        o.rotation.z = Math.sin(r * 1.3 + a) * 0.2;
      });
    }
  };
}
function ER() {
  let i = new Group(),
    e = new Group();
  i.add(e);
  let t = Ce(16756794, 0.5),
    n = Ce(16769162, 0.5),
    s = Ce(16743080, 0.6),
    r = Ce(16777215, 0.3),
    o = Ce(1382171, 0.3),
    a = (f, u, d, p, x, m = e) => {
      let g = new Mesh(f, u);
      return g.position.set(d, p, x), m.add(g), g;
    };
  [[0.5, 0, 0.34], [0.9, 0.08, 0.42], [1.3, 0.14, 0.4], [1.7, 0.1, 0.32], [2.05, 0.02, 0.27]].forEach(([f, u, d], p) => {
    a(new SphereGeo(d, 12, 10), t, 0, f, u), a(new SphereGeo(d * 0.8, 10, 8), n, 0, f, u + d * 0.35);
  }), [[0.22, 0.12, 0.26], [0.02, 0.3, 0.21], [0.02, 0.52, 0.17], [0.2, 0.6, 0.14], [0.34, 0.5, 0.11]].forEach(([f, u, d]) => a(new SphereGeo(d, 10, 8), t, 0, f, u));
  let l = new Group();
  l.position.set(0, 2.42, 0.1), e.add(l), a(new SphereGeo(0.36, 14, 12), t, 0, 0, 0, l);
  let c = a(new CylGeo(0.08, 0.12, 0.55, 10), t, 0, -0.14, 0.46, l);
  c.rotation.x = Math.PI / 2 + 0.35, a(new CylGeo(0.1, 0.1, 0.05, 10), n, 0, -0.24, 0.72, l).rotation.x = Math.PI / 2 + 0.35;
  for (let f of [-1, 1]) a(new SphereGeo(0.1, 8, 6), r, f * 0.26, 0.08, 0.2, l), a(new SphereGeo(0.05, 6, 5), o, f * 0.31, 0.08, 0.27, l);
  for (let f = 0; f < 3; f++) a(new ConeGeo(0.07, 0.24, 5), s, 0, 0.42 - f * 0.04, -0.02 - f * 0.14, l).rotation.x = -0.4 - f * 0.3;
  let h = a(new SphereGeo(0.3, 10, 8), s, 0, 1.35, -0.32);
  h.scale.set(0.12, 1, 0.8);
  for (let f of [-1, 1]) {
    let u = a(new ConeGeo(0.11, 0.2, 6), Ce(15217482, 0.5), f * 0.12, 2.06, 0.32);
    u.rotation.z = f * Math.PI / 2;
  }
  return {
    root: i,
    update(f) {
      e.position.y = 0.5 + Math.sin(f * 1.5) * 0.12, e.rotation.z = Math.sin(f * 0.8) * 0.06, h.rotation.y = Math.sin(f * 9) * 0.5, l.rotation.x = Math.sin(f * 1.1) * 0.08;
    }
  };
}
function _R(i, e, t) {
  let n = [10, 0],
    s = [{
      id: "octo",
      seed: [56, -100],
      phase: 0.3,
      name: "함덕 바닷속 동굴",
      icon: "🐙",
      guard: "문어 박사",
      subject: "과학",
      reward: "dragon",
      make: vR
    }, {
      id: "turtle",
      seed: [7, 90],
      phase: 2.1,
      name: "정방 바닷속 동굴",
      icon: "🐢",
      guard: "거북 할아버지",
      subject: "사회",
      reward: "whale",
      make: MR
    }, {
      id: "horse",
      seed: [155, 41],
      phase: 4,
      name: "표선 바닷속 동굴",
      icon: "🦄",
      guard: "해마 선생님",
      subject: "국어",
      reward: "hoverboard",
      make: ER
    }],
    [r, o] = Fs(256, 256);
  {
    let g = o.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#16224a"), g.addColorStop(0.5, "#1c1a48"), g.addColorStop(1, "#101a38"), o.fillStyle = g, o.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 260; y++) o.fillStyle = `rgba(${10 + Math.random() * 40},${20 + Math.random() * 40},${50 + Math.random() * 60},${0.25 + Math.random() * 0.35})`, o.beginPath(), o.ellipse(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 18, 3 + Math.random() * 10, Math.random() * 3, 0, 7), o.fill();
    for (let y = 0; y < 46; y++) {
      let v = Math.random() * 256,
        E = Math.random() * 256,
        _ = 2 + Math.random() * 6,
        w = ["127,245,255", "181,140,255", "157,255,154", "255,150,220"][y % 4],
        M = o.createRadialGradient(v, E, 0, v, E, _ * 2.4);
      M.addColorStop(0, `rgba(${w},0.95)`), M.addColorStop(1, `rgba(${w},0)`), o.fillStyle = M, o.fillRect(v - _ * 3, E - _ * 3, _ * 6, _ * 6);
    }
  }
  let a = new BasicMat({
      map: Rc(r),
      side: On
    }),
    l = new StdMat({
      color: 3816260,
      roughness: 0.95,
      flatShading: true
    }),
    [c, h] = Fs(64, 64);
  {
    let g = h.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, "rgba(255,255,255,1)"), g.addColorStop(0.3, "rgba(160,245,255,.8)"), g.addColorStop(1, "rgba(120,220,255,0)"), h.fillStyle = g, h.fillRect(0, 0, 64, 64);
  }
  let f = new CanvasTex(c),
    u = new Lt(),
    d = new Color(),
    p = new Vec3(0, 1, 0),
    x = new Vec3(),
    m = [];
  for (let g of s) {
    let E = null;
    for (let [V, Q$] of [g.seed, g.seed2].filter(Boolean)) {
      let te = Math.hypot(V - n[0], Q$ - n[1]),
        B = (V - n[0]) / te,
        W = (Q$ - n[1]) / te,
        J = null;
      for (let ce = 20; ce < 120; ce += 2) {
        let Me = V + B * ce,
          K = Q$ + W * ce,
          X = heightAt(Me, K);
        if (X < -16.5 && Math.abs(heightAt(Me + B * 8, K + W * 8) - X) < 0.6) {
          J = [Me + B * 5, K + W * 5];
          break;
        }
      }
      if (!J) continue;
      let ee = Math.atan2(B, W);
      for (let ce of [0, 0.8, -0.8, 1.4, -1.4, 2, -2]) {
        let Me = [],
          K = J[0],
          X = J[1],
          Te = true;
        for (let oe = 0; oe <= 54; oe++) {
          let z = oe * 1.5,
            xe = ee + ce * Math.min(1, z / 12) + Math.sin(z * 0.11 + g.phase) * 0.85 + Math.sin(z * 0.05 + g.phase * 2) * 0.45,
            Se = Math.cos(xe),
            Ge = -Math.sin(xe),
            ue = heightAt(K, X);
          if (ue > -16 || heightAt(K + Se * 8, X + Ge * 8) > -15.5 || heightAt(K - Se * 8, X - Ge * 8) > -15.5 || Math.hypot(K - n[0], X - n[1]) > 288) {
            Te = false;
            break;
          }
          Me.push({
            x: K,
            z: X,
            y: ue,
            s: z
          }), K += Math.sin(xe) * 1.5, X += Math.cos(xe) * 1.5;
        }
        if (Te) {
          E = Me;
          break;
        }
      }
      if (E) break;
    }
    if (!E) continue;
    let _ = E[54].s;
    E.forEach((V, Q$) => {
      let te = E[Math.max(0, Q$ - 1)],
        B = E[Math.min(54, Q$ + 1)],
        W = Math.hypot(B.x - te.x, B.z - te.z);
      V.tx = (B.x - te.x) / W, V.tz = (B.z - te.z) / W;
      let J = 3.5 + 0.4 * Math.sin(V.s * 0.4);
      V.s < 5 && (J += 1.3 * (1 - V.s / 5)), J += 2 * Math.exp(-(((V.s - _ * 0.5) / 4.5) ** 2));
      let ee = mn.smoothstep(V.s, _ - 13, _ - 6);
      J += (6.2 - J) * ee, V.R = J, V.H = Math.min(6.8, J * 1.12);
    });
    let w = 12,
      M = E.map(V => ({
        ...V,
        k: 1
      })),
      S = E[54];
    for (let V of [0.45, 0.75, 0.93, 1]) M.push({
      ...S,
      x: S.x + S.tx * S.R * V,
      z: S.z + S.tz * S.R * V,
      k: Math.sqrt(1 - V * V) + 1e-3,
      s: S.s + S.R * V
    });
    let I = [],
      P = [],
      H = [],
      $$ = (V, Q$, te) => {
        let B = -0.55 + (Math.PI + 1.1) * te / w,
          W = (1 + 0.2 * BM(Q$ * 7.1 + te, g.phase)) * V.k;
        return [V.x + V.tz * Math.cos(B) * V.R * W, V.y + Math.sin(B) * V.H * W, V.z - V.tx * Math.cos(B) * V.R * W];
      };
    M.forEach((V, Q$) => {
      for (let te = 0; te <= w; te++) I.push(...$$(V, Q$, te)), P.push(te / w * 3, V.s / 7);
    });
    for (let V = 0; V < M.length - 1; V++) for (let Q$ = 0; Q$ < w; Q$++) {
      let te = V * (w + 1) + Q$,
        B = te + w + 1;
      H.push(te, B + 1, B, te, te + 1, B + 1);
    }
    let N = new lt();
    N.setAttribute("position", new He(I, 3)), N.setAttribute("uv", new He(P, 2)), N.setIndex(H), N.computeVertexNormals();
    let b = new Group();
    i.add(b);
    let R = new Mesh(N, a),
      F = new Mesh(N, l);
    R.frustumCulled = F.frustumCulled = false, F.receiveShadow = true, b.add(R, F);
    let U = rng(Math.round(g.phase * 1e3) + 5);
    {
      let V = e ? 70 : 150,
        Q$ = new ConeGeo(0.16, 0.85, 5);
      Q$.translate(0, 0.42, 0);
      let te = new pi(Q$, new BasicMat(), V);
      te.frustumCulled = false, b.add(te);
      let B = [8386047, 11898111, 10354586, 16750300, 16769658];
      for (let W = 0; W < V; W += 3) {
        let J = 2 + Math.floor(U() * (M.length - 6)),
          ee = 1 + Math.floor(U() * (w - 1)),
          ce = M[J],
          Me = $$(ce, J, ee),
          K = B[Math.floor(U() * B.length)];
        for (let X = 0; X < 3 && W + X < V; X++) x.set(ce.x - Me[0], ce.y + ce.H * 0.35 - Me[1], ce.z - Me[2]).normalize(), x.x += (U() - 0.5) * 0.7, x.y += (U() - 0.5) * 0.7, x.z += (U() - 0.5) * 0.7, x.normalize(), u.position.set(Me[0] + (U() - 0.5) * 0.4, Me[1] + (U() - 0.5) * 0.4, Me[2] + (U() - 0.5) * 0.4), u.quaternion.setFromUnitVectors(p, x), u.scale.setScalar(0.6 + U() * 1.3), u.updateMatrix(), te.setMatrixAt(W + X, u.matrix), te.setColorAt(W + X, d.setHex(K));
      }
      te.instanceColor.needsUpdate = true;
    }
    {
      let V = e ? 16 : 34,
        Q$ = new ConeGeo(0.22, 1.2, 5);
      Q$.rotateX(Math.PI), Q$.translate(0, -0.6, 0);
      let te = new pi(Q$, Ce(2763832, 0.95, {
        flatShading: true
      }), V);
      te.frustumCulled = false, b.add(te);
      for (let B = 0; B < V; B++) {
        let W = 3 + Math.floor(U() * (M.length - 8)),
          J = 4 + Math.floor(U() * 5),
          ee = $$(M[W], W, J);
        u.position.set(ee[0], ee[1] + 0.1, ee[2]), u.rotation.set(0, U() * 6, 0), u.scale.set(0.7 + U(), 0.6 + U() * 1.4, 0.7 + U()), u.updateMatrix(), te.setMatrixAt(B, u.matrix);
      }
    }
    {
      let V = e ? 40 : 90,
        Q$ = new SphereGeo(0.2, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2),
        te = new pi(Q$, new BasicMat(), V);
      te.frustumCulled = false, b.add(te);
      for (let B = 0; B < V; B++) {
        let W = E[1 + Math.floor(U() * 53)],
          J = (U() - 0.5) * 2 * (W.R - 0.7),
          ee = W.x + W.tz * J,
          ce = W.z - W.tx * J;
        u.position.set(ee, heightAt(ee, ce) + 0.02, ce), u.rotation.set(0, 0, 0), u.scale.set(0.5 + U() * 1.2, 0.5 + U() * 1.5, 0.5 + U() * 1.2), u.updateMatrix(), te.setMatrixAt(B, u.matrix), te.setColorAt(B, d.setHex([16750300, 10354586, 8386047, 16769658][B % 4]));
      }
      te.instanceColor.needsUpdate = true;
    }
    let ne = (() => {
        let V = e ? 90 : 220,
          Q$ = new Float32Array(V * 3);
        for (let W = 0; W < V; W++) {
          let J = E[Math.floor(U() * 55)],
            ee = (U() - 0.5) * 1.6 * J.R;
          Q$[W * 3] = J.x + J.tz * ee, Q$[W * 3 + 1] = J.y + 0.4 + U() * J.H * 0.75, Q$[W * 3 + 2] = J.z - J.tx * ee;
        }
        let te = new lt();
        te.setAttribute("position", new Gt(Q$, 3));
        let B = new ro(te, new Pr({
          map: f,
          size: 0.3,
          transparent: true,
          depthWrite: false,
          blending: ys
        }));
        return B.frustumCulled = false, b.add(B), B;
      })(),
      q = E[0];
    for (let V = 0; V <= 10; V++) {
      let Q$ = -0.2 + (Math.PI + 0.4) * V / 10,
        te = new Mesh(new Zi(0.9 + BM(V, g.phase) * 0.7, 0), l);
      if (te.position.set(q.x + q.tz * Math.cos(Q$) * q.R * 1.2 - q.tx * 0.6, q.y + Math.sin(Q$) * q.H * 1.2, q.z - q.tx * Math.cos(Q$) * q.R * 1.2 - q.tz * 0.6), te.rotation.set(V, V * 2, V * 3), b.add(te), V % 2 === 0) {
        let B = new Mesh(new ms(0.3), new BasicMat({
          color: [8386047, 11898111, 16750300][V % 3]
        }));
        B.position.copy(te.position), B.position.x -= q.tx * 1, B.position.z -= q.tz * 1, B.scale.y = 1.8, b.add(B);
      }
    }
    let j = FM(`🕳 ${g.name}`, "#3a2f8a");
    j.scale.set(6, 1.5, 1), j.position.set(q.x - q.tx * 1.5, q.y + q.H * 1.25 + 1.6, q.z - q.tz * 1.5), b.add(j);
    let ae = {
        x: q.x - q.tx * 3,
        y: q.y + 1.5,
        z: q.z - q.tz * 3
      },
      Ie = new Mesh(new CylGeo(0.7, 1.4, -q.y, 12, 1, true), new BasicMat({
        color: 11898111,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        side: Ct,
        blending: ys
      }));
    Ie.position.set(ae.x, q.y / 2, ae.z), i.add(Ie);
    let _e = new Group();
    {
      let V = new Mesh(new SphereGeo(0.7, 14, 10), Ce(9067232, 0.5));
      V.scale.y = 0.8, _e.add(V);
      let Q$ = new Mesh(new CylGeo(0.71, 0.71, 0.2, 14), Ce(16777215, 0.5));
      _e.add(Q$);
      let te = new Mesh(new CylGeo(0.05, 0.05, 3, 6), Ce(16777215, 0.5));
      te.position.y = 1.7, _e.add(te);
      let B = signBoard(["🕳 바닷속 동굴", "여기서 잠수!"], 2.2, 1.1, "#3a2f8a");
      B.material = new BasicMat({
        map: B.material.map,
        side: Ct
      }), B.position.set(1.15, 2.6, 0), _e.add(B), _e.position.set(ae.x, 0, ae.z), i.add(_e);
    }
    {
      let V = E[Math.round(27)],
        Q$ = Ri([new ConeGeo(0.22, 0.42, 8), new SphereGeo(0.2, 8, 6).translate(0, -0.2, 0)]);
      Q$.rotateZ(1.1);
      let te = new StdMat({
        color: 16771528,
        roughness: 0.4,
        emissive: new Color(0.5, 0.4, 0.15)
      });
      for (let B = 0; B < 4; B++) {
        let W = B * 1.6,
          J = V.x + Math.cos(W) * 2.6,
          ee = V.z + Math.sin(W) * 2.6,
          ce = heightAt(J, ee) + 0.25,
          Me = new Mesh(Q$, te);
        Me.position.set(J, ce, ee), b.add(Me), t.pickups.push({
          x: J,
          y: ce,
          z: ee,
          mesh: Me,
          back: 0
        });
      }
    }
    let T = E[51],
      k = g.make();
    k.root.scale.setScalar(1.25), k.root.position.set(T.x, T.y, T.z), k.root.rotation.y = Math.atan2(-T.tx, -T.tz), b.add(k.root);
    let G = FM(`${g.icon} ${g.guard} · ${g.subject === "국어" ? "높임말" : g.subject} 퀴즈`);
    G.scale.set(4.6, 1.15, 1), G.position.set(T.x, T.y + 4.6, T.z), b.add(G);
    let ie = OM(true, 1.7);
    ie.beam.visible = false;
    let Y = E[53];
    ie.group.position.set(Y.x + Y.tz * 3, Y.y, Y.z - Y.tx * 3), ie.group.rotation.y = Math.atan2(-Y.tx - Y.tz * 0.6, -Y.tz + Y.tx * 0.6), b.add(ie.group);
    for (let V = 0; V < 7; V++) {
      let Q$ = V / 7 * 6.283,
        te = new Mesh(new ms(0.28), new BasicMat({
          color: [8386047, 11898111, 16750300, 16769658][V % 4]
        }));
      te.position.set(T.x + Math.cos(Q$) * 4.6, T.y + 0.5, T.z + Math.sin(Q$) * 4.6), te.scale.y = 2, b.add(te);
    }
    let re = {
        x: E[0].tx,
        z: E[0].tz
      },
      de = {
        ...g,
        pts: E,
        total: _,
        group: b,
        mouth: ae,
        guardPos: {
          x: T.x,
          y: T.y + 1.2,
          z: T.z
        },
        chest: ie,
        buoy: _e,
        beam: Ie,
        dots: ne,
        guardObj: k,
        tag: G,
        cx: E[Math.round(54 / 2)].x,
        cz: E[Math.round(54 / 2)].z,
        near(V, Q$) {
          let te = 0,
            B = 0,
            W = 1e9,
            J = 0,
            ee = 0;
          for (let X = 0; X < 54; X++) {
            let Te = E[X],
              oe = E[X + 1],
              z = oe.x - Te.x,
              xe = oe.z - Te.z,
              Se = ((V - Te.x) * z + (Q$ - Te.z) * xe) / (z * z + xe * xe);
            Se = Se < 0 ? 0 : Se > 1 ? 1 : Se;
            let Ge = Te.x + z * Se,
              ue = Te.z + xe * Se,
              Xe = Math.hypot(V - Ge, Q$ - ue);
            Xe < W && (W = Xe, te = X, B = Se, J = Ge, ee = ue);
          }
          let ce = E[te],
            Me = E[te + 1],
            K = (X, Te) => X + (Te - X) * B;
          return {
            d: W,
            cx: J,
            cz: ee,
            s: K(ce.s, Me.s),
            R: K(ce.R, Me.R),
            H: K(ce.H, Me.H),
            fy: K(ce.y, Me.y),
            along: (V - E[0].x) * re.x + (Q$ - E[0].z) * re.z
          };
        },
        top(V) {
          return V.fy + V.H * Math.sqrt(Math.max(0, 1 - (V.d / V.R) ** 2));
        },
        clamp(V, Q$, te) {
          let B = Math.max(0.3, Q$.R - te);
          if (Q$.d > B) {
            let J = B / Q$.d;
            V.x = Q$.cx + (V.x - Q$.cx) * J, V.z = Q$.cz + (V.z - Q$.cz) * J, Q$.d = B;
          }
          let W = this.top(Q$) - te;
          V.y > W && (V.y = Math.max(W, Q$.fy + 0.3));
        }
      };
    m.push(de);
  }
  return m;
}
function SR() {
  let [i, e] = Fs(128, 128);
  return e.fillStyle = "#ffffff", e.beginPath(), e.arc(64, 56, 46, 0, 7), e.fill(), e.strokeStyle = "#ff8a1a", e.lineWidth = 8, e.stroke(), e.fillStyle = "#ffffff", e.beginPath(), e.moveTo(46, 94), e.lineTo(64, 124), e.lineTo(82, 94), e.fill(), e.font = "60px sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText("🚪", 64, 58), new CanvasTex(i);
}
function createExtras(i, e, t, n, s = {}) {
  let r = {
      value: 0
    },
    o = dR(i, e),
    a = pR(i, n, r),
    l = mR(i, t, n),
    c = gR(i),
    h = xR(i),
    f = _R(i, n, a),
    u = yR(i, e, s.free || (() => true));
  for (let y of a.chests) y.reward = {
    coins: 40
  };
  let d = [...a.chests, ...u],
    p = SR(),
    x = e.doors.map(y => {
      let v = o.find(w => w.id === y.room),
        E = y.y ?? heightAt(y.x, y.z),
        _ = new Sprite(new SpriteMat({
          map: p,
          depthTest: true
        }));
      return _.scale.setScalar(1.15), _.position.set(y.x, E + 2.7, y.z), i.add(_), {
        ...y,
        y: E,
        room: v,
        sprite: _
      };
    }).filter(y => y.room),
    m = (y, v, E) => (v > ROOM_Y - 5 ? o.find(_ => Math.abs(y - _.cx) < _.w / 2 + 2 && Math.abs(E - _.cz) < _.d / 2 + 2) : null) || null,
    g = null;
  return {
    rooms: o,
    doors: x,
    sea: a,
    water: l,
    teacher: c,
    ripples: h,
    roomAt: m,
    caves: f,
    chests: d,
    get room() {
      return g;
    },
    clamp(y) {
      let v = m(y.x, y.y ?? 0, y.z);
      return v ? (y.x = Math.max(v.cx - v.w / 2 + 0.45, Math.min(v.cx + v.w / 2 - 0.45, y.x)), y.z = Math.max(v.cz - v.d / 2 + 0.45, Math.min(v.cz + v.d / 2 - 0.45, y.z)), true) : false;
    },
    update(y, v, E, _, w, M, S, I) {
      r.value = v, g = _ ? m(_.x, _.y, _.z) : null;
      for (let H of o) if (H.group.visible = H === g, H === g) for (let $$ of H.movers) $$(v);
      if (g || (a.update(y, v, E, w, _, M), l.update(y, v, _ ? _.x : 0, _ ? _.z : 0, S), c.update(y, _, I)), h.update(y), !g) {
        for (let H of f) {
          let $$ = Math.abs(H.cx - E.x) > 150 || Math.abs(H.cz - E.z) > 150;
          H.group.visible = H.buoy.visible = H.beam.visible = !$$, !$$ && (H.guardObj.update(v), H.dots.material.opacity = 0.65 + Math.sin(v * 2.2) * 0.3, H.dots.position.y = Math.sin(v * 0.6) * 0.15, H.buoy.position.y = waveHeight(H.mouth.x, H.mouth.z, v, 18) + 0.1, H.buoy.rotation.z = Math.sin(v * 1.2) * 0.07, H.beam.material.opacity = 0.16 + Math.sin(v * 2) * 0.06);
        }
        for (let H of u) {
          let $$ = Math.abs(H.x - E.x) > 120 || Math.abs(H.z - E.z) > 120;
          H.group.visible = !$$, !$$ && !H.open && (H.beam.material.opacity = (H.gold ? 0.26 : 0.17) + Math.sin(v * 2.5 + H.x) * 0.07);
        }
      }
      let P = Math.sin(v * 2.4) * 0.12;
      for (let H of x) {
        let $$ = !_ || Math.abs(H.x - _.x) > 70 || Math.abs(H.z - _.z) > 70;
        H.sprite.visible = !$$ && !g, $$ || (H.sprite.position.y = H.y + 2.7 + P);
      }
    }
  };
}