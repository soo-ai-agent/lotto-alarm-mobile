import { toTicketName } from '../lib/ticketName';

describe('용지 이름 다듬기', () => {
  it('앞뒤 공백을 뗀다', () => {
    expect(toTicketName('  회사 동료와  ')).toBe('회사 동료와');
  });

  it('12자에서 자른다', () => {
    expect(toTicketName('가나다라마바사아자차카타파하')).toBe('가나다라마바사아자차카타');
  });

  it('공백뿐이면 이름 없음이다', () => {
    expect(toTicketName('   ')).toBe('');
  });
});
