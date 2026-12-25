export enum TicketResultMessages {
  DUPLICATED = '이미 등록한 용지예요',
  INVALID_QR = '용지의 QR을 인식하지 못했어요',
  FUTURE_ROUND = '아직 판매되지 않은 회차예요',
  INCOMPLETE_GAME = '번호 6개를 모두 선택해 주세요',
  TOO_MANY_GAMES = '한 용지에 최대 5게임까지예요',
}

export enum TicketCardMessages {
  TITLE = '용지 {order}',
  DELETE = '삭제',
  /** 카드마다 '삭제' 가 있어 읽어 주는 이름에는 어느 용지인지 붙인다 */
  DELETE_LABEL = '{title} 삭제',
  RENAME_LABEL = '{title} 이름 바꾸기',
  PRIZE = '당첨금 {amount}',
  PRIZE_PENDING = '당첨금 발표 전',
  PAYOUT = '받는 방법',
}

export enum TicketSourceMessages {
  QR = 'QR로 등록',
  MANUAL = '직접 입력으로 등록',
}

export enum TicketDeleteMessages {
  /** 조사는 용지 순번의 받침에 맞춘다 — '용지 1을', '용지 2를' */
  TITLE_WITH_FINAL_CONSONANT = '{title}을 삭제할까요?',
  TITLE_WITHOUT_FINAL_CONSONANT = '{title}를 삭제할까요?',
  /** 사용자가 붙인 이름은 받침을 알 수 없어 뒤에 '용지를' 을 붙인다 */
  TITLE_NAMED = "'{name}' 용지를 삭제할까요?",
  META = '{round}회 · {registeredDate} {source} · 게임 {gameCount}개',
  BODY = '이 기록이 지워져요. 삭제하면 되돌릴 수 없어요.\n실물 용지에는 영향이 없어요.',
  CONFIRM = '삭제',
  CANCEL = '취소',
}

export enum TicketRenameMessages {
  TITLE = '용지 이름',
  PLACEHOLDER = '이름을 입력해 주세요',
  HINT = '최대 {maxLength}자 · 비워 두면 순번으로 불러요',
  SAVE = '저장',
  CLEAR = '이름 지우기',
}

export enum PayoutMessages {
  TITLE = '{rank}등 당첨금 받는 방법',
  PLACE_LABEL = '받는 곳',
  PLACE_HEAD_OFFICE = 'NH농협은행 본점',
  PLACE_BRANCH = 'NH농협은행 지점',
  PLACE_STORE = '가까운 로또 판매점',
  BRING_LABEL = '가져갈 것',
  BRING_TICKET_AND_ID = '실물 용지, 신분증',
  BRING_TICKET = '실물 용지',
  DEADLINE_LABEL = '기한',
  DEADLINE = '{date}까지',
  NOTICE = '이 앱은 결과만 확인해요. 당첨금은 실물 용지로만 받을 수 있어요.',
  CONFIRM = '확인',
}
