import { siteConfig } from '../config/site'

export function hasConfiguredEmail(email: string = siteConfig.email): boolean {
  return email.includes('@')
}

export function buildEmailLink(
  subject: string,
  body: string,
  email: string = siteConfig.email,
): string {
  const recipient = hasConfiguredEmail(email) ? email : ''
  const params = new URLSearchParams({ subject, body })

  return `mailto:${recipient}?${params.toString()}`
}
