import { AlertTriangle } from 'lucide-react'
import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Stagger, StaggerItem } from './Reveal'
import { pitfalls, pitfallsLead } from '../data/pitfalls'

// 07 · Ловушки восхождения. Тон clay (трение), скупо.
export default function Pitfalls() {
  return (
    <Section id="pitfalls">
      <SectionHeader
        index="07"
        kicker="ловушки"
        title="Четыре способа обмануть себя по дороге наверх"
        intro={pitfallsLead}
      />

      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {pitfalls.map((p) => (
          <StaggerItem key={p.title} className="h-full">
            <div
              className="card h-full p-6"
              style={{ borderTop: '3px solid var(--clay)' }}
            >
              <p className="mb-3 flex items-center gap-2 text-clay-deep">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden />
                <span className="text-[1.02rem] font-semibold leading-snug">{p.title}</span>
              </p>
              <p className="text-[0.94rem] leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
