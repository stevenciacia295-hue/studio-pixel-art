import { describe, expect, it } from 'vitest'
import { buildWhatsAppLink } from './whatsapp'

describe('buildWhatsAppLink', () => {
  it('normalizes phone digits and encodes the message', () => {
    const link = new URL(buildWhatsAppLink('Halo studio', '+62 812-3456-7890'))

    expect(link.pathname).toBe('/6281234567890')
    expect(link.searchParams.get('text')).toBe('Halo studio')
  })

  it('converts a leading zero to the Indonesia country code', () => {
    const link = new URL(buildWhatsAppLink('Halo studio', '081364150038'))

    expect(link.pathname).toBe('/6281364150038')
    expect(link.searchParams.get('text')).toBe('Halo studio')
  })

  it('omits the recipient when the number is a placeholder', () => {
    const link = new URL(
      buildWhatsAppLink('Brief aset', 'PLACEHOLDER: Nomor WhatsApp'),
    )

    expect(link.pathname).toBe('/')
    expect(link.searchParams.get('text')).toBe('Brief aset')
  })

  it('encodes special characters in the message', () => {
    const link = buildWhatsAppLink('Aset & UI\nbaru')

    expect(new URL(link).searchParams.get('text')).toBe('Aset & UI\nbaru')
  })
})
