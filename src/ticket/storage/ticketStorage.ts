import { fromNumberColumn, getDatabase, runInTransaction, toNumberColumn } from '../../common/storage/database';
import type { SQLiteDatabase } from 'expo-sqlite';
import { GameLabel, PickMode, TicketSource } from '../../common/enums/lotto';
import type { Game, Ticket } from '../../common/types/lotto';

interface TicketRow {
  id: string;
  round: number;
  registered_at: string;
  source: string;
  name: string;
}

interface GameRow {
  ticket_id: string;
  label: string;
  mode: string;
  numbers: string;
}

export async function readTickets(): Promise<Ticket[]> {
  const database: SQLiteDatabase = await getDatabase();
  const ticketRows: TicketRow[] = await database.getAllAsync(
    'SELECT id, round, registered_at, source, name FROM tickets ORDER BY round DESC, registered_at DESC',
  );
  const gameRows: GameRow[] = await database.getAllAsync(
    'SELECT ticket_id, label, mode, numbers FROM games ORDER BY position',
  );

  return ticketRows.map((ticketRow) => ({
    id: ticketRow.id,
    round: ticketRow.round,
    registeredAt: ticketRow.registered_at,
    source: parseEnumColumn(TicketSource, ticketRow.source, 'tickets.source'),
    name: ticketRow.name,
    games: gameRows.filter((gameRow) => gameRow.ticket_id === ticketRow.id).map(toGame),
  }));
}

export function insertTicket(ticket: Ticket): Promise<void> {
  return runInTransaction(async (database) => {
    await database.runAsync(
      'INSERT INTO tickets (id, round, registered_at, source, name) VALUES (?, ?, ?, ?, ?)',
      ticket.id,
      ticket.round,
      ticket.registeredAt,
      ticket.source,
      ticket.name,
    );
    for (const [position, game] of ticket.games.entries()) {
      await database.runAsync(
        'INSERT INTO games (ticket_id, position, label, mode, numbers) VALUES (?, ?, ?, ?, ?)',
        ticket.id,
        position,
        game.label,
        game.mode,
        toNumberColumn(game.numbers),
      );
    }
  });
}

export async function updateTicketName(id: string, name: string): Promise<void> {
  const database: SQLiteDatabase = await getDatabase();
  await database.runAsync('UPDATE tickets SET name = ? WHERE id = ?', name, id);
}

export async function deleteTicket(id: string): Promise<void> {
  const database: SQLiteDatabase = await getDatabase();
  await database.runAsync('DELETE FROM tickets WHERE id = ?', id);
}

function toGame(row: GameRow): Game {
  return {
    label: parseEnumColumn(GameLabel, row.label, 'games.label'),
    mode: parseEnumColumn(PickMode, row.mode, 'games.mode'),
    numbers: fromNumberColumn(row.numbers),
  };
}

// 되읽은 문자열이 enum 값인지 경계에서 검증한다 — DB 가 깨져 있으면 조용히 틀린 화면 대신 여기서 멈춘다
function parseEnumColumn<T extends string>(enumObject: Record<string, T>, raw: string, column: string): T {
  for (const value of Object.values(enumObject)) {
    if (value === raw) {
      return value;
    }
  }
  throw new Error(`${column} 컬럼에 알 수 없는 값이 있어요: ${raw}`);
}
