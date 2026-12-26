import type { Details } from '../pages/register-page';

export function newCustomer(changes: Partial<Details> = {}): Details {
  const defaults: Details = {
    name: 'Priya Sharma',
    email: `priya.${Date.now()}@example.com`,
    gender: 'Female',
    birthday: '1995-08-21',
    password: 'Welcome@123',
    repeat: 'Welcome@123',
  };
  for (const field of Object.keys(changes)) {
    if (!(field in defaults)) throw new Error(`Unknown field in the table: "${field}"`);
  }
  return { ...defaults, ...changes };
}
