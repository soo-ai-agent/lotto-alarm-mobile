import { deleteTicket, insertTicket, readTickets, updateTicketName } from '../storage/ticketStorage';
import { MAX_GAMES, hasSameGames, isCompleteGame } from '../../common/lib/lottoRules';
import { isSellableRound } from '../../common/lib/round';
import { toTicketName } from '../lib/ticketName';
import { parseTicketQr, type ParsedTicket } from '../lib/ticketQr';
import { RegisterTicketResult } from '../../common/enums/results';
import { TicketSource } from '../../common/enums/lotto';
import type { Game, Ticket } from '../../common/types/lotto';

export function loadTickets(): Promise<Ticket[]> {
  return readTickets();
}

export type InspectOutcome =
  | { result: RegisterTicketResult.OK; parsed: ParsedTicket }
  | { result: RegisterTicketResult.DUPLICATED; duplicatedTicket: Ticket }
  | { result: RegisterTicketResult.INVALID_QR | RegisterTicketResult.FUTURE_ROUND };

export function inspectQr(raw: string, tickets: Ticket[]): InspectOutcome {
  const parsed: ParsedTicket | null = parseTicketQr(raw);
  if (parsed === null) {
    return { result: RegisterTicketResult.INVALID_QR };
  }
  if (!isSellableRound(parsed.round)) {
    return { result: RegisterTicketResult.FUTURE_ROUND };
  }

  const duplicatedTicket: Ticket | null = findDuplicated(parsed.round, parsed.games, tickets);
  if (duplicatedTicket !== null) {
    return { result: RegisterTicketResult.DUPLICATED, duplicatedTicket };
  }
  return { result: RegisterTicketResult.OK, parsed };
}

/** 저장했으면 저장한 용지를 함께 돌려준다 — 홈이 그 용지로 당첨 연출 여부를 판정한다 */
export type RegisterOutcome =
  | { result: RegisterTicketResult.OK; ticket: Ticket }
  | { result: Exclude<RegisterTicketResult, RegisterTicketResult.OK> };

export function registerScanned(parsed: ParsedTicket, tickets: Ticket[]): Promise<RegisterOutcome> {
  return register(parsed.round, parsed.games, TicketSource.QR, tickets);
}

export async function registerManual(
  round: number,
  games: Game[],
  tickets: Ticket[],
): Promise<RegisterOutcome> {
  if (!isSellableRound(round)) {
    return { result: RegisterTicketResult.FUTURE_ROUND };
  }
  if (games.length > MAX_GAMES) {
    return { result: RegisterTicketResult.TOO_MANY_GAMES };
  }
  if (!games.every(isCompleteGame)) {
    return { result: RegisterTicketResult.INCOMPLETE_GAME };
  }
  return register(round, games, TicketSource.MANUAL, tickets);
}

async function register(
  round: number,
  games: Game[],
  source: TicketSource,
  tickets: Ticket[],
): Promise<RegisterOutcome> {
  if (findDuplicated(round, games, tickets) !== null) {
    return { result: RegisterTicketResult.DUPLICATED };
  }

  const registered: Ticket = {
    id: `${round}-${Date.now()}`,
    round,
    games,
    source,
    registeredAt: new Date().toISOString(),
    name: '',
  };
  await insertTicket(registered);
  return { result: RegisterTicketResult.OK, ticket: registered };
}

/** 빈 이름을 저장하면 이름을 지운 것이다 — 화면은 다시 순번으로 부른다 */
export function renameTicket(id: string, name: string): Promise<void> {
  return updateTicketName(id, toTicketName(name));
}

export function removeTicket(id: string): Promise<void> {
  return deleteTicket(id);
}

function findDuplicated(round: number, games: Game[], tickets: Ticket[]): Ticket | null {
  for (const ticket of tickets) {
    if (ticket.round === round && hasSameGames(ticket.games, games)) {
      return ticket;
    }
  }
  return null;
}
