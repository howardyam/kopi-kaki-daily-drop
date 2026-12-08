import { describe, expect, it } from 'vitest'

// R12 / E41: Load every source file in src/ as raw text via Vite (no @types/node needed)
const allSrcFiles = import.meta.glob<string>('./**/*.{ts,vue,json,css}', {
  query: '?raw',
  import: 'default',
  eager: true,
})

describe('copy guard (R12, E41)', () => {
  it('never contains the forbidden word anywhere in src/ (excluding test files)', () => {
    const forbidden = /gamification/i
    const checked = Object.entries(allSrcFiles).filter(([path]) => !path.endsWith('.test.ts'))
    expect(checked.length).toBeGreaterThan(5)

    const offenders = checked
      .filter(([, content]) => forbidden.test(content))
      .map(([path]) => path)

    expect(offenders).toEqual([])
  })
})
