import type { ReactNode } from 'react'

interface CardProps {
  title?: string
  rightSlot?: ReactNode
  children: ReactNode
}

export function Card({ title, rightSlot, children }: CardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {(title || rightSlot) && (
        <header className="mb-4 flex items-center justify-between gap-3">
          {title ? <h2 className="text-lg font-semibold text-slate-900">{title}</h2> : <span />}
          {rightSlot}
        </header>
      )}
      {children}
    </section>
  )
}
