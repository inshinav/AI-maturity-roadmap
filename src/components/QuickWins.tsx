import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Stagger, StaggerItem } from './Reveal'
import { quickwins, quickwinsLead } from '../data/quickwins'

// 06 · Первые 90 дней. Быстрый эффект + фундамент под следующий уровень.
export default function QuickWins() {
  return (
    <Section id="quickwins">
      <SectionHeader
        index="06"
        kicker="первые 90 дней"
        title="Куда бьём первым"
        intro={quickwinsLead}
      />

      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14">
        {quickwins.map((q) => (
          <StaggerItem key={q.n} className="h-full">
            <div className="card flex h-full gap-5 p-6">
              <span className="data-mono text-2xl font-semibold text-blue-deep">{q.n}</span>
              <div className="flex flex-1 flex-col">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-[1.05rem] font-semibold leading-snug text-ink">{q.title}</h3>
                  <span className="chip shrink-0 border-care text-care-deep">{q.builds}</span>
                </div>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">{q.body}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
