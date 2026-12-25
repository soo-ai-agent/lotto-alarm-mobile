import { useEffect, useState } from 'react';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { useTicketStore, type TicketStore } from '../../ticket/hooks/useTicketStore';
import { useDrawCheck, type DrawCheck } from '../../draw/hooks/useDrawCheck';
import { useDrawTab, type DrawTabView } from '../../draw/hooks/useDrawTab';
import {
  useRoundSelect, type RoundNavView, type RoundSelect, type RoundSelectSheetView
} from '../../round/hooks/useRoundSelect';
import { useRoundSwipe, type RoundSwipeHandlers } from '../../round/hooks/useRoundSwipe';
import { useMyTickets, type MyTicketsView } from './useMyTickets';
import { useNow } from './useNow';
import { usePullToRefresh, type PullToRefresh } from './usePullToRefresh';
import { currentRound } from '../../common/lib/round';
import { toDrawState } from '../../common/lib/lottoRules';
import { toDrawPanel, type DrawPanelContent } from '../../draw/lib/drawPanel';
import { DrawPanelKind, DrawTab } from '../../draw/enums/drawPanel';
import { DrawStatus } from '../../common/enums/lotto';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import type { CelebrationState, DrawState, Ticket } from '../../common/types/lotto';
import type { SelectOption } from '../../common/types/selectOption';

export interface HomeView extends PullToRefresh {
  /** 저장된 용지를 읽기 전(빈 상태가 잠깐 보였다 사라지지 않게)과 당첨금액 탭에서는 내 용지를 그리지 않는다 */
  isMyTicketsVisible: boolean;
  roundNav: RoundNavView;
  /** 화면을 좌우로 끌어 회차를 옮긴다 */
  roundSwipe: RoundSwipeHandlers;
  roundSelectSheet: RoundSelectSheetView;
  /** 세부 메뉴는 추첨이 끝난 회차에만 보인다 — 아니면 빈 목록 */
  drawTabs: SelectOption[];
  drawPanel: DrawPanelContent;
  myTickets: MyTicketsView;
  isAdVisible: boolean;
  celebrationState: CelebrationState;
  onRetry: () => void;
  onDismissCelebration: () => void;
  onOpenScan: () => void;
  onOpenSettings: () => void;
}

export function useHome(): HomeView {
  const navigation: StackNavigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, Route.HOME>>();
  const ticketStore: TicketStore = useTicketStore();
  const drawCheck: DrawCheck = useDrawCheck();
  const drawTab: DrawTabView = useDrawTab();
  const [isReady, setIsReady] = useState(false);
  const now: Date = useNow();
  const thisRound: number = currentRound(now);
  const roundSelect: RoundSelect = useRoundSelect(
    ticketStore.tickets, drawCheck.draws, thisRound, params?.round ?? thisRound,
  );
  const round: number = roundSelect.selectedRound;
  const roundSwipe: RoundSwipeHandlers = useRoundSwipe(roundSelect.nav);
  const { loadRound } = drawCheck;

  const runCheck = (registeredTicketId: string): Promise<void> => {
    return checkAllDraws(ticketStore, drawCheck, registeredTicketId);
  };

  useEffect(() => {
    // 방금 저장한 용지는 처음 한 번만 연출 대상이다 — 당겨서 새로고침에는 넘기지 않는다
    void runCheck(params?.registeredTicketId ?? '').finally(() => setIsReady(true));
    // 다시 판정은 당겨서 새로고침(refresh)이 맡는다 — runCheck 가 바뀌어도 여기서는 다시 돌리지 않는다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    void loadRound(round);
  }, [round, loadRound]);

  const pullToRefresh: PullToRefresh = usePullToRefresh(() => runCheck(''));
  const roundTickets: Ticket[] = ticketStore.tickets.filter((ticket) => ticket.round === round);
  const isChecking: boolean = drawCheck.checkingRounds.includes(round);
  const drawState: DrawState = toDrawState(drawCheck.draws, round, isChecking);
  const drawPanel: DrawPanelContent = toDrawPanel({
    round, now, hasTicket: roundTickets.length > 0, drawState, tab: drawTab.tab,
    hasFetchFailed: drawCheck.inlineErrorMessage !== '',
  });
  const myTickets: MyTicketsView = useMyTickets({
    round, tickets: roundTickets, drawState,
    requestedTicketId: params?.ticketId ?? params?.registeredTicketId ?? '',
    onChanged: () => void ticketStore.load(),
  });

  const isPrizesTab: boolean = drawState.status === DrawStatus.DRAWN && drawTab.tab === DrawTab.PRIZES;
  const isMyTicketsVisible: boolean = isReady && !isPrizesTab;

  let drawTabs: SelectOption[] = [];
  if (drawState.status === DrawStatus.DRAWN) {
    drawTabs = drawTab.tabs;
  }
  const isSheetOpen: boolean =
    roundSelect.sheet.isVisible || myTickets.ticketRename.state.isOpen || myTickets.ticketDelete.state.isOpen ||
    myTickets.payoutGuide.state.isOpen;
  // 조회에 실패했거나 시트·축하 연출이 떠 있는 동안에는 광고를 보이지 않는다
  const hasFetchFailureNotice: boolean = drawPanel.kind === DrawPanelKind.NOTICE && drawPanel.canRetry;
  const isAdVisible: boolean = !hasFetchFailureNotice && !isSheetOpen && !drawCheck.celebrationState.isShown;

  return {
    isMyTicketsVisible, roundNav: roundSelect.nav, roundSwipe, roundSelectSheet: roundSelect.sheet, drawTabs, drawPanel, myTickets,
    isAdVisible, celebrationState: drawCheck.celebrationState,
    ...pullToRefresh,
    onRetry: () => void runCheck(''),
    onDismissCelebration: drawCheck.dismissCelebration,
    onOpenScan: () => navigation.navigate(Route.SCAN, { round }),
    onOpenSettings: () => navigation.navigate(Route.SETTINGS),
  };
}

/** 용지·당첨번호를 다시 읽고 판정한다 — 조회에 실패하면 추첨 현황 자리가 알린다 */
async function checkAllDraws(
  ticketStore: TicketStore,
  drawCheck: DrawCheck,
  registeredTicketId: string,
): Promise<void> {
  const [tickets, draws] = await Promise.all([ticketStore.load(), drawCheck.load()]);
  await drawCheck.checkPending(tickets, draws, registeredTicketId);
}
