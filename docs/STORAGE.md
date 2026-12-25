# 저장

[목차로 돌아가기](../README.md)

서버도 계정도 없다. 기록은 전부 기기 안 **SQLite** (`lotto-log.db`) 에 있다.

| 테이블 | 담는 것 |
|---|---|
| `tickets` | 용지 한 장 (회차·등록 시각·등록 경로·붙인 이름) |
| `games` | 용지 안의 게임. 용지를 지우면 `ON DELETE CASCADE` 로 함께 지워진다 |
| `draws` | 조회해 둔 회차의 당첨번호·등수별 당첨금·등수별 당첨 게임 수. 한 번 받아 두면 오프라인에서도 판정한다 |
| `settings` | 온보딩 완료·화면 모드·글자 크기·알림을 물었는지 같은 단일 값 |

스키마는 `src/common/storage/database.ts` 한 곳에만 있다.

회차 데이터를 앱에 심어 두지 않으므로 설치 직후에는 조회가 되어야 판정할 수 있다.

읽기·쓰기는 도메인마다 `storage/` 의 `*Storage.ts` 가 맡는다 — `ticket/storage/ticketStorage.ts`, `draw/storage/drawStorage.ts`,
`common/storage/settingsStorage.ts`.
