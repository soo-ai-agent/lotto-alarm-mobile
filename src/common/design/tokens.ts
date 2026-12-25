export const palette = {
  /** 동행복권 번호 색상 구간 (1~10, 11~20, 21~30, 31~40, 41~45) */
  ball: { first: '#FEC005', second: '#69C8F2', third: '#FF7272', fourth: '#AAAAAA', fifth: '#B0D840' },
  /** 색 공 위의 숫자 */
  ballInk: '#1F1F1F',
  /** 3~5등 등수 표시와 당첨 줄 테두리 */
  win: '#FEC005',
  onWin: '#1F1F1F',
  /** 시트·축하 연출 뒤에 까는 막 */
  scrim: 'rgba(0,0,0,0.45)',
  /** 시트 위로 지는 그림자 — 그림자는 시트와 축하 연출에만 쓴다 */
  shadow: '#000000',
  /** 스캔 화면의 카메라 바탕과 그 위 글자 — 다크 모드 설정과 상관없이 늘 어둡다 */
  camera: '#16181B',
  onCamera: '#FFFFFF',
  /** 카메라 영상 위에 까는 막 — 흰 용지를 비춰도 흰 글자와 틀이 읽힌다 */
  cameraDim: 'rgba(0,0,0,0.35)',
  /** 카메라 화면 위 테두리 버튼의 선 */
  cameraLine: 'rgba(255,255,255,0.4)',
  /** 스플래시의 로고 뒤 타일 — 로고가 남색이라 다크 바탕에서도 흰 면 위에 둔다 */
  logoTile: '#FFFFFF',
} as const;

export const lightTheme = {
  /** 화면 바탕 */
  canvas: '#FFFFFF',
  /** 아래 시트, 광고 자리 */
  surface: '#FFFFFF',
  /** 옅은 회색 면: 내 용지 카드, 빈 상태, 입력한 번호 */
  well: '#F4F5F7',
  /** 회색 면 안의 흰 면: 스캔 확인 시트의 번호 공, 선택 묶음에서 고른 칸 */
  inset: '#FFFFFF',
  /** 선택 묶음 바탕 */
  fill: '#F2F3F5',
  /** 본문·숫자 */
  strong: '#191C21',
  /** 보조 글자 */
  muted: '#5B6470',
  /** 구분선, 원형 버튼 테두리, 결과를 기다리는 빈 공 자리 */
  line: '#E3E6EA',
  /** 누를 수 있는 것, 1·2등 강조 */
  primary: '#1F5BD8',
  onPrimary: '#FFFFFF',
  /** 선택 상태 바탕, 저장 완료 표시, 홈의 남은 시간 카드 */
  tint: '#E8F0FD',
  /** 삭제 확인 시트의 삭제 버튼에만 */
  danger: '#C62F2F',
  /** 추첨 전 번호 공 (회색 면 밖) */
  ballOff: '#EEF0F3',
  /** 못 맞힌 공 테두리, 시트 손잡이, 꺼진 스위치, 꺼진 아이콘 */
  outline: '#C9CED6',
  /** 로고 심볼 뒤 타일 — 로고가 남색이라 다크에서만 밝은 타일을 깐다 */
  logoBg: 'transparent',
} as const;

export type Theme = { [K in keyof typeof lightTheme]: string };

export const darkTheme: Theme = {
  canvas: '#121417',
  surface: '#1C1F24',
  well: '#1C1F24',
  inset: '#2A2E35',
  fill: '#1C1F24',
  strong: '#E8EAED',
  muted: '#9AA3AE',
  line: '#2C3036',
  primary: '#8AB0FA',
  onPrimary: '#121417',
  tint: '#1E2B40',
  danger: '#FF7A70',
  ballOff: '#2A2E35',
  outline: '#3A3F47',
  logoBg: '#E8EAED',
};

/** 간격은 4의 배수. screen 은 화면 좌우 여백 */
export const space = { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, screen: 20, xl: 24, xxl: 32 } as const;

/** control: 버튼·선택 묶음·당첨 줄, card: 카드, sheet: 아래 시트 위쪽 모서리 */
export const radius = { control: 10, card: 14, sheet: 20, pill: 999 } as const;

export const size = {
  /** 누르는 영역 최소 크기 */
  touch: 44,
  /** 주요 버튼 높이 */
  button: 52,
  /** 주요 버튼 아래 글자 버튼 높이 */
  textButton: 48,
  /** 상단 바, 하위 화면 바 */
  bar: 56,
  /** 회차 이동 줄 */
  roundNav: 48,
  /** 밑줄 탭, 선택 묶음 칸 */
  tab: 44,
  /** 여러 장일 때 용지 카드 사이 간격과, 다음 장이 오른쪽에 보이는 폭 */
  ticketGap: 12,
  ticketPeek: 32,
  /** 여러 장을 넘길 때의 점 표시 — 지금 보는 장은 길게 그린다 */
  dot: 6,
  dotCurrent: 16,
  /** 당첨 줄 테두리 두께, 못 맞힌 공 테두리 두께 */
  winBorder: 1.5,
} as const;

/** draw: 추첨 현황의 당첨번호·직접 입력에서 고른 번호, row: 용지 게임 줄 */
export const ballSize = { draw: 36, row: 32 } as const;
/** 공 안 숫자 — 공 크기와 같은 이름으로 고른다 */
export const ballFont = {
  draw: { fontSize: 16, lineHeight: 20 }, row: { fontSize: 15, lineHeight: 19 },
} as const;

/** 글자 역할은 이 다섯 가지뿐이다. 14 미만은 쓰지 않는다 */
export const typeScale = {
  /** 금액, 남은 시간 */
  amount: { fontSize: 32, lineHeight: 38, fontWeight: '700' },
  /** 화면·시트 제목 */
  title: { fontSize: 22, lineHeight: 29, fontWeight: '700' },
  /** 회차 이동, 상태 문장, 카드 제목 */
  headline: { fontSize: 18, lineHeight: 25, fontWeight: '700' },
  /** 본문, 버튼 */
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  /** 보조 정보 (최소 크기) */
  caption: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
} as const;

/** 금액·남은 시간·번호는 값이 바뀌어도 자리가 흔들리지 않게 고정폭 숫자로 쓴다 */
export const tabularNumbers = { fontVariant: ['tabular-nums' as const] };
