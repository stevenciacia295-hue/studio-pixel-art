import type { BriefFormValues } from '../types/brief'

function valueOrDash(value: string): string {
  const trimmed = value.trim()
  return trimmed || '-'
}

export function formatBrief(values: BriefFormValues): string {
  return [
    'Brief Aset Khusus',
    '',
    `Nama: ${valueOrDash(values.name)}`,
    `Email: ${valueOrDash(values.email)}`,
    `WhatsApp: ${valueOrDash(values.whatsapp)}`,
    `Jenis aset: ${valueOrDash(values.assetType)}`,
    `Gaya visual: ${valueOrDash(values.style)}`,
    `Target waktu: ${valueOrDash(values.deadline)}`,
    `Referensi: ${valueOrDash(values.references)}`,
    '',
    'Deskripsi:',
    valueOrDash(values.description),
  ].join('\n')
}

export function formatBriefSubject(values: BriefFormValues): string {
  return `Brief aset khusus — ${values.name.trim() || 'tanpa nama'}`
}
