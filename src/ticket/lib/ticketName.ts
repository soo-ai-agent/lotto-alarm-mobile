export const TICKET_NAME_MAX_LENGTH: number = 12;

/** 입력한 이름을 저장할 모양으로 다듬는다 — 앞뒤 공백을 떼고 12자에서 자른다. 빈 문자열은 이름 없음이다 */
export function toTicketName(input: string): string {
  return input.trim().slice(0, TICKET_NAME_MAX_LENGTH);
}
