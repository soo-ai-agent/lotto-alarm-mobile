import { deleteTicket, insertTicket, readTickets, updateTicketName } from '../storage/ticketStorage';
import { GameLabel, PickMode, TicketSource } from '../../common/enums/lotto';
import { getDatabase } from '../../common/storage/database';
import type { SQLiteDatabase } from 'expo-sqlite';
import type { Ticket } from '../../common/types/lotto';

// jest 는 expo-sqlite 대신 stubs/sqlite.js(진짜 SQLite)를 써서 앱의 스키마·SQL·트랜잭션이 그대로 돈다
beforeEach(async () => {
  const database: SQLiteDatabase = await getDatabase();
  await database.execAsync('DELETE FROM tickets;');
});

const ticket: Ticket = {
  id: '1237-1',
  round: 1237,
  registeredAt: '2026-08-10T03:00:00.000Z',
  name: '',
  source: TicketSource.QR,
  games: [
    { label: GameLabel.A, mode: PickMode.AUTO, numbers: [3, 11, 17, 26, 34, 42] },
    { label: GameLabel.B, mode: PickMode.MANUAL, numbers: [1, 2, 3, 4, 5, 6] },
  ],
};

describe('용지 저장', () => {
  it('넣은 그대로 되읽는다', async () => {
    await insertTicket(ticket);
    expect(await readTickets()).toEqual([ticket]);
  });

  it('이름을 바꾸면 그 이름으로 되읽는다', async () => {
    await insertTicket(ticket);
    await updateTicketName(ticket.id, '회사 동료와');
    expect(await readTickets()).toEqual([{ ...ticket, name: '회사 동료와' }]);
  });

  it('지우면 게임까지 함께 사라진다', async () => {
    await insertTicket(ticket);
    await deleteTicket(ticket.id);
    expect(await readTickets()).toEqual([]);
  });
});
