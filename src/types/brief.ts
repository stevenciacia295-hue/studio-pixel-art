export type BriefFormValues = {
  name: string
  email: string
  whatsapp: string
  assetType: string
  style: string
  description: string
  deadline: string
  references: string
}

export type BriefField = keyof BriefFormValues

export type BriefErrors = Partial<Record<BriefField, string>>

export const emptyBriefValues: BriefFormValues = {
  name: '',
  email: '',
  whatsapp: '',
  assetType: '',
  style: '',
  description: '',
  deadline: '',
  references: '',
}
