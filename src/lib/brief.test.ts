import { describe, expect, it } from 'vitest'
import { emptyBriefValues } from '../types/brief'
import { formatBrief, formatBriefSubject } from './brief'

const completeBrief = {
  ...emptyBriefValues,
  name: 'Rani',
  email: 'rani@example.com',
  whatsapp: '+62 812-3456-7890',
  assetType: 'Sprite karakter',
  style: 'Pixel art retro',
  description: 'Membutuhkan sprite karakter untuk prototype game.',
  deadline: ' placeholder target ',
  references: 'PLACEHOLDER: tautan referensi',
}

describe('formatBrief', () => {
  it('formats every field with an Indonesian label', () => {
    const result = formatBrief(completeBrief)

    expect(result).toContain('Nama: Rani')
    expect(result).toContain('Email: rani@example.com')
    expect(result).toContain('WhatsApp: +62 812-3456-7890')
    expect(result).toContain('Jenis aset: Sprite karakter')
    expect(result).toContain('Gaya visual: Pixel art retro')
    expect(result).toContain('Target waktu: placeholder target')
    expect(result).toContain('Referensi: PLACEHOLDER: tautan referensi')
    expect(result).toContain('Deskripsi:')
    expect(result).toContain('Membutuhkan sprite karakter untuk prototype game.')
  })

  it('uses a dash for empty fields', () => {
    const result = formatBrief(emptyBriefValues)

    expect(result).toContain('Nama: -')
    expect(result).toContain('WhatsApp: -')
  })
})

describe('formatBriefSubject', () => {
  it('uses the submitted name', () => {
    expect(formatBriefSubject(completeBrief)).toBe('Brief aset khusus — Rani')
  })

  it('has a fallback when the name is empty', () => {
    expect(formatBriefSubject(emptyBriefValues)).toBe(
      'Brief aset khusus — tanpa nama',
    )
  })
})
