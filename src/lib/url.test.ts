import { describe, expect, it } from 'vitest'
import { isHttpUrl } from './url'

describe('isHttpUrl', () => {
  it('accepts http and https URLs', () => {
    expect(isHttpUrl('https://example.com')).toBe(true)
    expect(isHttpUrl('http://example.com')).toBe(true)
  })

  it('rejects placeholders and non-http protocols', () => {
    expect(isHttpUrl('PLACEHOLDER: URL itch.io')).toBe(false)
    expect(isHttpUrl('mailto:hello@example.com')).toBe(false)
    expect(isHttpUrl('')).toBe(false)
  })
})
