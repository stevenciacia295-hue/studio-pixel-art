import type { BriefErrors, BriefFormValues } from '../types/brief'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const whatsappPattern = /^[+\d][\d\s()-]{7,}$/

export function validateBrief(values: BriefFormValues): BriefErrors {
  const errors: BriefErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const whatsapp = values.whatsapp.trim()
  const assetType = values.assetType.trim()
  const description = values.description.trim()

  if (!name) {
    errors.name = 'Nama wajib diisi.'
  }

  if (!email) {
    errors.email = 'Email wajib diisi.'
  } else if (!emailPattern.test(email)) {
    errors.email = 'Format email tidak valid.'
  }

  if (whatsapp && !whatsappPattern.test(whatsapp)) {
    errors.whatsapp = 'Nomor WhatsApp tidak valid.'
  }

  if (!assetType) {
    errors.assetType = 'Jenis aset wajib dipilih.'
  }

  if (description.length < 20) {
    errors.description = 'Deskripsi minimal 20 karakter.'
  }

  return errors
}

export function hasValidationErrors(errors: BriefErrors): boolean {
  return Object.values(errors).some((message) => Boolean(message))
}
