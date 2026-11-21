import type { BriefField, BriefFormValues } from '../types/brief'

const draftKey = 'studio-pixel-art:brief-draft:v1'

const fields: BriefField[] = [
  'name',
  'email',
  'whatsapp',
  'assetType',
  'style',
  'description',
  'deadline',
  'references',
]

export function loadBriefDraft(): Partial<BriefFormValues> | null {
  try {
    const raw = window.localStorage.getItem(draftKey)
    if (!raw) {
      return null
    }

    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) {
      return null
    }

    const source = parsed as Record<string, unknown>
    const draft: Partial<BriefFormValues> = {}

    for (const field of fields) {
      const value = source[field]
      if (typeof value === 'string') {
        draft[field] = value
      }
    }

    return draft
  } catch {
    return null
  }
}

export function saveBriefDraft(values: BriefFormValues): void {
  try {
    window.localStorage.setItem(draftKey, JSON.stringify(values))
  } catch {
    return
  }
}

export function clearBriefDraft(): void {
  try {
    window.localStorage.removeItem(draftKey)
  } catch {
    return
  }
}
