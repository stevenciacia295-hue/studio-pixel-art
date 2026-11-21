import { describe, expect, it } from 'vitest'
import { buildEmailLink, hasConfiguredEmail } from './email'

describe('buildEmailLink', () => {
  it('encodes subject and body', () => {
    const link = buildEmailLink(
      'Subjek & uji',
      'Baris pertama\nBaris kedua',
      'rani@example.com',
    )
    const url = new URL(link)

    expect(link).toMatch(/^mailto:rani@example\.com\?/)
    expect(url.searchParams.get('subject')).toBe('Subjek & uji')
    expect(url.searchParams.get('body')).toBe('Baris pertama\nBaris kedua')
  })

  it('omits a placeholder recipient', () => {
    expect(hasConfiguredEmail('PLACEHOLDER: Email')).toBe(false)
    expect(buildEmailLink('Subjek', 'Isi', 'PLACEHOLDER: Email')).toMatch(
      /^mailto:\?/,
    )
  })
})
