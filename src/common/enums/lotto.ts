export enum PickMode {
  AUTO = '자동',
  MANUAL = '수동',
  SEMI_AUTO = '반자동',
}

export enum GameLabel {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
  E = 'E',
}

export enum Rank {
  NONE = 0,
  FIRST = 1,
  SECOND = 2,
  THIRD = 3,
  FOURTH = 4,
  FIFTH = 5,
}

export enum TicketSource {
  QR = 'QR',
  MANUAL = 'MANUAL',
}

export enum DrawStatus {
  WAITING = 'WAITING',
  CHECKING = 'CHECKING',
  DRAWN = 'DRAWN',
}

/** 번호 공의 모양 */
export enum BallLook {
  /** 번호 구간 색으로 채운다 — 당첨번호, 추첨 전 내 번호, 맞힌 번호, 고른 번호 */
  FILLED = 'FILLED',
  /** 스캔 확인 시트의 저장 전 번호 — 회색 면 안의 흰 공 */
  PLAIN = 'PLAIN',
  /** 못 맞힌 번호 — 공 없이 숫자만 */
  MISSED = 'MISSED',
  /** 2등을 만든 보너스 번호 — 색 공에 파란 테 */
  BONUS = 'BONUS',
}

/** tokens 의 ballSize·ballFont 가 이 값을 키로 쓴다 */
export enum BallSize {
  DRAW = 'draw',
  ROW = 'row',
}
