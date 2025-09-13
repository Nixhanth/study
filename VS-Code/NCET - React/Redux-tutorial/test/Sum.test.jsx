import { describe, it, expect } from 'vitest';
import sum from './Sum.jsx'; 

describe('sum()', () => {
  it('adds 1 + 3 to equal 4', () => {
    expect(sum(1, 3)).toBe(4);
  });
});