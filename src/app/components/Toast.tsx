'use client'

import { useEffect } from 'react'

export function Toast({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border animate-in slide-in-from-bottom-2 ${type === 'success' ? 'bg-[var(--bg-raised)] border-[var(--color-success)]/30 text-[var(--color-success)]' : 'bg-[var(--bg-raised)] border-[var(--color-error)]/30 text-[var(--color-error)]'}`}>
      <span className="text-[13px] font-medium">{message}</span>
      <button onClick={onClose} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  )
}