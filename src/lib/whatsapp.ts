import { siteConfig } from '../config/site'

export function buildWhatsAppLink(
  message: string,
  phoneNumber: string = siteConfig.whatsappNumber,
): string {
  const digits = phoneNumber.replace(/\D/g, '')
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits
  const recipient = normalized.length >= 8 ? normalized : ''
  const url = new URL(`https://wa.me/${recipient}`)

  url.search = new URLSearchParams({ text: message }).toString()

  return url.toString()
}
