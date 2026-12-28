// 게임 하나를 네 값으로 요약한다. 게이트 4(중복 방지)가 이것만 보고 판정한다.
// 자유 문자열을 허용하지 않는 이유: 같은 개념이 다른 단어로 들어오면 중복 검사가 무력해진다.
// (예: "tap" 과 "tap-target" 이 섞이면 두 게임이 다른 것으로 읽힌다)
// 새 게임이 기존 축에 안 맞으면 여기에 값을 추가한다 — 그 추가 자체가 새 장르라는 뜻이다.

export const AXES = {
  input: [
    'one-button',        // 점프 하나. 탭/스페이스
    'steer-horizontal',  // 좌우만
    'steer-free',        // 상하좌우 자유 이동
    'swipe-turn',        // 진행 방향을 꺾는다
    'tap-target',        // 화면의 특정 대상을 누른다
    'type-answer',       // 값을 입력한다
    'drag-object',       // 대상을 끌어 옮긴다
    'aim-and-release',   // 당겨서 각도·세기를 잡고 놓는다. 조작이 판 전체에 한 번뿐이다
    'hold-in-rhythm',    // 주기에 맞춰 누르고 있다가 뗀다. 언제 떼느냐가 조작이다 (Snow Crab Boat: 파도가 내려갈 때만 감는다)
    'tap-anywhere'       // 화면 아무 데나 누른다. 그 자리로 캐릭터가 가서 행동한다 — 이동과 행동이 한 입력이다
  ],
  goal: [
    'survive',           // 오래 버틴다
    'destroy',           // 적/대상을 없앤다
    'collect',           // 모아서 커진다
    'clear-board',       // 판을 비운다
    'match-pairs',       // 짝을 맞춘다
    'recall-sequence',   // 순서를 기억해 재현한다
    'climb',             // 높이를 올린다
    'solve',             // 문제를 푼다
    'land-close',        // 목표에 얼마나 가까이 놓느냐가 점수다. 성공/실패가 아니라 거리다
    'mend',              // 풀린 것을 되돌린다. 이기는 것이 아니라 원래대로 만드는 것이 목표다
    'make'               // 무언가를 만든다. 결과물이 곧 목표이고, 잘 만들고 못 만들고가 없다
  ],
  failure: [
    'collision',         // 부딪히면 끝
    'fall',              // 떨어지면 끝
    'ball-lost',         // 공을 놓치면 끝
    'timeout',           // 시간/도달로 끝
    'wrong-input',       // 틀리면 끝
    'none'               // 실패 조건 없음 (퍼즐형)
  ],
  world: [
    'auto-scroll',       // 화면이 자동으로 흐른다
    'vertical-scroll',   // 위로 올라간다
    'fixed-grid',        // 고정 격자
    'fixed-arena',       // 고정 화면, 격자 아님
    'free-arena',        // 자유 이동 공간
    'falling-column',    // 위에서 떨어진다
    'single-scene'       // 스크롤도 전환도 없는 화면 하나. 세로 한 장에 전부 들어간다
  ]
};

export const AXIS_NAMES = Object.keys(AXES);

// 값이 허용 목록에 있는지 확인한다. 오타 하나로 중복 검사가 조용히 죽는 것을 막는다.
export function validateMechanics(m) {
  const errors = [];
  if (!m || typeof m !== 'object') return ['mechanics is missing'];
  for (const axis of AXIS_NAMES) {
    const value = m[axis];
    if (value === undefined || value === null || value === '') {
      errors.push(`mechanics.${axis} is missing`);
    } else if (!AXES[axis].includes(value)) {
      errors.push(`mechanics.${axis} "${value}" is not a known value — add it to tools/mechanics.js if this is genuinely new`);
    }
  }
  return errors;
}
