import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Stagger, StaggerItem } from './Reveal'
import LayerDots from './LayerDots'
import { levels } from '../data/levels'

// 03 · Пять уровней (плюс L0 — старт). Карточки от ручного к автономному.
export default function Levels() {
  return (
    <Section id="levels">
      <SectionHeader
        index="03"
        kicker="лестница · уровни"
        title="Пять уровней — от ассистента к агентам"
        intro="От «руками через чат» до agent-first, где цель ставится на уровне исхода. Под каждым уровнем — сколько слоёв агентности горит и что нужно заработать, чтобы на него подняться."
      />

      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {levels.map((lv) => (
          <StaggerItem key={lv.n} className="h-full">
            <div className="card flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <span
                  className="data-mono inline-flex h-10 w-10 items-center justify-center rounded-xl text-base font-semibold"
                  style={{ background: lv.tint, color: lv.light ? '#fff' : 'var(--ink)' }}
                >
                  L{lv.n}
                </span>
                <span className="flex items-center gap-2">
                  <LayerDots count={lv.layers} />
                  <span className="data-mono text-xs text-ink-soft">{lv.layers}/5</span>
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">{lv.full}</h3>
              <p className="mt-2 flex-1 text-[0.96rem] leading-relaxed text-ink-soft">
                {lv.essence}
              </p>

              <p className="mt-4 border-t border-line pt-3 text-[0.85rem] leading-relaxed">
                {lv.gate ? (
                  <span className="text-clay-deep">
                    <span className="data-mono mr-1">↑</span>
                    чтобы дойти: {lv.gate}
                  </span>
                ) : (
                  <span className="text-ink-soft">
                    <span className="data-mono mr-1">·</span>
                    старт пути — ИИ ещё не участвует
                  </span>
                )}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
