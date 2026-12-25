import { useWindowDimensions, type ScrollView } from 'react-native';
import { toTicketCards, type TicketCardView } from '../../ticket/lib/ticketCards';
import { useTicketCarousel, type TicketCarousel } from '../../ticket/hooks/useTicketCarousel';
import { useTicketDelete, type TicketDeleteView } from '../../ticket/hooks/useTicketDelete';
import { useTicketRename, type TicketRenameView } from '../../ticket/hooks/useTicketRename';
import { usePayoutGuide, type PayoutGuideView } from '../../ticket/hooks/usePayoutGuide';
import { usePager, type PagerView } from '../../common/hooks/usePager';
import { ticketPageWidth } from '../../ticket/lib/ticketCarouselLayout';
import { fillMessage } from '../../common/lib/fillMessage';
import { countWonTickets, sortForHome } from '../lib/homeTickets';
import { EmptyTicketsMessages, HomeMessages } from '../enums/messages';
import { DrawStatus } from '../../common/enums/lotto';
import type { RefObject } from 'react';
import type { DrawState, Ticket } from '../../common/types/lotto';

export interface MyTicketsView {
  /** '내 용지' — 2장 이상이면 '내 용지 3장' */
  title: string;
  /** 2장 이상이고 당첨 용지가 있을 때만 '당첨 1장', 아니면 빈 문자열 */
  wonLabel: string;
  /** 용지가 없을 때 찍으면 얻는 것 — 추첨 전과 뒤가 다르다 */
  emptyTitle: string;
  cards: TicketCardView[];
  selectedIndex: number;
  pagerRef: RefObject<ScrollView | null>;
  pager: PagerView;
  ticketRename: TicketRenameView;
  ticketDelete: TicketDeleteView;
  payoutGuide: PayoutGuideView;
}

interface MyTicketsSource {
  round: number;
  /** 이 회차에 등록한 용지 */
  tickets: Ticket[];
  drawState: DrawState;
  /** 스캔의 '홈에서 보기' 나 방금 저장이 넘긴 용지 — 그 장을 먼저 보여 준다. 없으면 빈 문자열(첫 장) */
  requestedTicketId: string;
  /** 용지를 지우거나 이름을 바꾼 뒤 — 저장된 용지를 다시 읽는다 */
  onChanged: () => void;
}

/** 홈의 내 용지 — 옆으로 넘겨 한 장씩 보고, 카드에서 지우거나 당첨금 받는 방법을 연다 */
export function useMyTickets(source: MyTicketsSource): MyTicketsView {
  const { round, tickets, drawState, requestedTicketId, onChanged } = source;
  const { width: windowWidth } = useWindowDimensions();
  const cards: TicketCardView[] = toTicketCards(sortForHome(tickets, drawState), drawState);
  const carousel: TicketCarousel = useTicketCarousel(cards, requestedTicketId);
  const { pagerRef, pager } = usePager(carousel.selectedIndex, carousel.onSwipeTo, ticketPageWidth(windowWidth));
  const ticketRename: TicketRenameView = useTicketRename(onChanged);
  const ticketDelete: TicketDeleteView = useTicketDelete(onChanged);
  const payoutGuide: PayoutGuideView = usePayoutGuide(round);

  let title: string = HomeMessages.MY_TICKETS;
  let wonLabel: string = '';
  if (tickets.length > 1) {
    title = fillMessage(HomeMessages.MY_TICKETS_COUNT, { count: tickets.length });
    const wonCount: number = countWonTickets(tickets, drawState);
    if (wonCount > 0) {
      wonLabel = fillMessage(HomeMessages.WON_TICKETS, { count: wonCount });
    }
  }
  let emptyTitle: string = EmptyTicketsMessages.BEFORE_DRAW;
  if (drawState.status === DrawStatus.DRAWN) {
    emptyTitle = EmptyTicketsMessages.AFTER_DRAW;
  }
  return {
    title, wonLabel, emptyTitle, cards, selectedIndex: carousel.selectedIndex, pagerRef, pager, ticketRename,
    ticketDelete, payoutGuide,
  };
}
