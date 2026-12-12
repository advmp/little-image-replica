import { describe, expect, it } from 'vitest';
import { passwordMatches } from '@/lib/password';

describe('shared site password comparison', () => {
  it('accepts the exact password', () => {
    expect(passwordMatches('correct horse battery staple', 'correct horse battery staple')).toBe(true);
  });

  it('rejects a different password of the same length', () => {
    expect(passwordMatches('correct horse battery staplf', 'correct horse battery staple')).toBe(false);
  });

  it('rejects a password with a different length without throwing', () => {
    expect(passwordMatches('short', 'a much longer expected password')).toBe(false);
  });
});
