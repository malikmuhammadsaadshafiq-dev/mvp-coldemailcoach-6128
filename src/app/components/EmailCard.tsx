'use client'

import { useState } from 'react'

type Email = {
  id: string
  recipientName: string
  recipientEmail: string
  company: string
  subject: string
  body: string
  status: string
  spamScore: number
  createdAt: string
  followUpStage: number
  lastActivity: string
}

export function EmailCard({ 
  email, 
  onDelete, 
  onRewrite, 
  onFollowUp,
  isDeleting,
  isRewriting
}: { 
  email: Email
  onDelete: () => void
  onRewrite: () => void
  onFollowUp: () => void
  isDeleting: boolean
  isRewriting: boolean
}) {
  const getSpamColor = (score: number) => {
    if (score <= 3) return 'text-[var(--color-success)] bg-[var(--color-success)]/10'
    if (score <= 6) return 'text-[var(--color-warning)] bg-[var(--color-warning)]/10'
    return 'text-[var(--color-error)] bg-[var(--color-error)]/10'
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'replied': return 'text-[var(--color-success)] bg-[var(--color-success)]/10'
      case 'opened': return 'text-[var(--accent)] bg-[var(--accent)]/10'
      case 'bounced': return 'text-[var(--color-error)] bg-[var(--color-error)]/10'
      default: return 'text-[var(--text-secondary)] bg-[var(--bg-hover)]'
    }
  }

  return (
    <div 
      className={`bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 transition-all duration-300 ${isDeleting ? 'opacity-0 scale-95' : 'opacity-100'}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="min-w-0">
          <h3 className="text-[14px] font-medium truncate pr-2">{email.recipientName || email.recipientEmail}</h3>
          <p className="text-[12px] text-[var(--text-secondary)] truncate">{email.company}</p>
        </div>
        <span className={`text-[11px] px-2 py-1 rounded-full font-medium uppercase tracking-wide ${getStatusColor(email.status)}`}>
          {email.status}
        </span>
      </div>

      <p className="text-[13px] font-medium text-[var(--text-primary)] mb-1 line-clamp-1">{email.subject}</p>
      
      <div className="text-[13px] text-[var(--text-secondary)] mb-4 line-clamp-2">
        {email.body}
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className={`text-[11px] px-2 py-1 rounded-md font-medium ${getSpamColor(email.spamScore)}`}>
          Spam: {email.spamScore}/10
        </span>
        {email.followUpStage > 0 && (
          <span className="text-[11px] px-2 py-1 rounded-md bg-[var(--bg-hover)] text-[var(--text-secondary)]">
            FU-{email.followUpStage}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={onRewrite}
          disabled={isRewriting}
          className="flex-1 h-7 text-[12px] font-medium bg-[var(--bg-hover)] hover:bg-[var(--bg-active)] text-[var(--text-primary)] rounded-md transition-colors disabled:opacity-50 flex items-center justify-center gap-1"
        >
          {isRewriting ? (
            <span className="w-3 h-3 border-2 border-[var(--text-secondary)] border-t-transparent rounded-full animate-spin" />
          ) : (
            'Rewrite'
          )}
        </button>
        <button
          onClick={onFollowUp}
          className="flex-1 h-7 text-[12px] font-medium bg-[var(--bg-hover)] hover:bg-[var(--bg-active)] text-[var(--text-primary)] rounded-md transition-colors"
        >
          Follow-up
        </button>
        <button
          onClick={onDelete}
          className="h-7 w-7 flex items-center justify-center text-[var(--color-error)] hover:bg-[var(--color-error)]/10 rounded-md transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>
    </div>
  )
}