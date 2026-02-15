'use client'

export function Skeleton() {
  return (
    <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 animate-pulse">
      <div className="flex items-start justify-between mb-3">
        <div className="w-2/3">
          <div className="h-4 bg-[var(--bg-hover)] rounded w-3/4 mb-2" />
          <div className="h-3 bg-[var(--bg-hover)] rounded w-1/2" />
        </div>
        <div className="h-5 bg-[var(--bg-hover)] rounded-full w-16" />
      </div>
      <div className="h-4 bg-[var(--bg-hover)] rounded w-full mb-2" />
      <div className="h-3 bg-[var(--bg-hover)] rounded w-full mb-4" />
      <div className="flex gap-2">
        <div className="h-7 bg-[var(--bg-hover)] rounded flex-1" />
        <div className="h-7 bg-[var(--bg-hover)] rounded flex-1" />
        <div className="h-7 bg-[var(--bg-hover)] rounded w-7" />
      </div>
    </div>
  )
}