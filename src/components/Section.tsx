import type { ReactNode } from 'react'

type Props = {
  id?: string
  children: ReactNode
  className?: string
  /** тонкая линия-разделитель сверху */
  divided?: boolean
}

// Структурная обёртка секции: единый ритм отступов + хайрлайн.
// Скролл-ревилы — на внутренних компонентах (SectionHeader / Reveal / Stagger).
export default function Section({ id, children, className = '', divided = true }: Props) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="shell">
        {divided && <div className="hairline" aria-hidden />}
        <div className="py-16 sm:py-20 lg:py-24">{children}</div>
      </div>
    </section>
  )
}
