import { inspectQr, registerManual, type InspectOutcome } from '../services/ticketService';
import { readTickets } from '../storage/ticketStorage';
import { getDatabase } from '../../common/storage/database';
import type { SQLiteDatabase } from 'expo-sqlite';
import { currentRound } from '../../common/lib/round';
import { RegisterTicketResult } from '../../common/enums/results';
import { GameLabel, PickMode, TicketSource } from '../../common/enums/lotto';
import type { Game, Ticket } from '../../common/types/lotto';

const RAW_QR: string = 'http://m.dhlottery.co.kr/?v=1157q030811243340m071219263145';

const saved: Ticket = {
  id: 'ticket-1',
  round: 1157,
  registeredAt: '2026-08-08T00:00:00.000Z',
  name: '',
  source: TicketSource.QR,
  games: [
    { label: GameLabel.A, mode: PickMode.AUTO, numbers: [3, 8, 11, 24, 33, 40] },
    { label: GameLabel.B, mode: PickMode.MANUAL, numbers: [7, 12, 19, 26, 31, 45] },
  ],
};

describe('inspectQr', () => {
  it('처음 보는 용지면 저장하지 않고 내용만 돌려준다', () => {
    const outcome: InspectOutcome = inspectQr(RAW_QR, []);
    expect(outcome).toMatchObject({
      result: RegisterTicketResult.OK,
      parsed: { round: 1157, games: [{ label: GameLabel.A }, { label: GameLabel.B }] },
    });
  });

  it('같은 회차·같은 번호는 중복', () => {
    const outcome: InspectOutcome = inspectQr(RAW_QR, [saved]);
    expect(outcome).toEqual({ result: RegisterTicketResult.DUPLICATED, duplicatedTicket: saved });
  });

  it('형식이 다르면 INVALID_QR', () => {
    expect(inspectQr('https://example.com', []).result).toBe(RegisterTicketResult.INVALID_QR);
  });

  it('아직 판매되지 않은 미래 회차는 FUTURE_ROUND', () => {
    const futureQr: string = 'http://m.dhlottery.co.kr/?v=9999q030811243340';
    expect(inspectQr(futureQr, [])).toEqual({ result: RegisterTicketResult.FUTURE_ROUND });
  });
});

describe('registerManual', () => {
  const games: Game[] = [{ label: GameLabel.A, mode: PickMode.MANUAL, numbers: [1, 2, 3, 4, 5, 6] }];

  beforeEach(async () => {
    const database: SQLiteDatabase = await getDatabase();
    await database.execAsync('DELETE FROM tickets;');
  });

  it('지난 회차 용지도 그 회차로 저장한다', async () => {
    const pastRound: number = currentRound() - 3;
    expect((await registerManual(pastRound, games, [])).result).toBe(RegisterTicketResult.OK);
    const [registered] = await readTickets();
    expect(registered.round).toBe(pastRound);
  });

  it('아직 판매되지 않은 미래 회차는 FUTURE_ROUND', async () => {
    expect((await registerManual(currentRound() + 1, games, [])).result).toBe(RegisterTicketResult.FUTURE_ROUND);
    expect(await readTickets()).toEqual([]);
  });
});
