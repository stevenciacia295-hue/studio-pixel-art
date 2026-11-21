import { useMemo, useState } from 'react'
import PixelPanel from './PixelPanel'
import { formatBrief, formatBriefSubject } from '../lib/brief'
import { buildEmailLink, hasConfiguredEmail } from '../lib/email'
import { buildWhatsAppLink } from '../lib/whatsapp'
import type { BriefFormValues } from '../types/brief'

type BriefSummaryProps = {
  values: BriefFormValues
  onEdit: () => void
}

type CopyStatus = 'idle' | 'success' | 'error'

export default function BriefSummary({ values, onEdit }: BriefSummaryProps) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')

  const briefText = useMemo(() => formatBrief(values), [values])
  const subject = useMemo(() => formatBriefSubject(values), [values])
  const whatsappLink = useMemo(
    () => buildWhatsAppLink(briefText),
    [briefText],
  )
  const emailLink = useMemo(
    () => buildEmailLink(subject, briefText),
    [subject, briefText],
  )
  const emailAvailable = hasConfiguredEmail()

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard) {
        setCopyStatus('error')
        return
      }
      await navigator.clipboard.writeText(briefText)
      setCopyStatus('success')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <div className="space-y-6">
      <PixelPanel accent className="p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-white">Ringkasan brief</h2>
        <p className="mt-2 text-sm text-slate-200">
          Periksa kembali, lalu pilih salah satu aksi. Tidak ada pengiriman
          otomatis dari website ini.
        </p>
        <pre className="mt-5 overflow-x-auto border-2 border-ink-800 bg-ink-950 p-4 text-sm leading-relaxed whitespace-pre-wrap break-words text-slate-100">
          {briefText}
        </pre>
      </PixelPanel>

      <PixelPanel className="p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white">Kirim brief</h2>
        <div className="mt-5 flex flex-wrap gap-4">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="pixel-button pixel-button--primary"
          >
            Kirim via WhatsApp
          </a>

          <button
            type="button"
            onClick={() => {
              void handleCopy()
            }}
            className="pixel-button pixel-button--ghost"
          >
            Salin brief
          </button>

          {emailAvailable ? (
            <a href={emailLink} className="pixel-button pixel-button--ghost">
              Kirim via email
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="pixel-button pixel-button--ghost opacity-70"
            >
              Kirim via email
            </span>
          )}

          <button
            type="button"
            onClick={onEdit}
            className="text-sm font-bold text-accent-400 underline decoration-2 underline-offset-4"
          >
            Ubah brief
          </button>
        </div>

        {copyStatus !== 'idle' ? (
          <p role="status" className="mt-4 text-sm text-slate-200">
            {copyStatus === 'success'
              ? 'Brief disalin ke papan klip.'
              : 'Gagal menyalin. Silakan pilih teks brief secara manual.'}
          </p>
        ) : null}

        {!emailAvailable ? (
          <p className="mt-4 text-xs text-slate-300">
            PLACEHOLDER: alamat email belum tersedia.
          </p>
        ) : null}
      </PixelPanel>
    </div>
  )
}
