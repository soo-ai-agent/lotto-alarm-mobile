export enum DrawResultMessages {
  FETCH_FAILED = '결과를 불러오지 못했어요',
  NO_MATCH = '낙첨',
}

export enum DrawTabMessages {
  LABEL = '추첨 결과 세부 메뉴',
  NUMBERS = '당첨번호',
  PRIZES = '당첨금액',
}

export enum DrawPanelMessages {
  LABEL = '추첨 현황',
  SALES_CLOSE_LABEL = '판매 마감까지',
  SALES_CLOSE_NOTE = '토요일 오후 8시에 판매가 끝나요',
  DRAW_LABEL = '추첨까지',
  DRAW_NOTE = '{drawDate}(토) 오후 8시 35분 추첨',
  SALES_CLOSED_LABEL = '판매가 끝났어요 · 추첨까지',
  SALES_CLOSED_NOTE = '오후 8시 35분 추첨',
  TIME_LEFT_DAYS = '{days}일 {hours}시간 {minutes}분',
  TIME_LEFT_HOURS = '{hours}시간 {minutes}분',
  TIME_LEFT_MINUTES = '{minutes}분 {seconds}초',
  DRAWING = '지금 추첨 중이에요',
  DRAWING_NOTE = '결과가 나오면 자동으로 확인해요',
  CHECKING = '결과를 확인하고 있어요',
  NUMBERS_LABEL = '당첨번호',
  /** 당첨번호 여섯 개와 보너스 번호 사이 */
  PLUS = '+',
  PRIZE_PENDING = '당첨금은 아직 발표 전이에요',
  PRIZE_ROW_COUNT = '{count}게임',
  FETCH_FAILED_BODY = '인터넷 연결을 확인해 주세요.\n등록한 용지는 그대로 있어요.',
  RETRY = '다시 시도',
}

export enum CelebrationMessages {
  /** 1·2등 — 화면 전체를 채우고 회차와 등수를 한 줄로 적는다 */
  TOP_TITLE = '{round}회 {rank}등 당첨',
  /** 1~3등 금액은 추첨 뒤 집계해 발표한다 */
  PRIZE_PENDING = '당첨금 발표 전',
  DISMISS = '화면을 누르면 닫혀요',
}
