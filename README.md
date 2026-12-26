# 행운의 로또 알림

로또 용지의 QR 을 찍어 두면, 추첨 뒤 앱을 열 때 당첨 여부를 자동으로 확인해 주는 개인용 기록 앱이다.

서버·로그인·계정이 없다. 용지와 추첨 결과는 기기 안에만 저장한다.

Expo SDK 57(React Native 0.86) · TypeScript · React Navigation · SQLite 로 만들었다.

## 목차

- [화면](docs/SCREENS.md) — 화면별 캡처와 하는 일
- [실행](docs/GETTING_STARTED.md) — 설치, Expo Go, 네이티브 빌드, 채워야 할 값
- [구조](docs/STRUCTURE.md) — 폴더와 도메인
- [저장](docs/STORAGE.md) — 기기 안 SQLite 테이블
- [용지 QR](docs/TICKET_QR.md) — QR 에 담긴 정보와 파싱 규칙
- [테스트 케이스](docs/TEST_CASES.md) — 화면 기능별 확인 목록
- [개인정보처리방침](docs/PRIVACY.md) — 앱 설정 화면과 스토어가 가리키는 문서
- [E2E](e2e/README.md) — 웹 번들로 화면 흐름을 돌리는 하네스
- [코드 규칙](CLAUDE.md) — 레이어, 화면 무상태, 결과 enum, 메시지 enum

### 이전 기록

아래 셋은 지금 화면으로 바뀌기 전에 쓴 문서다. 화면 구성·전면 광고·디자인 원본에 관한 서술이 지금 코드와 다르다.

- [docs/HANDOFF.md](docs/HANDOFF.md) — 화면별 작업 지시와 그때의 구현 상태
- [docs/DESIGN_TO_RN.md](docs/DESIGN_TO_RN.md) — 디자인 → RN 전환 규칙, 광고 슬롯·API·빌드 체크리스트
- [docs/QA_CHECKLIST.md](docs/QA_CHECKLIST.md) — 시뮬레이터에서 손으로 확인하는 목록과 그때의 실행 결과
