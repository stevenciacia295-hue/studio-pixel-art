import { beforeEach, describe, expect, it } from 'vitest'
import { emptyBriefValues } from '../types/brief'
import { clearBriefDraft, loadBriefDraft, saveBriefDraft } from './storage'

describe('brief draft storage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('returns null when no draft exists', () => {
    expect(loadBriefDraft()).toBeNull()
  })

  it('saves and restores draft values', () => {
    saveBriefDraft({ ...emptyBriefValues, name: 'Rani' })

    expect(loadBriefDraft()).toMatchObject({ name: 'Rani' })
  })

  it('clears the saved draft', () => {
    saveBriefDraft({ ...emptyBriefValues, name: 'Rani' })
    clearBriefDraft()

    expect(loadBriefDraft()).toBeNull()
  })
})
