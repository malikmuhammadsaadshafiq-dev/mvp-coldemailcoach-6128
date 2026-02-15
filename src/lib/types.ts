export interface Email {
  id: string
  subject: string
  body: string
  recipientName: string
  recipientCompany: string
  status: 'draft' | 'sent' | 'opened' | 'replied' | 'bounced'
  spamScore: number
  createdAt: string
  sequenceStage: number
  abTestVariant?: 'A' | 'B'
  openRate?: number
  replyRate?: number
}