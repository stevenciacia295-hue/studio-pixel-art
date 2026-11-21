import { useState } from 'react'
import BriefForm from '../components/BriefForm'
import BriefSummary from '../components/BriefSummary'
import PageHeader from '../components/PageHeader'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import type { BriefFormValues } from '../types/brief'

export default function Brief() {
  const [submittedValues, setSubmittedValues] =
    useState<BriefFormValues | null>(null)

  useDocumentMeta(
    'Pesan Aset Khusus — Studio Pixel Art dan Aset Game',
    'Kirim brief aset game pixel art lewat WhatsApp, salin teks, atau email.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Pemesanan"
        title="Pesan Aset Khusus"
        description="Isi brief singkat, lalu kirim lewat WhatsApp, salin teks, atau kirim email. Draf tersimpan otomatis di perangkat Anda."
      />

      {submittedValues ? (
        <BriefSummary
          values={submittedValues}
          onEdit={() => setSubmittedValues(null)}
        />
      ) : (
        <BriefForm onSubmit={setSubmittedValues} />
      )}
    </>
  )
}
