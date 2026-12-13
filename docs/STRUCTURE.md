# 구조

[목차로 돌아가기](../README.md)

도메인이 최상위, 계층(screens·components·hooks·services·api·storage·lib·enums·types)은 그 아래다.

참조는 `screens → hooks → services → api·storage → lib` 한 방향이다. 규칙의 정본은 [CLAUDE.md](../CLAUDE.md) 다.

```
index.js          진입 파일 — prepareApp 을 가져오고 App 을 등록한다
App.tsx           루트 컴포넌트 — Providers 로 Router 를 감싸 그리기만 한다
src/app/          Providers.tsx(전역 프로바이더) · providerConfig.ts(딥링크 매핑) · Router.tsx(Stack 선언) · lib/prepareApp.ts(시작 1회 준비)
src/ticket/       용지 핵심 — 저장·ticketService·QR 파싱, 용지 카드·넘기기·삭제 확인·받는 방법 시트 (scan·manual·home 이 소비)
src/scan/         QR 스캔 화면 — 카메라·확인 시트·중복 안내·카메라 권한 거부 안내
src/manual/       번호 직접 입력 화면 — 게임 탭·번호 칸·번호판
src/draw/         회차 조회·당첨 판정 — drawService, 동행복권 조회, 추첨 현황, 축하 연출
src/alert/        추첨 결과 알림 — 권한·주간 예약, 첫 저장 뒤 알림 묻기
src/round/        회차 이동·회차 선택 시트 — 회차 목록·내가 구매한 회차 필터
src/home/         홈 화면 조립 — useHome, 홈 조각 컴포넌트 (ticket·draw·round 를 소비)
src/onboarding/   진입 판정·온보딩 — Bootstrap·Onboarding 화면
src/settings/     설정·라이선스 화면 — 알림 켜기/끄기·화면 모드·글자 크기
src/common/       여러 도메인이 쓰는 것 — 로또 규칙·회차 주기·HTTP·ServiceError·
                  번호 공·버튼·시트·탭·아이콘·디자인 토큰·내장 DB(SQLite)
src/ads/          AdMob 배너 (자기완결 선택 모듈)
assets/           앱 아이콘·스플래시·로고·아이콘 PNG·온보딩 그림·라이선스 목록
scripts/          자산 생성기 — 아이콘 PNG(make-icons)·온보딩 그림(make-onboarding-shots)·
                  문서용 캡처(make-doc-shots)·라이선스 목록(make-licenses)
stubs/            실행 환경에 없는 모듈의 대역 (AdMob·SQLite)
e2e/              웹 번들로 화면 흐름을 돌리는 하네스와 캡처
docs/             문서와 문서용 캡처(images/)
```

## 화면과 주소

화면 목록은 `src/app/Router.tsx`, 딥링크 매핑은 `src/app/providerConfig.ts` 에 있다. 화면을 더하면 둘을 함께 늘린다.

| 화면 | 파일 | 주소 |
|---|---|---|
| 진입 판정 | `src/onboarding/screens/Bootstrap.tsx` | `/` |
| 온보딩 | `src/onboarding/screens/Onboarding.tsx` | `/onboarding` |
| 홈 | `src/home/screens/Home.tsx` | `/home` |
| 스캔 | `src/scan/screens/Scan.tsx` | `/scan` |
| 직접 입력 | `src/manual/screens/Manual.tsx` | `/manual` |
| 설정 | `src/settings/screens/Settings.tsx` | `/settings` |
| 라이선스 | `src/settings/screens/Licenses.tsx` | `/licenses` |
