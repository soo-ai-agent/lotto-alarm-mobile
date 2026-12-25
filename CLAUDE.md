# 코드 규칙

프론트엔드 스킬(React + TypeScript) 기준을 이 저장소에 적용한 것이다. 예측 가능성이 목적이다.

## 레이어 (고정)

도메인이 최상위, 계층은 그 아래다. 한 도메인의 코드는 한 폴더 안에서 끝난다.
```
App.tsx              루트 컴포넌트(프로젝트 루트) — Providers 로 Router 를 감싸 그리기만 한다. 훅·상태·전역 호출을 두지 않는다
index.js             진입 파일 — prepareApp 을 부수효과 import 하고 App 을 등록한다
src/app/             Providers.tsx(전역 프로바이더 조립 — StrictMode·SafeArea·ViewSettings·NavigationContainer, 도메인을 import 하지 않는다) + providerConfig.ts(딥링크 매핑) + Router.tsx(React Navigation Stack 선언) + lib/prepareApp.ts(시작 1회 부수효과 — 스플래시 유지·알림 핸들러, index.js 가 부수효과 import)
src/<도메인>/        ticket · scan · manual · draw · alert · round · home · onboarding · settings — 도메인 이름이 곧 폴더 이름
│   screens/         화면 조립만. 훅 1개 호출 + JSX (상태 0). default export + *.styles.ts
│   components/      이 도메인만 쓰는 표현 컴포넌트 + *.styles.ts
│   hooks/           화면 상태 전부. 단일책임 훅 + 조립 훅
│   services/        업무 규칙·상태코드 분기·결과 enum 번역. React 를 모른다
│   api/             서버 요청·OS 기능 호출 함수 (예: draw/api/draw.ts, alert/api/drawAlert.ts)
│   storage/         기기 저장소(SQLite) 읽기·쓰기 — *Storage.ts
│   lib/             이 도메인의 순수 로직 (예: ticket/lib/ticketQr)
│   enums/           이 도메인의 enum·메시지
│   types/           이 도메인의 DTO·타입
src/common/          여러 도메인이 쓰는 것만. 같은 계층 구조
│   lib/             로또 판정·회차(도메인 단어 예외 허용), apiClient, notify, fillMessage
│   storage/         database.ts(스키마·연결), settingsStorage.ts(설정 키 읽기·쓰기)
│   design/          토큰·테마 훅
src/ads/             광고 설정·컴포넌트 (자기완결 선택 모듈)
```
참조는 `screens → hooks → services → api·storage → lib` 한 방향. 역방향·건너뛰기 금지.
도메인끼리는 같은 계층만 가로지른다 (예: home 훅이 ticket 훅을 조합).
새 최상위 폴더를 만들지 않는다. 들어갈 곳이 없으면 설계가 틀린 것이다.

## 화면·훅
- 화면·컴포넌트에 `useState`/`useEffect` 를 두지 않는다. 화면 상태는 전부 훅에 있다
- 화면은 훅 1개를 호출하고 JSX 만 반환한다. 50줄을 크게 넘으면 훅 분해가 덜 된 것이다
- 데이터 로딩 `useEffect` 는 조립 훅(`useHome` 등)에만 둔다
- 단일책임 훅이 다른 단일책임 훅을 import 하지 않는다. 조합은 조립 훅의 일
- 파생값은 상태로 만들지 않고 렌더 중에 계산한다
- `key={index}` 금지

## 통신·에러
- 서버 통신은 각 도메인 `api/` 의 요청 함수로만. 컴포넌트·훅·화면에서 `fetch` 직접 호출 금지
- HTTP 상태코드 분기와 업무 규칙은 각 도메인 `services/` 에 둔다. 훅은 상태코드를 모른다
- 예상된 비정상 분기는 결과 enum 반환(`RegisterTicketResult`·`CheckRoundResult`), 진짜 실패는 `ServiceError` throw. 불리언 반환 금지
- 조회 실패는 화면이 인라인으로 그린다. 팝업 금지
- 알림은 `notify.*` 한 창구로만. `Alert`·토스트 직접 호출 금지

## 문장·enum
- 사용자에게 보이는 문장은 전부 각 도메인 `enums/messages.ts` 의 `*Messages` enum 에 모은다. 인라인 문자열 금지
- enum 선언은 각 도메인 `enums/` 에만 둔다. 멤버는 `UPPER_SNAKE_CASE`
- 닫힌 값 집합은 문자열 리터럴 union 대신 enum
- 도메인 낱말: 실물 종이든 앱에 저장된 기록이든 **용지** 하나로 부른다 — 사용자에게 보이는 문장·주석·테스트 이름 전부. '티켓' 금지(코드 식별자 `Ticket`·`ticketService` 는 유지). **게임** = 번호 6개 한 줄, **장** = 용지 세는 단위

## 타입
- `any` 금지. `unknown` 은 사유 주석을 달고 즉시 좁힌다
- DTO 필드 이름은 서버 계약 그대로 둔다 (`drwNo`·`bnusNo` 개명 금지)
- 습관적 `?` 금지. nullable 마다 "왜 없음이 가능한지" 주석
- `object`·`Record<string, unknown>` 으로 데이터를 뭉개지 않는다

## 이름·스타일
- 컴포넌트 `PascalCase.tsx`, 그 외 `camelCase.ts`. JSX 없으면 `.ts`
- default export 는 화면만. hooks·services·api·lib·types 는 named
- 축약 금지 (`btn`·`res`·`tk` 대신 `button`·`result`·`ticket`). `data`·`info`·`temp` 류 금지
- 불리언은 `is`/`has`/`can` 접두어. 핸들러는 `handleX`, props 콜백은 `onX`
- 스타일 정의는 컴포넌트에 두지 않고 `Foo.styles.ts` 로 뺀다
- 색·간격·반경·글자 크기는 `src/common/design/tokens.ts` 에서 가져온다. 하드코딩 금지

## 상한
함수 50줄, 파일 250줄, 중첩 3단계, 인자 4개. 넘으면 쪼갠다.

## 테스트 필수 영역
- 도메인 규칙(로또 판정·회차 `src/common/lib/`, QR `src/ticket/lib/`) — 전부
- `src/draw/services/drawService.ts` — 성공 / 추첨 전 / 실패 3케이스
- UI 스냅샷 테스트는 만들지 않는다

## 최소 구현 원칙 (ponytail)
표준 라이브러리 → 플랫폼 기능 → 라이브러리 순으로 찾는다.
"나중에 필요할 것 같아서" 만드는 추상화·설정·플래그 금지. 미룬 것은 `// ponytail: <이유>` 주석.

## 기획 제약 (코드로 강제)
- 낙첨에 경고색·아이콘·위로 문구를 쓰지 않는다
- `palette.highlight` 는 1·2등에만 (`isHighlightRank`)
- 햅틱은 당첨 확인 시점 한 곳(`useDrawCheck`)에서만
- 전체 화면 로딩, 조회 실패 팝업 금지

## 에이전트 스킬

- 스킬은 `.claude/agent-skills`(git submodule)에 있고 `.claude/skills` 의 링크로 읽는다.
- `.claude/skills` 의 링크가 끊겨 있으면 `git submodule update --init` 을 먼저 실행한다.
- 링크하는 그룹은 `common typescript react react-native` 다. React Query 를 쓰지 않으므로
  `layer-domain-hooks-use-query`, `layer-domain-hooks-use-mutation` 은 링크하지 않는다.
  `apply.sh` 를 다시 돌리면 이 둘이 다시 생기니 지운다.
- 스킬과 이 문서가 어긋나면 이 문서를 따른다. 스킬 본문은 여기서 고치지 않는다.

## 검사 명령

- 타입 검사: `npm run typecheck`
- lint: `npm run lint`
- 테스트: `npm run test`
- 화면 흐름 E2E(`npm run e2e`)는 몇 분이 걸린다. 사용자가 요청할 때만 돌린다.

## 사용자가 이끌 일

아래는 에이전트가 먼저 바꾸지 않는다. 바꿀 까닭이 생기면 선택지를 보이고 사용자가 정한다.

- 시작 흐름: `index.js`, `App.tsx`, `src/app/lib/prepareApp.ts`, 첫 화면을 고르는 Bootstrap 화면
- 권한: 카메라, 알림, Android 정시 알람(`SCHEDULE_EXACT_ALARM`)을 묻는 시점과 `app.json` 의 권한 문구
- API 필드: 동행복권 회차 조회 응답의 DTO(`src/draw/types`). 필드 이름은 서버 그대로 둔다
- 빌드/배포 설정: `app.json`, `app.config.ts`, `.env` 의 AdMob id, prebuild, EAS

## 기기에서만 확인되는 것

타입 검사, 테스트, 웹 번들 E2E 로는 아래가 증명되지 않는다. 확인하지 못했으면 보고에 그렇게 적는다.

- 카메라로 실물 용지의 QR 을 읽는 것
- 추첨 알림의 예약과 울리는 시각
- 당첨 확인 때의 햅틱
- AdMob 실제 광고(개발 빌드는 테스트 광고, 웹 번들은 대역)
- 앱 아이콘과 네이티브 스플래시(`ios/`, `android/` 를 다시 만들고 빌드해야 바뀐다)
- 레이아웃, 색, 애니메이션(겹침과 깜빡임은 캡처나 실기동으로만 보인다)

## 이미 쓰는 방식

- 서버 요청: `src/common/lib/apiClient.ts` 의 `getJson` 하나를 거친다. 부르는 곳은 `src/draw/api/draw.ts` 다
- 사용자 안내: 문장은 각 도메인 `enums/messages.ts` 에 두고 화면 안에 인라인으로 그린다. 토스트와 팝업은 없다
- 기기 저장: SQLite. 연결과 스키마는 `src/common/storage/database.ts`, 읽기/쓰기는 도메인별 `storage/*Storage.ts`
- 오류 구분: 예상된 갈래는 결과 enum 이나 판별 유니온으로 돌려주고, 진짜 실패만 `ServiceError` 로 던진다
