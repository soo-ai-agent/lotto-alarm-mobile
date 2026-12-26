# 행운의 로또 알림 — Claude Code 핸드오프

디자인 원본: 프로젝트 루트 `로또 기록 프로토타입.dc.html` (브라우저에서 열면 모든 화면·상태가 클릭으로 동작).
`../CLAUDE.md`(코드 규칙)와 `DESIGN_TO_RN.md`(전환 규칙)를 먼저 읽는다.

## 확정된 스택
React Native CLI (bare) + Expo modules, React Navigation(native-stack), TypeScript strict.
광고는 `react-native-google-mobile-ads`(배너 + 전면). 회차 조회는 동행복권 공개 엔드포인트 직접 호출 —
BFF 도입 시 `src/draw/api/draw.ts` 와 `src/draw/services/drawService.ts` 의 변환부만 교체한다.

## 현재 상태

구조는 도메인 최상위(`src/ticket`·`src/scan`·`src/manual`·`src/draw`·`src/home`·`src/onboarding`·`src/settings`·`src/common`)이며, 아래는 완료 시점의 기록이다.
| 영역 | 상태 |
|---|---|
| 도메인 규칙·회차·QR (`src/common/lib`·`src/ticket/lib`) | 완료 + 테스트 |
| 조회 (각 도메인 `api/`)·기기 저장소 (각 도메인 `storage/`) | 완료 |
| `src/common/storage/database.ts` 내장 DB(SQLite) | 완료 — 티켓·게임·회차·설정 4개 테이블 |
| 결과 enum·ServiceError (각 도메인 `services/`) | 완료 + drawService 테스트 |
| 훅 useTicketStore·useDrawCheck·useHome (각 도메인 `hooks/`) | 완료 |
| enum 도메인·결과·메시지 (각 도메인 `enums/`) | 완료 |
| 컴포넌트 Ball·GameResult·홈 조각·축하 연출 (각 도메인 `components/`) | 완료 |
| `src/common/design` 토큰·테마 | 완료 |
| `src/ads` 배너·전면 | 완료 (AdMob id 는 저장소 밖 `.env` — `.env.example` 참고) |
| `App.tsx`·Bootstrap·Onboarding 화면 | 완료 (스플래시 유지 → 첫 실행 판정 → 온보딩) |
| `src/home/screens/Home.tsx` 홈 | 구현됨 (`useHome`) — 머리줄(앱 이름·설정)·이번 회차·빈 상태·인라인 재시도·축하 연출·배너 |
| `src/scan/screens/Scan.tsx`·`src/manual/screens/Manual.tsx` | 구현됨 (`useScan`·`useManualEntry`) — 이번 회차·이전 회차 화면은 홈의 회차 선택으로 합쳤다 |
| `src/draw/screens/Unavailable.tsx` 연결 불가 | 구현됨 (`useUnavailable`) |

## 화면 작업 방식
화면은 훅 1개 호출 + JSX 만. `useState`/`useEffect` 를 화면에 두지 않는다.
홈 화면은 이미 있는 `useHome()` 을 쓰고, 나머지 화면은 같은 방식으로
`useScan`·`useManualEntry` 를 먼저 만든 뒤 JSX 를 붙인다.
서비스 함수는 이미 있다 — `registerFromQr`·`registerManual`·`removeTicket`·`fetchDraw`.

### 진입 흐름 (구현됨)
`src/onboarding/screens/Bootstrap.tsx` 가 `useBootstrap()` 으로 첫 실행을 판정한다. 스플래시는 `expo-splash-screen`
네이티브 이미지(`assets/splash-icon.png` 필요)가 담당하고, 판정이 끝나면 숨긴 뒤
`/onboarding` 또는 `/home` 으로 `replace` 한다. 온보딩 완료 여부는
`src/onboarding/storage/onboardingStorage.ts` 에 저장된다.

### `src/home/screens/Home.tsx` — 홈 (`useHome`)
- 맨 위 머리줄: 왼쪽 로고(`AppLogo` — 로고 원본 `logo.png` 에서 종 + 6번 공만 잘라 낸 `assets/logo-mark.png` + 앱 이름), 오른쪽 설정(⚙︎) 버튼
- 그 아래: 회차 버튼("1237회 · 이번 회차 ▾") — 누르면 회차 선택 시트(`RoundSelectSheet`)가 올라오고, 고른 회차로 홈 전체가 바뀐다
- 티켓이 있으면 `headline` + 용지 탭·카드(제목 줄 없이 바로), 없으면 미등록 헤드라인
- 티켓이 하나도 없으면(`isEmpty`) 용지 일러스트 + 저장 안내, CTA 는 "첫 티켓 스캔하기"
- 추첨 전에는 `daysUntilDraw` 로 "N일 남았어요", 판정 중에는 서브라인 옆 `CheckingSpinner`
- `onRefresh` 로 당겨서 새로고침, `inlineErrorMessage` 는 인라인 배너 + `onRetry`
- 판정 직후 당첨이면 `Celebration` 오버레이 (등수별 강도) — 화면을 눌러 닫는다
- 하단 고정: QR 스캔 CTA + `AdBanner`
- 티켓이 없어도 최근 추첨 회차는 조회한다 (`latestDrawnRound`) — 조회가 막혀도 저장된 최근 회차가 있으면 연결 불가로 가지 않는다
- 한 번 조회한 회차는 내장 DB 에 남아 조회가 안 되는 환경에서도 판정이 동작한다

### `src/scan/screens/Scan.tsx`
`expo-camera` `CameraView`(QR만) → `inspectQr`(저장하지 않고 읽기만) → 결과 enum 분기.
`OK` 면 저장 확인 시트(회차·게임 수·금액·게임별 번호)를 띄우고, "저장하기" 를 눌렀을 때만
`registerScanned` 로 기기에 쓴다 → 홈 복귀 + `showInterstitialIfReady()`.
`DUPLICATED` 는 중복 시트(등록일 표기 + 기존 티켓 보기), `INVALID_QR` 은 알리지 않고 계속 스캔한다.
조준 영역의 `ScanLine` 이 유일한 애니메이션이다. 하단 "번호 직접 입력" → `/manual`.
이 화면에는 배너를 두지 않는다.

### `src/manual/screens/Manual.tsx`
게임 탭 A~E(최대 5), 슬롯 6칸, 선택방식 3개, 1~45 그리드.
6개 채우면 나머지 흐림, 재탭 해제. 모든 게임이 완성일 때만 저장 활성화 → `registerManual`.

### 홈 구매 용지(`src/home/components/PurchasedTickets.tsx`) — 용지 상세·지난 회차를 합쳤다
당첨번호 카드 + 용지 탭(`TicketTabs`)으로 고른 용지 카드. 게임별 맞은 번호(원색)/틀린 번호(외곽선, `BallRow` 의 `mutedNumbers`).
카드 아래에는 당첨일 때만 지급기한 안내(당첨 금액은 홈 헤드라인, 등수는 카드 배지가 말한다 — 같은 금액을 두 번 적지 않는다), 삭제 버튼.
삭제는 하단 시트로 확인(`useTicketDelete`) → `removeTicket` → 그 화면에 남아 남은 첫 용지를 보인다.

### `src/draw/screens/Unavailable.tsx` — 연결 불가 (`useUnavailable`)
가장 최근 추첨 회차조차 모르는 채로 조회가 전부 실패했을 때(`CheckPendingResult.ALL_FAILED`)만
`useHome` 이 `push` 한다 — 내장 데이터로 아는 회차가 있으면 여기까지 오지 않는다. 일부 회차만 실패하면 홈이 인라인으로 처리하고 여기까지 오지 않는다.
"다시 시도" 는 이 화면에서 직접 재조회하고, 한 회차라도 채워지면 `/home` 으로 `replace` 한다.
"구매 용지만 보기"·뒤로가기는 `back()` — 홈의 인라인 재시도 상태로 돌아간다.

### 회차 선택 시트 (`src/round/components/RoundSelectSheet.tsx`, `useRoundSelect`) — 이전 회차 화면을 합쳤다
`formatMonthKey` 로 월별 섹션. 이번 회차도 맨 위에 있다. 행: 회차 / 추첨일·게임 수 / 결과 요약.
`전체 / 내가 구매한 회차 N` 칩으로 거르고, 끝에 닿으면 20회차씩 더 싣는다. 고르면 시트가 닫히고 홈이 그 회차로 바뀐다.

## 반드시 지킬 제약
1. 낙첨을 실패로 연출하지 않는다 — 경고색·X 아이콘·위로 문구 금지
2. 1·2등만 `palette.highlight` (`isHighlightRank`). 3~5등은 잉크색 볼드
   축하 연출도 같은 계단을 따른다 (`toCelebrationLevel`: 1등 전면 → 2등 절반 → 3등 은은 → 4·5등 금액만)
3. 햅틱은 `useDrawCheck` 한 곳에서만
4. 판정 중에는 해당 회차만 표시. 전체 화면 로딩 금지
5. 조회 실패는 인라인. 팝업은 삭제 확인만
6. 번호 색은 `ballColor()` 만 사용

## E2E
`npm run e2e` — 실제 화면·훅·서비스를 react-native-web 으로 돌려 17개 흐름을 확인하고
모든 화면을 `e2e/shots/` 에 캡처한다. 카메라·햅틱·광고만 대역이고 저장소는 실제로 쓴다.
자세한 내용과 주의사항은 `e2e/README.md`.

## 남은 미검증 항목
- 용지 QR — 형식은 조사해 반영했고(`docs/TICKET_QR.md`) 광학 인식까지 E2E 로 검증했다.
  실물 용지로 확인할 것은 **구분문자 매핑(자동/수동/반자동)** 과 꼬리 일련번호 형식 두 가지뿐이다
- 1~3등 당첨금은 회차별이라 별도 조회 필요 (현재 4·5등만 고정값).
  그래서 축하 화면은 1~3등에서 금액 대신 등수를 크게 보여준다 — BFF 도입 시 금액으로 바꾼다
- `npm run lint` 은 ESLint 설정 파일이 없어 아직 돌지 않는다
- 동행복권 엔드포인트 차단 정책 변경 가능성 → 인라인 재시도로 이미 처리
