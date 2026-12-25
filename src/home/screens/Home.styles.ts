import { space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const homeStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.canvas },
  /** 좌우로 끌어 회차를 옮기는 영역 — 스크롤 내용 전체 */
  swipeArea: { flex: 1 },
  // 스크롤 끝과 아래 광고 사이에도 여백을 둔다
  scroll: { paddingBottom: space.xl },
  drawTabs: { marginTop: space.sm, marginHorizontal: space.screen },
  cta: { paddingTop: space.xl, paddingHorizontal: space.screen },
  settings: { paddingTop: space.md, paddingHorizontal: space.screen },
});
