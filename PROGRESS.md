# PROGRESS

가장 최근이 맨 위. 세션 끝에 오늘 절을 추가한다.

---

## 2026-12-30 — 3D 게임 열 개 추가: 사이트와 Pogl에 열 개 모두 공개

| 게임 | Pogl | just1game.com | 커밋 |
|---|---|---|---|
| 제설차 기사 / Mountain Snowplow | game-6s3hap (`5c2b2ae5-21f3-45db-b61c-a76bda49aebf`) | mountain-snowplow | d05925b |
| 야시장 포장마차 / Night Market Kitchen | game-8u5hnp (`3bdc706a-51ff-49a6-bd69-c98157240ada`) | night-market-kitchen | 17bad12 |
| 산골 열차 기관사 / Mountain Train Driver | game-gwt876 (`04ed4f45-8749-4d37-abce-fb9b2caaf6b7`) | mountain-train-driver | 00659fe |
| 열기구 조종사 / Sunrise Balloon Pilot | game-725s7w (`3bc1dd9d-5239-4312-913d-6c08f98f21f5`) | sunrise-balloon-pilot | 9aec521 |
| 산골 대장간 / Village Blacksmith | game-sduzkk (`8acaef89-045a-4b2e-8ea4-9669d2cbc3ba`) | village-blacksmith | 995e1e8 |
| 공룡 화석 발굴단 / Dinosaur Fossil Dig | game-bt5dnw (`aadd2add-a792-4538-a414-ffaeec938bf0`) | dinosaur-fossil-dig | a6be80c |
| 소방차 출동 / Ladder Truck Rescue | game-29ncxf (`d405a770-dda3-4240-89b4-81031897c231`) | ladder-truck-rescue | 6da04cb |
| 도예 공방 / Moon Jar Potter | game-tpjejh (`68214c12-44ee-4c49-8328-e2632e553f83`, version 2) | moon-jar-potter | e50e308, 9cebe08 |
| 암벽 등반가 / Granite Wall Climber | game-qhjare (`d6cbf502-3b0c-4bc8-b9f4-27343e2b5ca8`) | granite-wall-climber | a22a877 |
| 목장 양치기 개 / Hilltop Sheepdog | game-ak5yun (`8eb5d50b-0d36-4b18-bff3-2388f406a31f`) | hilltop-sheepdog | 93b4b49 |

- 보류됐던 넷: 넷이 "컴퓨터 1440×900 화면을 53초 안에 확인하지 못함"으로 보류됐고, Jayden의 허락("다시 보내")으로 고치지 않고 다시 보냈다. 소방차와 암벽은 통과해 공개했고, 도예와 양치기 개는 같은 이유로 또 보류됐다. 둘은 고친 뒤 12-31에 Jayden의 허락("보내고 공개해")으로 다시 보내 통과하고 공개했다.
- 시간 초과의 원인으로 보이는 것(고친 뒤 시간 초과는 사라졌다): 그래픽 장치가 없는 환경 흉내(swiftshader, CPU 4배 느림)에서 가장 긴 멈춤이 도예 3.7초, 양치기 개 8.8초였다. 첫 화면에서 셰이더를 한꺼번에 준비하기 때문이다. 그런 환경에서만 해상도를 낮추고 재질을 한 프레임에 하나씩 준비하게 고쳐 도예 0.5초, 양치기 개 2.6초로 줄였다. 고친 판은 `~/projects/pogl-ports/{potter,sheepdog}/`에 있고 이전 판은 `*-src/old/before-slow/`에 있다. 재는 도구: `pogl-ports/balloon-src/stall.mjs <폴더> <포트>`. 사이트 판은 고치지 않았다.
- 다시 보내며 나온 문제 둘: ① 도예 version 1은 통과했지만 그림이 화면 왼쪽 아래에만 나왔다. 느린 환경용 준비가 viewport를 `innerWidth`로 되돌렸는데 Pogl은 렌더러를 실제 픽셀 크기로 잡는다. `renderer.getSize()`로 되돌리게 고쳤다. **version 1로 되돌리지 않는다.** 검사를 통과해도 스크린샷을 꼭 본다. ② 양치기 개는 CSS 안 SVG data URI의 `url(%23f)`를 Pogl이 파일로 요청해 404로 반려됐다. 질감을 webp data URI로 구워 넣었다(이전 CSS는 `sheepdog-src/old/before-fuzz/`).
- 확인(Playwright, Mac GPU): Pogl 공개 페이지 열 개 모두 세 가지 화면 크기에서 시작까지 오류 0. 사이트 열 페이지 모두 200. `npm test` 251개 통과.
- 고친 것: 열기구는 `this.audio.level` 없음으로 반려돼 대체값을 넣었다. 화석은 소리 id의 하이픈 때문에 반려돼 밑줄로 바꿨다. 도예는 "More Games" 추천 한도(12)에 걸려 태그를 Craft로 바꿨다.
- Pogl에 올릴 때: 큰 파일은 경로로 기억된다. 반려 뒤에 고친 파일도 같은 경로면 옛 파일이 쓰인다. 처음 받은 업로드 주소(2시간 유효)에 다시 PUT하거나 내용을 직접 보낸다. manifest의 id와 파일 이름에는 하이픈을 쓰지 않는다.
- 남은 경고(막지는 않음): 화석은 느린 폰 흉내에서 60초에 멈춤 4번(가장 긴 것 1.6초), 검사기의 세로 폰에서 그림이 191×413으로 흐려짐. 열차는 첫 장면 전 소리 4.1MB, 360×640에서 화면 요소가 46%를 덮음.
- 자동 플레이로 잰 화석의 길이는 약 23분(목표 25분에 못 미침).
- 원본: `~/projects/pogl-ports/{snowplow,kitchen,fire,potter,train,climber,balloon,smith,sheepdog,fossil}/`와 각 `-src/`.
- 확인 못 함: 실제 폰의 속도와 조작, 소리, 로그인 상태의 Pogl 저장, Studio의 imported/Remix 설정.

---

## 2026-12-28 — 3D 게임 다섯 개 추가: Pogl과 just1game.com 둘 다

| 게임 | Pogl | just1game.com | 커밋 |
|---|---|---|---|
| 해녀 물질 / Haenyeo: One Breath Dive | game-xfnew4 (`5dac96cd-5838-4d7a-a55d-24c45985aa27`) | haenyeo-diver | 9da3fc7 |
| 굴착기 기사 / Village Excavator | game-sgcymz (`535d2a68-c26c-42ea-90a3-a9e46ff2a2c0`) | village-excavator | 4c5a1aa |
| 산동네 집배원 / Hillside Mail Carrier | game-97zvwj (`f6fcaa1d-b685-4636-acd5-c7b334f3a554`) | hillside-mail-carrier | 93460e7 |
| 건물 철거 기사 / Demolition Crew | game-29779a (`06b605b2-68e9-4b5b-9750-d9bd1df10fc6`, version 2) | demolition-crew | 2c74cca, 775937f |
| 대게잡이 선장 / Snow Crab Boat | game-uz68kq (`29dc6c97-60a9-4267-8e2f-aaa5e07b6743`) | snow-crab-boat | ee02526 |

- Pogl 주소는 `https://pogl.com/ko/@vinciabum/<game-…>`, 사이트 주소는 `https://just1game.com/games/<slug>/`.
- `tools/mechanics.js`에 input 값 `hold-in-rhythm`을 더했다(Jayden 승인). Snow Crab Boat가 haenyeo-diver와 네 축이 모두 같게 나왔는데, 실제 조작(파도가 내려갈 때만 줄을 감는다)에 맞는 값이 없었다. 중복 판정 규칙은 그대로다.
- 확인(Playwright, Mac GPU): 공개된 열 페이지 모두 세 가지 화면 크기에서 시작까지 오류 0. 로컬 자동 플레이로 의뢰를 끝까지 통과.
- `npm test` 251개 통과. `npm run verify`는 다섯 게임 모두 **불합격**: 검사 브라우저가 CPU로 그려 2.1~10.2fps(기준 50)다. `--use-angle=metal` 사본은 약 120fps로 넷이 통과했고, Hillside Mail Carrier는 "반응 없음"으로 불합격이다(검사기가 키를 짧게 누르기만 한다). 실제 터치·마우스 조작으로는 첫날을 끝냈다.
- 고친 것: 철거 게임의 안내 상자가 가로 폰 화면을 덮던 문제. 두 곳 모두 고친 판이 올라가 있다.
- 남은 경고(Pogl 철거, 막지는 않음): `star` 소리 없음(`star1`~`star3`을 번호로 부르는 것으로 보임), 키보드 조작을 검사기가 구분하지 못함, 셰이더 코드를 문구로 봄.
- 원본: `~/projects/pogl-ports/{haenyeo,excavator,mail,demolition,crab-boat}/`와 각 `-src/`(영어판은 `web/build.mjs`가 `play/`에 쓴다).
- 확인 못 함: 실제 폰의 속도와 조작, 소리, 로그인 상태의 Pogl 저장, Studio의 imported/Remix 설정.

---

## 2026-12-27 — "고압세척 기사" / Pressure Wash Alley, Pogl과 just1game.com에 공개

- 1인칭 3D 고압세척. 배달 스쿠터부터 대왕문어까지 3개 구역 의뢰 12건, 이후 매일 바뀌는 의뢰. 노즐 4종, 거품, 남은 때 찾기, 숨은 도장, 비둘기, 되감기 영상, 별점, 장비 강화 8종.
- Pogl version 1 공개: https://pogl.com/ko/@vinciabum/game-np9bpd (gameId `0f02d776-8854-443e-a7ce-b3343819216a`). 공개 요청은 시간 초과로 끊겼지만 실제로는 처리됐다. 다시 보내기 전에 `list_games`로 상태를 본다.
- 사이트: https://just1game.com/games/pressure-wash-alley/ (커밋 c9cd8f7). 3D 게임이 셋이 되어 `build.js`와 README의 문구를 고쳤다. 게이트는 그대로다.
- 확인(Playwright, Mac GPU): 두 공개 페이지 모두 세 가지 화면 크기에서 첫 의뢰 시작까지 오류 0. 사이트의 게임 파일을 바로 열면 시작 버튼까지 0.44~0.97초. 로컬 자동 플레이로 12건 전부 완료, 터치와 마우스 조작, 이어하기, 일일 의뢰 확인.
- `npm test` 251개 통과. `npm run verify`는 **불합격**(9.5fps, 기준 50): 검사 브라우저가 CPU로 그려서다. `--use-angle=metal` 사본은 119.9fps로 통과.
- 남은 경고(Pogl, 막지는 않음): 시작 뒤 셰이더 1개를 새로 만든다. "걷기·높이" 글자가 자기 칸보다 넓다(화면에서 잘리지는 않음). `ding` 소리가 없다는 경고는 오탐이다(`ding1`~`ding4`를 번호로 부른다).
- 원본: `~/projects/pogl-ports/wash/`, `wash-src/`(영어판은 `web/build.mjs`가 `play/`에 쓴다).
- 확인 못 함: 실제 폰의 속도와 조작, 소리, 로그인 상태의 Pogl 저장, Studio의 imported/Remix 설정.

---

## 2026-12-26 — "타워크레인 기사" / Tower Crane Operator, Pogl과 just1game.com에 공개

- 운전실 1인칭 3D. 레버 두 개로 흔들리는 짐을 옮겨 현장 3곳, 근무 12일, 이후 자유 근무. 장비 7종, 등급.
- Pogl version 1 공개: https://pogl.com/ko/@vinciabum/game-6mqywh (gameId `718b3072-e39a-4014-a319-721e28e64d48`). 첫 검사는 `reportStage`에 허용되지 않은 단계 이름을 넘겨 반려됐다. 쓸 수 있는 값은 loading, assets, graphics, room, playing 뿐이다.
- 사이트: https://just1game.com/games/tower-crane-operator/ (커밋 614d1bf). 3D 게임이 둘이 되어 홈·소개·크레딧·README의 "예외는 하나" 문구와 Night Shift Rules 설명 한 줄을 고쳤다.
- 확인(Playwright, Mac GPU): 두 공개 페이지 모두 세 가지 화면 크기에서 첫 근무까지 오류 0. 사이트의 게임 파일을 바로 열면 시작 버튼까지 0.32~0.44초. 로컬 자동 플레이로 12일 전부 통과. 하트를 다 잃으면 다시 하기, 장비 구매(흔들림 억제기)와 다음 근무 유지도 확인.
- `npm test` 251개 통과. `npm run verify`는 **불합격**(5.9fps, 기준 50): 검사 브라우저가 CPU로 그려서다. `--use-angle=metal` 사본은 120fps로 통과. 게이트는 고치지 않았다.
- 남은 경고(Pogl, 막지는 않음): 플레이 준비 신호 뒤 셰이더 2개를 새로 만든다. 레버 이름표가 자기 칸보다 넓다.
- 원본: `~/projects/pogl-ports/tower-crane/`, `tower-crane-src/`(영어판은 `web/build.mjs`가 `play/`에 쓴다).
- 확인 못 함: 실제 폰의 속도와 조작, 소리, 로그인 상태의 Pogl 저장, Studio의 imported/Remix 설정.
- 배포 설정(커밋 f2b2086): 저장소 전체 대신 방문자에게 필요한 파일만 올린다. 새 최상위 페이지를 만들면 `deploy.yml`의 복사 목록에 더한다.

---

## 2026-12-25 (5) — just1game.com: "Night Shift Rules" 배포, Pogl 첫 화면 단축

- https://just1game.com/games/night-shift-rules/ 배포(커밋 b622131). Pogl "새벽 편의점 근무수칙"의 영어판. 처음으로 three.js(MIT)와 모델·그림·소리 파일을 쓰는 게임이라 홈·소개·문의·크레딧·README 문구를 고쳤다.
- 실제 사이트 확인(Playwright, Mac GPU): 390×844·390×664·1280×900에서 근무 시작까지 오류 0. 게임 파일을 바로 열면 시작 버튼까지 0.50~0.55초.
- 게임 틀 폭이 300px 미만이면(대부분의 폰, 낮은 창) "Play full screen"을 띄워 `/play/` 페이지로 연다.
- `npm run verify`는 **불합격**: 20.8fps(기준 50). 검사 브라우저가 SwiftShader(CPU)로 그려서다. `--use-angle=metal`을 준 사본으로는 120fps, 게이트 1·2 통과. 게이트는 고치지 않았다. `__GAME__` 계약이 없어 legacy 모드.
- 원본은 `~/projects/pogl-ports/night-store-src/web/`(`node build.mjs`가 `play/`에 쓴다).
- Pogl은 version 4: 시작 버튼까지 5.50초 → 3.68 / 1.69 / 1.60초.
- 확인 못 함: 실제 폰의 속도와 조작, 소리.

---

## 2026-12-25 (4) — Pogl: "새벽 편의점 근무수칙" 공개

- version 3 공개. 주소: https://pogl.com/ko/@vinciabum/game-v4dc7x
- 공개 페이지에서 게스트로 확인: 앱 브라우저(375×812)에서 첫 출근 → 수칙 → 근무 시작 → 매장 화면까지 진행, 175초 동안 새로고침 없음. Playwright(Mac GPU)로 세로·가로 첫 화면과 조작, 프레임 중앙값 8.3ms.
- 주의: Playwright 등 headless 브라우저로 Pogl 공개 페이지를 열면 약 16초마다 게임이 새로고침된다. Pogl이 자동화 브라우저에는 게스트 접속을 만들지 않아서이며 Duck Line도 같다. 게임 버그로 오인하지 말 것. 긴 플레이 시험은 로컬에서 한다.
- 확인 못 함: 실제 휴대폰(이 Mac에는 Xcode가 없어 시뮬레이터도 불가), 소리, 로그인 상태의 저장, Studio의 imported/Remix 설정.

## 2026-12-25 (3) — Pogl: "새벽 편의점 근무수칙" 확장, version 3 비공개

- 5밤에서 **10밤 + 결말 3개**로 넓혔다. 이후 연장 근무는 조건 5가지가 돌아간다. 전임자의 쪽지 10장, 단골 이야기, 택배·발주, 밤별 등급, 장비 10종, 수첩, 지난 밤 다시 하기를 넣었다.
- gameId `71c0deaf-4de1-4ab5-b240-65dc76cc6e4a`, Pogl 검사 오류·경고 0. 상태 `ready`(공개 안 함). 설계는 `~/projects/pogl-ports/night-store-src/DESIGN.md`의 "넓히기" 절, 이전 코드는 같은 폴더 `v2-backup/`.
- 로컬 자동 플레이(375×812): 1~15밤 전부 경고 0으로 통과, 결말 3개 도달, 규칙을 어기면 해고, version 2 저장도 이어진다. 가로 812×375는 6·10밤 통과.
- 마지막 수정(이름 하나, 안내 문구 위치, 6번 쪽지 위치) 뒤에는 6·7·8·11밤만 다시 돌렸다.
- 안 본 것: 실제 폰, 소리를 귀로 듣기, 로그인 상태의 Pogl 저장·순위표, imported·Remix 설정.
- 남은 흠: 천장의 가는 검은 선, 컵라면 뚜껑 무늬 없음, 가로 화면에서 버튼이 계산대 일부를 가림.
- 다음: Jayden이 폰으로 해 본 뒤 공개 여부를 정한다.

---

## 2026-12-25 (2) — Pogl: 3D 1인칭 "새벽 편의점 근무수칙", 비공개

- 단순 퍼즐은 더 만들지 않기로 했다. **실뭉치 떨구기 version 2는 공개하지 않는다.**
- 새 게임 하나에 집중: 밤마다 수칙이 늘고, CCTV·신분증·얼굴로 사람이 아닌 손님을 가려내는 편의점 야간 근무. 5밤 + 연장 근무, 장비 4종, 승진, 저장.
- gameId `71c0deaf-4de1-4ab5-b240-65dc76cc6e4a`. 올린 폴더 `~/projects/pogl-ports/night-store/`, 원본(Blender·소리·설계) `~/projects/pogl-ports/night-store-src/`. 3D 모델·빛·소리는 전부 이 맥에서 만들었고 유료 도구는 쓰지 않았다.
- 로컬 자동 플레이(375×812): 1~5밤을 규칙대로 하면 전부 경고 0으로 통과, 규칙을 어기면 경고 3번에 해고, 저장 후 새로고침하면 다음 밤으로 이어진다. 가로 844×390은 5번째 밤 통과.
- 안 본 것: 실제 폰, 소리를 귀로 듣기, 로그인 상태의 Pogl 저장·순위표, imported·Remix 설정(Studio에서 봐야 함).
- **공개 안 함.** 다음: Jayden이 폰으로 해 보고 넓힐지 정한다.

---

## 2026-12-25 — Pogl: 실뭉치 떨구기(Yarn Drop) 버전 2, 비공개 대기

- 계획 문서는 `~/projects/pogl-ports/MONETIZATION.md`(이 저장소는 공개라 밖에 둔다). 결론: 많이 올리기보다 머물게 하기가 먼저, 상품은 마지막.
- Yarn Drop에 한국어 제목, 오늘의 바구니(모두에게 같은 60개), 순위표, 뜨개 도감, 이어하기, 내일 알림을 넣었다. 저장 읽기에 실패하면 덮어쓰지 않게 고쳤다. 수정 전 사본은 `~/projects/pogl-ports/_v1/yarn-drop/`.
- Pogl 검사 통과(오류·경고 0), version 2가 비공개 대기. **공개판은 아직 version 1.** 공개는 Jayden 확인 뒤 `publish`.
- 375×812 로컬에서 Pogl 기능을 흉내 낸 스텁으로 오늘의 바구니 한 판, 점수 합, 재시작, 이어하기, 도감을 확인했다. 실제 순위표·알림·저장, 폰, 소리는 안 봤다.
- 플레이 수 기록: `node ~/projects/pogl-ports/stats.mjs` → `stats.csv`. 첫 기록 합계 78. 자동 실행은 아직 걸지 않았다.
- 상품 등록·지급 신청·콘테스트 참가는 하지 않았다.

---

## 2026-12-23 — Pogl 6개 공개

Jayden이 "공개해"라고 직접 지시. 6개 모두 version 1을 publish했고 전부 `published: true`. 약관 동의·독점·AI 학습·Remix 선택은 나오지 않았다(동의한 것 없음).

| 게임 | 공개 링크 | 게스트·375×812에서 해 본 조작 |
|---|---|---|
| Feltling | https://pogl.com/@vinciabum/feltling | 버섯 탭 → 실 0→1 |
| Feltfoot | https://pogl.com/@vinciabum/feltfoot | 다리 끌기 → 몸통에 붙음 |
| Patchwork | https://pogl.com/@vinciabum/patchwork | 조각 선택 → 칸 탭 → 놓임 |
| Wool Jars | https://pogl.com/@vinciabum/wool-jars | 빨강 2뭉치를 다른 항아리로 옮김 |
| Yarn Drop | https://pogl.com/@vinciabum/yarn-drop | 첫 열에 1 떨어짐 |
| Duck Line | https://pogl.com/@vinciabum/duck-line | 시작 → 연못·오리 화면 |

- 내장 브라우저에서 확인한 것이다. 실제 폰, 소리, 한 판 끝까지, 로그인 상태 저장·이어하기는 안 봤다.
- 게스트에게는 "로그인해야 저장됩니다" 띠가 뜬다.
- 콘솔에 403과 "fetching the script" 오류가 반복된다. 원인은 확인 못 했다. 위 조작에는 지장이 없었다.
- imported 분류·Remix OFF·AI 학습 제외는 여전히 미확인 — MCP에 없으니 Studio에서 봐야 한다. 정산 설정은 안 함.
- 다음: 플레이 수·수익을 보고 나머지 게임을 정한다.

---

## 2026-12-21 — Pogl 비공개 시험

Jayden 결정: Pogl에 "비공개 시험만". publish는 호출하지 않았다. 약관·공개 단계는 나오지 않았다.
중간에 지시 변경 — 삶(insaeng-yebo) 오프라인판은 미루고(손대지 않음), neon-arcade 코지 게임을 순서대로.

| 게임 | gameId | 사본 | 검사 | 저장 |
|---|---|---|---|---|
| Feltling | `79883d95-662e-44de-9cb4-721d29f79ca9` | `~/projects/pogl-ports/feltling/` | checkOnly 통과(오류·경고 0) | 비공개 version 1 저장 |
| Feltfoot | `6d4e670f-b535-4cf6-940d-b180c362faf1` | `~/projects/pogl-ports/feltfoot/` | checkOnly 통과(오류·경고 0) | 비공개 version 1 저장 |
| Patchwork | `44970707-0e7b-4fa1-8c70-1bf2a598910c` | `~/projects/pogl-ports/patchwork/` | checkOnly 통과(오류·경고 0, 첫 시도) | 비공개 version 1 저장 |
| Wool Jars | `8ad3653f-be97-4492-a366-87f780bd8478` | `~/projects/pogl-ports/wool-jars/` | checkOnly 통과(오류·경고 0, 첫 시도) | 비공개 version 1 저장 |
| Yarn Drop | `28aa79a7-dab9-4044-b28b-eefb9340d2db` | `~/projects/pogl-ports/yarn-drop/` | checkOnly 통과(오류·경고 0, 첫 시도) | 비공개 version 1 저장 |
| Duck Line | `d8941533-a87d-4fdf-b82b-9994f264ae6f` | `~/projects/pogl-ports/duck-line/` | checkOnly 통과(오류·경고 0, 첫 시도) | 비공개 version 1 저장 |

원본 `play/*.html`은 건드리지 않았다. 규격만 맞추고 게임성은 그대로:
- `index.html`(마크업·CSS, 글자 없음) + `main.js`(원본 스크립트를 module로) + `strings.js`(보이는 글자 전부, 한국어) + `pogl.json`(players 1) + `pogl.manifest.json`, `<html data-pogl-room="auto">`, `platformLogic: true`.
- localStorage → `pogl.save/pogl.load`(같은 필드, `version: 1`). 불러오기는 1.5초 타임아웃 뒤 빈 저장으로 진행.
- 소리: 원본 WebAudio 즉석 합성을 **같은 레시피로 WAV에 구워** `assets/`에 넣고 `pogl.audio.play`로 튼다(Feltling 18개, Feltfoot 12개). 플랫폼 음소거를 따른다.
- `performance.registerSurface(canvas, {kind:'2d', resize})` → `reportPlayable()`. dpr은 플랫폼 값.
- 공유 카드에서 just1game.com 주소 줄과 share url 제거. canonical·robots 메타 제거. 외부 글꼴·CDN 없음.
- 업로드는 전부 `pogl:large-file` + 서명 URL PUT(응답의 curl). base64 인라인은 토큰이 너무 커서 안 씀.

스크린샷으로 본 것(검사기 화면, 실제 폰 아님):
- Feltling 폰 세로: 위 펠트 HUD(실 0 · 맨살 · 카드 · 소리 켬), 초원 위 소품 12개 중 7개에 실밥, 첫 실밥에 안내 원, 고양이, 아래 모래 위 맨살 물범. 가로·데스크톱은 세로 밴드 + 양옆 어둡게 — 원본과 같다.
- Feltfoot 폰 세로: HUD(만든 인형 0 · 꿰매 붙이세요 · 선반 · 소리 켬), 가운데 펠트 몸통, 아래 쟁반에 "다리 · 8개 남음". 부품을 붙인 뒤·걷는 화면은 스크린샷에 없다(검사기 입력이 거기까지 안 감).
- Patchwork 폰 세로: HUD(꿰맨 줄 0 · 퀼트 0 · 소리 켬), 고양이가 틀 위에 앉아 있고 8×8 퀼트 틀에 미리 꿰맨 조각들, 아래 쟁반에 조각 3개(첫 조각 선택 표시). 가로·데스크톱은 세로 밴드 + 양옆 빈 천. 줄이 바느질되는 장면·퀼트 접힘은 스크린샷에 없다. 소리 10개(place·deny·pick·stitch_0~5·fold).
- Wool Jars 폰 세로: HUD(항아리 1 · 되돌리기(흐림, 아직 기록 없음) · 소리 켬), 두 선반에 펠트 항아리 3+2개, 노랑·주황·빨강 양모가 섞여 있고 빈 항아리 1개. 가로·데스크톱은 세로 밴드, 선반 점선이 화면 끝까지 이어짐(원본 그리기 그대로). 판은 무작위라 세 화면마다 배치가 다르다. 소리 8개(lift·drop_0~3·deny·done·solved).
- Yarn Drop 폰 세로: HUD(가장 큰 1 · 합친 수 0 · 소리 켬), 위에 떨어뜨릴 실뭉치 1과 흐린 '다음' 1, 5열 바구니 아래 세 줄에 1·2·3 실뭉치. 가로·데스크톱은 세로 밴드. 합쳐지는 장면·고양이 정리는 스크린샷에 없다. 소리 13개(land·merge_2~10·deny·tidy·record). merge는 사다리 칸(v+chain)마다 구웠고 덜컥 높이도 그 칸 기준이라, 연쇄 중 덜컥이 원본보다 조금 높다(음 높이는 원본과 같다).
- Duck Line 폰 세로: 타이틀 화면만 보임 — 검은 네온 배경, HUD(줄 0 · 오늘 0 · 소리 켬), 'DUCK LINE' 제목, 한국어 설명, '오늘의 연못 #143 — 모두 같은 판, 몇 번이든 다시 해도 돼요', 시작 버튼. 실제 연못·오리 화면은 스크린샷에 없다(검사기가 시작을 안 누름). **이 게임은 펠트가 아니라 옛 네온 아케이드 베이스(어두운 배경·사각파 삑 소리·칩튠 BGM)다** — 코지 세계관 한 문장에 맞는지 Jayden 판단 필요. 포팅: 저장 키 3개(전체 최고점·오늘 최고점·음소거)를 pogl.save 한 값 {version 1, best, day, today, muted}로 묶음(today는 day가 오늘일 때만). 모듈 최상위 await로 1.5초 안에 불러옴. BGM(16박 0.3초)을 한 바퀴 루프 WAV로 구워 `pogl.audio.play('bgm',{loop:true})`/`stop`, 삑 소리 15개(lose·over·chirp_1~12). 원본은 음소거가 BGM만 껐는데 포팅본은 삑 소리도 끈다. 포털 SDK 훅(비활성)은 그대로 둠.

미확인·못 한 것:
- imported 분류·Remix OFF·AI 학습 제외를 MCP 도구로 확인·설정할 수 없다(해당 설정 없음).
- 실제 폰에서 플레이·소리·저장 이어하기는 안 해 봤다. 구운 WAV가 원본 합성음과 귀로 같은지도 안 들어 봤다.
- 공개(publish)는 안 함 — 결정은 Jayden.
- neon-arcade 코지 게임 6개 모두 비공개 저장 완료. 업로드: 작은 pogl.json·strings.js는 content로, 나머지는 large-file — 같은 게임에 두 번째 upload_files(checkOnly:false)부터는 서버가 앞서 PUT한 파일을 그대로 써서 재전송 불필요. 삶 오프라인판은 보류.
- 유명 게임과 이름이 겹쳐 올리지 않을 목록(games.json): Dino Jump, Space Shooter, Cyber Snake (그 밖에 Neon Breaker·Cyber Memory도 이름이 일반적이라 판단 필요).


---

## 2026-09-15 (4) — 사이트를 게임 포털 배치로

### 먼저 쟀다

| | 전 | 후 |
|---|---|---|
| 타일 크기 | 318×624 | **138×209** |
| 폴드 위 게임 수 (1280×800) | **3개** | **24개** |
| 히어로 높이 | 400px | 96px 띠 |
| 게임 페이지에서 게임이 차지하는 폭 | **36%** (856px 상자에 세로 게임) | **100%** |
| LCP (홈) | 800ms | **332ms** |
| CLS | 0.008 | **0.000** |

파일 크기는 문제가 아니었다 — 썸네일 24장 합계 224KB, 평균 9KB. 문제는 **표시 크기**였다.

### 무엇을 바꿨나

- **타일**: 이름 한 줄만 남기고 태그·설명 문장을 뺐다. 문장은 아래 목록 절에 그대로 있어
  읽을 것이 줄지 않는다. 데스크톱 8열, 폰 3열
- **히어로**: 400px 블록 → 96px 가로 띠. 새 게임 자리는 그대로 두되 폴드를 안 먹는다
- **게임 페이지**: 판의 비율을 **밴드(390/806) 그대로** 맞췄다. 세로 게임을 가로 상자에
  넣으면 나머지는 전부 게임이 스스로 그린 배경이다. 넓은 화면의 옆 빈자리에는 **다음 게임 4개 레일**
- **색**: 게임 24개가 전부 따뜻한 색이라 차가운 파스텔 바탕 위에서 타일이 붙어 보이지 않았다.
  따뜻한 종이 + 거의 검정 잉크 + 펠트 코랄 강조 하나. **모든 글자 쌍 4.5:1 이상 실측 확인**
- 죽은 CSS(사이드바·모달 플레이어·지갑 알약)와 `app.js` 로드를 걷어냈다

### 썸네일 — 어두운 게임이 까만 사각형이었다

격자를 138px로 줄이자 24장 중 **16장이 거의 까만 네모**가 됐다.
`space-shooter` 썸네일의 평균 밝기는 255 중 **1.3**이었다. 게임은 멀쩡한데 손톱만 하게
줄이면 아무것도 안 보인다.

`tools/shoot.js`에 **측정 기반 밝기 보정**을 넣었다. 평균이 바닥(46) 아래면 그만큼만 올리고
밝은 게임은 손대지 않는다. 내용은 바꾸지 않는다. 약한 타일 16 → **7장**.

### 그러다 내가 게임오버 화면을 썸네일로 박았다

더 많은 게 보이게 캡처 창을 뒤로 밀었더니 `neon-dodge`·`dino-jump` 썸네일이
**"RETRY / LOBBY"** 화면이 됐다. 이 게임들은 자동 테스터 손에서 1~2초 만에 죽어서
모든 표본이 죽은 뒤였다. 원래 그걸 막고 있던 것이 '가장 이른 변화 프레임' 규칙인데,
`captureFromMs` override가 그 보호를 무력화했다 — 내 노트(thumbnail-that-lied)가
설명하는 바로 그 실패를 내가 다시 했다.

**도구를 고쳤다: 멈춘 프레임을 거절한다.** 플레이 중 화면은 계속 바뀌고 게임오버 오버레이는
멈춰 있다. 후보를 잡을 때마다 260ms 뒤와 비교한다. **실패가 아니라 경고**로 둔 이유는
느린 퍼즐판도 멈춘 것으로 읽히기 때문이다 — 실제로 4개를 헛경고하고 2개를 정확히 잡았다.
처음 구현은 전부 거절해서 `cyber-snake` 캡처를 통째로 깨뜨렸다(차선책 프레임을 안 남겼다).

### 아직 남은 것 — 솔직하게

**격자가 두 사이트로 보인다.** 위 5개는 따뜻한 펠트, 아래 19개는 어두운 네온이다.
디자인으로 가릴 수 있는 문제가 아니다 — "공통점 없는 게임 19개"가 이제 한눈에 보이는 것이다.
접을지 계속할지의 판단은 이 화면을 보고 하는 게 맞다.

---

## 2026-09-15 (3) — Feltfoot: 결과물이 그림이 아니라 '움직임'인 게임

### 왜 이걸 만들었나

무승부 게임이 퍼지는 조건을 먼저 정리했다. **플레이어에게 남에게 보여줄 물건을 쥐여준다** —
Neko Atsume(고양이 사진), Infinite Craft(웃긴 조합), Wordle(공유 격자), Line Rider(내가 만든 트랙).
조건 둘: **사람마다 다를 것**, **3초 안에 읽힐 것**.

이 기준으로 **Feltling은 실격**이다. 다 키우면 모두의 물범이 픽셀 단위로 똑같다. 보여줄 게 없다.

그리고 결과물이 *그림*인 자리는 10년째 꽉 차 있다. 검색으로 확인했다 —
마블링([paint.toys](https://paint.toys/marbling/), Ghassaei WebGL), 니들 펠팅
([itch.io 브라우저 게임](https://chiaburn.itch.io/heartily-needle-felting-cat), 모바일 ASMR 앱),
타이다이·모래·눈꽃·도자기·슬라임. 내 후보 2개가 여기서 죽었다.

**비어 있는 자리는 결과물이 그림이 아닌 것이었다.** Feltfoot의 결과물은 걸음걸이다.

### 이름

`Feltfoot`. 검색으로 확인, 충돌 없음. `Toddle`은
[데일리 단어 퍼즐](https://toddle-puzzle.web.app/)과 교육 회사가 쓰고 있어 버렸다.
`Feltling`과 `Felt-` 접두를 공유하는 것이 브랜드 자산이다.

### 만든 것

몸통에 부품(다리·팔·귀·뿔·꼬리·눈·입)을 탭으로 꿰맨다 → 실을 끊으면 일어나서 걷는다 →
선반에 쌓인다. **걸음걸이가 붙인 위치에서 계산된다.** 짝짝이 다리면 절뚝, 옆구리면 비틀,
다리가 없으면 굴러간다. 아무도 애니메이션을 만들지 않았고, 결과의 가짓수가 사실상 무한이며
아트 시간이 0이다.

### 물리에서 배운 것 두 가지

**1. 몸통은 한 점이 아니라 세 점이다.** 한 점은 방향이 없어서 기울지도 넘어지지도 못한다.
기울 수 없으면 짝짝이 다리가 아무 차이도 못 만들고, 그러면 이 게임의 전제가 통째로 사라진다.
세 점이 국소 좌표계를 주고, 부품은 그 좌표계에 부착점을 기록한다.

**2. 완전 물리 걸음은 실패했다.** 발을 땅에 고정하고 몸통에 전진 속도를 더하는 방식 —
다리가 접혀 주저앉길래 무릎을 뻣뻣하게(0.96 길이, 강성 0.55) 했더니 그 힘이 인형을
화면 밖으로 **쏘아 보냈다**. 튜닝할 것이 너무 많고, 실패했을 때 "서툰 인형"이 아니라
**"고장난 프로그램"**으로 보인다 — 이 둘은 플레이어에게 완전히 다른 것이다.

채택한 것은 **몸통은 운동학, 다리는 물리**인 혼합이다. 몸통을 목표 높이로 *약하게* 당긴다
(계수 0.055). 세게 당기면 몸이 경로를 미끄러지고 다리는 장식이 되어, 움직임이 내가 만든 것과
무관해진다. 약하게 당기면 다리가 일을 해야 하고, **목표 높이에 못 닿는 다리가 매 걸음
실패하는 것이 곧 절뚝임이다.**

### 썸네일 도구가 또 설계 문제를 잡았다

첫 썸네일이 **공유 카드 모달 사진**이었다. 캡처 도구가 화면 중앙을 누르는데,
살아 있는 동안 화면을 누르면 카드가 떴기 때문이다.

나쁜 스크린샷이자 더 나쁜 설계였다. 뒤뚱거리는 걸 보고 있는 사람이 하고 싶은 일은
**찔러 보는 것**이지 스크린샷 저장이 아니다. 탭 = 쿡 찌르기(임펄스 + 먹먹한 소리)로 바꾸고
카드는 버튼으로 옮겼다. `captureQuery=show=1`로 데모 인형을 띄워 찍는다.

### 아직 모르는 것

**사람이 실제로 공유할지는 검증되지 않았다.** 이 게임의 전제는
"움직임 때문에 남에게 보여준다" 하나이고, 재는 숫자는 플레이 수가 아니라 **카드 저장 비율**이다.
그게 안 일어나면 전제가 틀린 것이고, 걸음을 더 다듬어도 소용없다.

### 숫자

게임 23 → **24**, 노트 9 → **10**, 색인 URL 38 → **40**. 테스트 251 통과. 모바일 점검 24/24.

---

## 2026-09-15 (2) — 게임 3개 추가 + SEO·전수 점검

### 게임 3개. 전부 같은 펠트 세계, 전부 "지는 순간"을 뺐다

19개가 서로 아무 공통점이 없던 것이 정체성 실패의 원인이었다(노트: nineteen-games-zero-players).
새 3개는 Feltling과 같은 천·같은 양모·같은 소리 합성을 쓴다. Patchwork에는 고양이가 자고 있다.

| 게임 | 장르 | 뺀 것 → 대신 놓은 것 |
|---|---|---|
| **Patchwork** | 블록 배치 (1010!/Blockudoku) | "놓을 자리 없음 = 패배" → **퀼트 완성**. 접히고 새 천이 깔린다 |
| **Wool Jars** | 색 분류 (ball sort) | 막힘 → 무제한 되돌리기. 판은 **푼 상태에서 거꾸로 섞어** 생성(못 푸는 판 0) |
| **Yarn Drop** | 합치기 (drop merge) | "바구니 가득 = 패배" → 고양이가 **맨 윗줄을 걷어간다** |

셋 다 `session: 'cozy'`. 중복 게이트 통과(최대 2축 일치), 게이트 1·2 통과.

**게이트가 실제 버그를 잡았다.** Wool Jars가 "no progress — 8초 동안 합법적인 수 0"으로 떨어졌다.
원인 둘 다 진짜였다: ① 빈 항아리가 늘 배열 마지막이라 항상 같은 구석에 몰림(모든 판이 같은 모양)
② 사각형 히트테스트라 항아리 **사이 틈이 죽은 자리**. 둘 다 고쳤다.

Yarn Drop에서는 중력이 추적 칸의 새 위치를 돌려주지 않아 연쇄가 한 단계에서 멈췄다.

### SEO — 솔직한 상태

**기술 SEO는 멀쩡하다.** LCP 344ms(홈), CLS 0.008, canonical·JSON-LD·sitemap·모바일 전부 정상.
내부 링크 91개 크롤, 깨진 링크 0.

**약한 쪽은 키워드였다.** `duckling herding game` 같은 우리가 지어낸 말은 검색량이 0이다
(이건 이 사이트가 이미 한 번 치른 값이다). 20개 전부를 사람이 실제로 치는 말로 바꿨다 —
`snake game`, `breakout game`, `simon says game`, `ball sort puzzle`, `merge puzzle game`.

**다만 과장하지 말 것**: 신규 도메인이 `snake game`으로 뜨지 않는다. 실제로 순위가 날 수 있는 건
개발 노트(롱테일 기술 질의)와 브랜드 검색이다. 검색은 2순위 채널이고 숏폼이 1순위라는
피벗 설계의 결론은 그대로다.

추가로 한 것: 홈에 FAQ 5개 + FAQPage 스키마, 폰트를 CSS `@import`에서 head `link`로(요청 사슬 단축).

### 전체 점검

23개 게임 전부를 모바일 에뮬레이션으로 훑었다(콘솔 에러·가로 넘침·10px 미만 글자·작은 탭 대상).
**23/23 통과.** 그 전에 두 개를 고쳤다:

- `dino-jump`: `width:100%`+padding에 box-sizing이 없어 390px 폰에서 문서가 450px.
  가로 스크롤이 아니라 **레이아웃 뷰포트가 벌어지는** 형태라 게이트가 놓쳤다(scrollWidth === innerWidth).
  게이트에 검사를 추가했다. 상점 설명 10px → 12px.
- `synaptic-grid`: `#bg-pulse`가 `200vw`인데 `position: absolute`. 첫 커밋부터 있던 버그.

### 숫자

| | 어제 | 지금 |
|---|---|---|
| 게임 | 20 | **23** |
| 개발 노트 | 8 | **9** |
| 색인 가능 URL | 34 | **38** |
| 고유 텍스트 | ~25,000단어 | **29,192단어** |
| 테스트 | 249 | **251** |

---

## 2026-09-15 — AdSense 재심사용 콘텐츠 정비 + Feltling 발행

**목표가 바뀐 세션이다.** 시작은 "바이럴 되게 마무리"였고, 중간에 Jayden이
"구글 애드센스 통과가 목적, 반려 사유가 콘텐츠 부족이니 거기에 맞춰 다 고쳐라"로 바꿨다.
그래서 게임 폴리싱은 Feltling 하나에서 멈추고 나머지는 전부 콘텐츠로 갔다.

### 반려 사유를 공식 문서에서 다시 확인했다

`support.google.com/adsense/answer/81904` (미승인 사유), `/answer/9724` (자격),
`publisherpolicies/answer/10502938` (최소 콘텐츠)를 직접 읽었다. 우리에게 해당하는 문장:

- "There isn't enough original, rich content that would be of value to users" — Low value content
- "too little text… under construction" — 불충분
- "found difficult to navigate" — 별도 사유
- 광고를 실으면 안 되는 화면: "without publisher-content or with low-value content,
  that are under construction, that are used for alerts, navigation or other behavioral purposes"

### 고친 것

| 문제 | 조치 | 증거 |
|---|---|---|
| 게임 랜딩 20장이 같은 틀, 고유 본문 220~370단어 | `games.json`에 게임마다 `notes` 2~3문단 추가. 20개 전부 실제 소스를 읽고 사실만 썼다 | 게임 페이지 489~883단어 |
| 편집 콘텐츠 0 | `/notes/` 개발 노트 8편 신설 (999~1403단어/편) | `content/notes/` |
| contact 39단어, privacy 124단어 | contact 355, privacy 825로 다시 씀. privacy에 AdSense 쿠키·EEA 동의·CCPA·아동 조항 명시 | 빌드 출력 |
| 출처 불명 에셋 의혹 | `/credits/` 신설. 실제로 전수 확인 결과 **서드파티 에셋 0** — 예전 itch.io 스프라이트 3종은 이미 파일째 삭제돼 있었고 참조도 없다. README의 표가 낡아 있었다 | `grep` 결과, README 갱신 |
| 사이드바 아이콘 하나뿐인 탐색 | 모든 페이지에 가로 내비게이션(Games / Dev notes / About) + 확장된 푸터 | `tools/notes.js`의 `NAV`, 테스트로 강제 |
| 홈 본문이 4문장 | 홈 카피 재작성 (921단어) | |

사이트 전체 고유 텍스트가 대략 6,000단어 → **25,000단어**가 됐다.

### Feltling (`play/feltling.html`) — 발행

9/1에 "플레이 가능, 아트 미완"으로 멈춰 있던 것을 마무리하고 `games.json`에 넣었다.
`featured: true`라 홈 히어로가 이 게임이다.

- 펠트 렌더링: 섬유 타일 1장을 `overlay`로 전체에 덮는 방식, 흔들린 외곽선, 접지 그림자, 바느질 점선
- 털은 **세 번째 시도**에 자리를 잡았다. ① 알파 겹치기 → 진행이 안 보임 ② 원 뿌리기 → 뽁뽁이 + 고슴도치
  ③ 바탕색 보간 + 큰 불규칙 덩어리 + 위에서부터 덮기 → 됨
- 소리: 노이즈 + 로우패스. 단계가 오를수록 컷오프가 2600→520Hz로 내려간다. 볼륨은 안 올린다
- 공유 카드: 화면을 그대로 잘라 1080×1200 PNG. `navigator.share` → 실패 시 저장
- `?stage=N`으로 단계를 강제할 수 있다 (클립·썸네일 촬영용)

### 버그 하나를 실제로 잡았다 — 코지 게이트가 배선되지 않았었다

`tools/gates.js`에는 9/1부터 `session === 'cozy'` 분기가 있었고 단위 테스트 4개가 통과 중이었다.
그런데 `tools/verify.js:279`가 `'single-shot'`이 아닌 모든 값을 `'run'`으로 눌러 보내고 있었다.
게임이 코지를 선언해도 그 선언이 판정 함수에 닿지 않았다. 실제 게임을 게이트에 처음 통과시킨
오늘에서야 드러났다 (`never ends when idle`, `score did not reset on restart`).

화이트리스트로 고쳤다. 모르는 값은 여전히 `'run'`이다. 이 사건은 노트 한 편으로 썼다
(`a-gate-that-graded-the-opposite`).

**교훈**: 입력을 스스로 만들어 넣는 테스트는 "그 입력을 만드는 것이 실제로 있는지"를
검증하지 못한다. 초록불 5개가 2주를 벌어줬다.

### 공유·첫인상

- **홈 히어로에 대표 게임 스크린샷**을 넣었다. 색 블록 하나였던 자리라 사이트가 미완성으로 읽혔다
- **OG 카드가 게임 색을 따라간다** (`tools/og.js`). 예전엔 항상 `#05060a` + 청록이라
  크림색 게임 카드가 절반 검정으로 나갔다. 썸네일 대표색에서 뽑고, 밝은 게임은
  밝은 판 + 어두운 글씨로 **극성을 뒤집는다**. 대비 4.5:1을 테스트가 강제한다
- `tools/og.js`의 CLI를 `import.meta.url` 가드 뒤로 옮겼다. 예전엔 import만 해도
  카드 20장을 다시 만들고 `process.exit`을 불렀다 — 테스트에서 함수 하나를 못 가져왔다
- **`captureQuery`** 필드 추가(`tools/shoot.js`). Feltling 썸네일이 맨몸 회색 물범이라
  이 게임이 무엇에 관한 것인지 한 장도 말하지 못했다. 이제 `stage=3`으로 열어 찍는다

### 테스트

`npm test`를 `--test-concurrency=1`로 바꿨다. `adsense.test.js`와 새 `notes.test.js`가
둘 다 `node build.js`를 돌려 같은 경로에 쓰기 때문에 병렬이면 서로를 덮는다 (실제로 2개 실패했다).

220 → **249 통과, 실패 0.**

### 게이트 전수 검사 결과

`node tools/verify.js --quick` 20개 → **16 통과**. 실패 4개를 전부 끝까지 확인했다.

| 게임 | 실패 | 판정 |
|---|---|---|
| one-shot | never ends when idle (8.0s) | **quick 모드 인공물.** 이 게임의 샷 클락이 15초라 8초 창을 못 넘긴다. full 모드(20초 창)에서 통과 — idle grace 15,067ms |
| lantern-keeper | never ends when idle (8.0s) | **quick 모드 인공물.** 설계상 방치 사망이 ~11초. full 모드에서 통과 |
| ember-drift | no progress — score never changed | **quick 모드 인공물.** full 모드에서 통과 |
| synaptic-grid | horizontal overflow on mobile — scrollWidth 585 > 390 | **진짜 버그였다. 고쳤다.** |

`synaptic-grid`의 `#bg-pulse`가 `200vw`인데 `position: absolute`였다. 390px 폰에서 문서 폭이
585px가 되어 페이지가 가로로 밀렸다. `body { overflow: hidden }`은 `documentElement.scrollWidth`를
줄이지 않는다. `position: fixed`로 바꾸면 문서 흐름 밖이라 넘침이 사라지고 화면은 똑같다.
사이트 첫 커밋(`0c6bf91`)부터 있던 버그다.

**교훈: `--quick`의 실패는 그대로 믿으면 안 된다.** 입력·방치 창이 8초라 방치 사망이 8초보다
느린 게임은 전부 걸린다. 실패가 나오면 그 게임만 full 모드로 다시 돌려 판정한다.

### 크레딧 페이지가 틀렸던 것

이 세션에서 내가 쓴 `/credits/`에 "서드파티 웹폰트를 쓰지 않는다"고 적었는데 **사실이 아니었다.**
`assets/site.css`가 Fredoka·Outfit을, 게임 9개가 Audiowide·Orbitron·Press Start 2P·Share Tech Mono를
구글 폰트에서 받는다. 검증 가능하라고 만든 페이지에 틀린 문장을 실은 것이라 바로 고쳤고,
privacy에 폰트 요청이 IP를 구글에 넘긴다는 절을 추가했다. 새 게임은 시스템 폰트를 쓴다(Feltling은 외부 요청 0).

### 여기서 할 것

1. **AdSense 재심사 요청 — Jayden이 직접 누른다.** (세션이 대신 누르지 않는다)
   - adsense.google.com → 왼쪽 **사이트** → `just1game.com` → **검토 요청**
   - 누르기 전 확인용 (전부 2026-09-15 새벽에 실측해 둠):
     `curl -s https://just1game.com/ | grep -c adsbygoogle` → 1,
     `curl -s https://just1game.com/ads.txt` → `pub-6091491156053589`,
     `/about/`·`/contact/`·`/privacy/`·`/credits/`·`/notes/` 전부 200, 광고 0
   - 심사는 보통 며칠~2주. 그 사이 **자기 광고를 클릭하지 않는다**(정책 위반)
2. 배포 확인: GitHub Actions가 `npm test` → `npm run build` → Pages 순으로 돈다.
   워크플로에 `notes/index.html`·`credits/index.html` 존재 검사와 광고 위치 검사를 추가해 뒀다.
3. **Search Console에 새 sitemap 제출** — 색인 가능 URL 24 → 34개.
4. 숏폼: 게임이 720×1280 비율이라 녹화가 곧 클립이다. 아직 한 편도 안 찍었다.
