import { describe, it, expect } from 'vitest'
import { estimateTokens, estimateCost, formatYen } from './tokens'

describe('estimateTokens', () => {
  it('returns 0 for empty string', () => {
    expect(estimateTokens('')).toBe(0)
  })

  it('estimates reasonable values for mixed text', () => {
    const t = 'こんにちは world' // CJK + ASCII
    const v = estimateTokens(t)
    expect(v).toBeGreaterThan(0)
    expect(v).toBeLessThan(20)
  })

  it('returns >=1 for non-empty', () => {
    expect(estimateTokens('a')).toBeGreaterThanOrEqual(1)
  })
})

describe('estimateCost', () => {
  it('computes cost correctly', () => {
    expect(estimateCost(1000, 10000)).toBe(10)
    expect(estimateCost(0, 10000)).toBe(0)
  })
})

describe('formatYen', () => {
  it('formats zero and whole yen amounts', () => {
    expect(formatYen(0)).toBe('¥0')
    expect(formatYen(1234)).toBe('¥1,234')
  })

  it('keeps meaningful decimals for small amounts', () => {
    expect(formatYen(0.004)).toBe('¥0.004')
    expect(formatYen(12.5)).toBe('¥12.50')
  })

  it('falls back to ¥0 for non-finite values', () => {
    expect(formatYen(NaN)).toBe('¥0')
    expect(formatYen(Infinity)).toBe('¥0')
  })
})
