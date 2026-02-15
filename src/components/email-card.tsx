'use client'

import { Email } from '@/lib/types'
import { Trash2, AlertCircle, Sparkles, Mail } from 'lucide-react'
import { Button } from './ui/button'

interface EmailCardProps {
  email: Email
  onDelete: (id: string) => void
  onSpamCheck: (email: Email) => void
  onRewrite: (email: Email) => void
  aiLoading: boolean
}

export function EmailCard({ email, onDelete, onSpamCheck, onRewrite, aiLoading }: EmailCardProps) {
  return (
    <div className="group p-4 bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg hover:border-[var(--border-strong)] transition-all duration-150">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Mail size={14} className="text-[var(--text-tertiary)] flex-shrink-0" />
            <h3 className="text-sm font-medium text-[var(--text-primary)] truncate">{email.subject}</h3>
            {email.abTestVariant && (
              <span className="px-1.5 py-0.5 bg-[var(--bg-overlay)] text-[var(--text-secondary)] text-[11px] rounded flex-shrink-0">
                Variant {email.abTestVariant}
              </span>
            )}
            {email.sequenceStage > 0 && (
              <span className="px-1.5 py-0.5 bg-[var(--accent)]/10 text-[var(--accent)] text-[11px] rounded flex-shrink-0">
                Stage {email.sequenceStage}
              </span>
            )}
          </div>
          <p className="text-[13px] text-[var(--text-secondary)] mb-2 line-clamp-2">{email.body}</p>
          <div className="flex items-center gap-4 text-[12px] text-[var(--text-tertiary)]">
            <span className="truncate">To: {email.recipientName} · {email.recipientCompany}</span>
            <span className="flex-shrink-0">{email.createdAt}</span>
            <span className={`flex items-center gap-1 flex-shrink-0 ${
              email.spamScore > 5 ? 'text-[var(--color-error)]' : 'text-[var(--color-success)]'
            }`}>
              Spam: {email.spamScore}/10
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onSpamCheck(email)}
            disabled={aiLoading}
            className="h-8 w-8 p-0"
            title="Check Spam Score"
          >
            <AlertCircle size={16} />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onRewrite(email)}
            disabled={aiLoading}
            className="h-8 w-8 p-0"
            title="AI Rewrite"
          >
            <Sparkles size={16} />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onDelete(email.id)}
            className="h-8 w-8 p-0 text-[var(--color-error)] hover:text-[var(--color-error)]"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>
    </div>
  )
}