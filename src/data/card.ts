import type { Card } from '../pages/checkout-page';

export function testCard(changes: Partial<Card> = {}): Card {
  return { number: '4111111111111111', name: 'Demo User', expiry: '12/30', cvv: '123', ...changes };
}
