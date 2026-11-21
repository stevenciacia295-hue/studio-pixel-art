import { describe, expect, it } from 'vitest'
import { emptyBriefValues } from '../types/brief'
import { hasValidationErrors, validateBrief } from './validation'

const validBrief = {
  ...emptyBriefValues,
  name: 'Rani',
  email: 'rani@example.com',
  assetType: 'Sprite karakter',
  description: 'Membutuhkan sprite karakter untuk prototype game.',
}

describe('validateBrief', () => {
  it('returns no errors for a valid brief', () => {
    expect(validateBrief(validBrief)).toEqual({})
    expect(hasValidationErrors(validateBrief(validBrief))).toBe(false)
  })

  it('flags missing required fields', () => {
    const errors = validateBrief(emptyBriefValues)

    expect(errors.name).toBeDefined()
    expect(errors.email).toBeDefined()
    expect(errors.assetType).toBeDefined()
    expect(errors.description).toBeDefined()
  })

  it('rejects invalid email and WhatsApp formats', () => {
    const errors = validateBrief({
      ...validBrief,
      email: 'bukan-email',
      whatsapp: 'abc',
    })

    expect(errors.email).toBe('Format email tidak valid.')
    expect(errors.whatsapp).toBe('Nomor WhatsApp tidak valid.')
  })

  it('rejects a description that is too short', () => {
    const errors = validateBrief({ ...validBrief, description: 'Terlalu singkat' })

    expect(errors.description).toBe('Deskripsi minimal 20 karakter.')
  })
})
