import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import FormField from './FormField'
import PixelPanel from './PixelPanel'
import { clearBriefDraft, loadBriefDraft, saveBriefDraft } from '../lib/storage'
import { hasValidationErrors, validateBrief } from '../lib/validation'
import {
  emptyBriefValues,
  type BriefErrors,
  type BriefField,
  type BriefFormValues,
} from '../types/brief'

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

type BriefFormProps = {
  initialValues?: BriefFormValues
  onSubmit: (values: BriefFormValues) => void
}

const fieldClass =
  'w-full border-2 border-ink-800 bg-ink-950 px-3 py-3 text-sm text-white placeholder:text-slate-400 aria-[invalid=true]:border-accent-400'

export default function BriefForm({
  initialValues,
  onSubmit,
}: BriefFormProps) {
  const [values, setValues] = useState<BriefFormValues>(() => ({
    ...emptyBriefValues,
    ...(loadBriefDraft() ?? {}),
    ...(initialValues ?? {}),
  }))
  const [errors, setErrors] = useState<BriefErrors>({})
  const fieldRefs = useRef<Partial<Record<BriefField, FieldElement | null>>>({})

  useEffect(() => {
    saveBriefDraft(values)
  }, [values])

  const handleChange = (field: BriefField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current,
    )
  }

  const describedBy = (field: BriefField) =>
    errors[field] ? `${field}-error` : undefined

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validateBrief(values)
    setErrors(nextErrors)

    if (hasValidationErrors(nextErrors)) {
      const firstInvalidField = (Object.keys(nextErrors) as BriefField[])[0]
      if (firstInvalidField) {
        fieldRefs.current[firstInvalidField]?.focus()
      }
      return
    }

    onSubmit(values)
  }

  const handleClearDraft = () => {
    clearBriefDraft()
    setValues({ ...emptyBriefValues })
    setErrors({})
  }

  return (
    <PixelPanel className="p-6 sm:p-8">
      <form noValidate onSubmit={handleSubmit} className="space-y-6">
        <FormField label="Nama atau nama studio" htmlFor="brief-name" error={errors.name}>
          <input
            id="brief-name"
            ref={(element) => {
              fieldRefs.current.name = element
            }}
            type="text"
            autoComplete="name"
            required
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            onChange={(event) => handleChange('name', event.target.value)}
            className={fieldClass}
          />
        </FormField>

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField label="Email" htmlFor="brief-email" error={errors.email}>
            <input
              id="brief-email"
              ref={(element) => {
                fieldRefs.current.email = element
              }}
              type="email"
              autoComplete="email"
              required
              value={values.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy('email')}
              onChange={(event) => handleChange('email', event.target.value)}
              className={fieldClass}
            />
          </FormField>

          <FormField
            label="WhatsApp (opsional)"
            htmlFor="brief-whatsapp"
            error={errors.whatsapp}
          >
            <input
              id="brief-whatsapp"
              ref={(element) => {
                fieldRefs.current.whatsapp = element
              }}
              type="tel"
              placeholder="Nomor WhatsApp aktif"
              value={values.whatsapp}
              aria-invalid={Boolean(errors.whatsapp)}
              aria-describedby={describedBy('whatsapp')}
              onChange={(event) => handleChange('whatsapp', event.target.value)}
              className={fieldClass}
            />
          </FormField>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            label="Jenis aset"
            htmlFor="brief-asset-type"
            error={errors.assetType}
          >
            <select
              id="brief-asset-type"
              ref={(element) => {
                fieldRefs.current.assetType = element
              }}
              required
              value={values.assetType}
              aria-invalid={Boolean(errors.assetType)}
              aria-describedby={describedBy('assetType')}
              onChange={(event) => handleChange('assetType', event.target.value)}
              className={fieldClass}
            >
              <option value="">Pilih jenis aset</option>
              <option value="Sprite karakter">Sprite karakter</option>
              <option value="Tiles lingkungan">Tiles lingkungan</option>
              <option value="UI dan item">UI dan item</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </FormField>

          <FormField label="Gaya visual (opsional)" htmlFor="brief-style">
            <input
              id="brief-style"
              ref={(element) => {
                fieldRefs.current.style = element
              }}
              type="text"
              placeholder="Gaya visual yang diinginkan"
              value={values.style}
              onChange={(event) => handleChange('style', event.target.value)}
              className={fieldClass}
            />
          </FormField>
        </div>

        <FormField
          label="Deskripsi kebutuhan"
          htmlFor="brief-description"
          error={errors.description}
        >
          <textarea
            id="brief-description"
            ref={(element) => {
              fieldRefs.current.description = element
            }}
            rows={5}
            required
            minLength={20}
            placeholder="Ceritakan kebutuhan aset, konteks game, dan hasil yang diharapkan."
            value={values.description}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={describedBy('description')}
            onChange={(event) => handleChange('description', event.target.value)}
            className={fieldClass}
          />
        </FormField>

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField label="Target waktu (opsional)" htmlFor="brief-deadline">
            <input
              id="brief-deadline"
              ref={(element) => {
                fieldRefs.current.deadline = element
              }}
              type="text"
              placeholder="Target waktu pengerjaan"
              value={values.deadline}
              onChange={(event) => handleChange('deadline', event.target.value)}
              className={fieldClass}
            />
          </FormField>

          <FormField label="Referensi (opsional)" htmlFor="brief-references">
            <input
              id="brief-references"
              ref={(element) => {
                fieldRefs.current.references = element
              }}
              type="text"
              placeholder="Tautan referensi jika ada"
              value={values.references}
              onChange={(event) => handleChange('references', event.target.value)}
              className={fieldClass}
            />
          </FormField>
        </div>

        <div className="flex flex-wrap items-center gap-4 border-t-2 border-ink-800 pt-6">
          <button type="submit" className="pixel-button pixel-button--primary">
            Kirim brief
          </button>
          <button
            type="button"
            onClick={handleClearDraft}
            className="text-sm font-bold text-pixel-300 underline decoration-2 underline-offset-4"
          >
            Hapus draf
          </button>
          <p role="status" className="text-xs text-slate-300">
            Draf tersimpan otomatis di perangkat ini.
          </p>
        </div>
      </form>
    </PixelPanel>
  )
}
