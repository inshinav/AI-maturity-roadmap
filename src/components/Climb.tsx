import { useState } from 'react'
import { AlertTriangle, Check, Lock } from 'lucide-react'
import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './Reveal'
import { transitions } from '../data/transitions'

// Узкое место двигается: навыки → данные → оркестрация/governance → доверие.
const bottlenecks = ['навыки', 'данные', 'оркестрация + governance', 'доверие + экономика']

// 05 · Как подниматься. Пять рывков, у каждого своё узкое место, критерий и ловушка.
export default function Climb() {
  const [i, setI] = useState(2) // по умолчанию — самый тяжёлый рывок, 2 → 3 (данные)
  const t = transitions[i]

  return (
    <Section id="climb">
      <SectionHeader
        index="05"
        kicker="как подниматься · переходы"
        title="Путь наверх: пять рывков, у каждого своё узкое место"
        intro="Уровни нельзя перепрыгивать — поднимаешься ровно настолько, насколько закрыл текущее узкое место. И оно двигается: сначала навыки, потом данные, потом оркестрация и governance, и только в конце — доверие и экономика."
      />

      <Reveal className="mt-10 lg:mt-14">
        {/* Селектор переходов */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Переходы между уровнями">
          {transitions.map((tr, idx) => {
            const isSel = idx === i
            return (
              <button
                key={`${tr.from}-${tr.to}`}
                type="button"
                role="tab"
                id={`climb-tab-${idx}`}
                aria-selected={isSel}
                aria-controls="climb-panel"
                onClick={() => setI(idx)}
                className={`rounded-full border px-4 py-2.5 text-left transition-colors duration-200 ${
                  isSel
                    ? 'border-blue bg-blue-deep text-white'
                    : 'border-line bg-surface text-ink hover:border-blue'
                }`}
              >
                <span className="data-mono text-sm font-semibold">
                  L{tr.from} <span className={isSel ? 'opacity-80' : 'text-ink-soft'}>→</span> L
                  {tr.to}
                </span>
                <span
                  className={`ml-2 text-xs ${isSel ? 'text-white/80' : 'text-ink-soft'}`}
                >
                  {tr.gateLabel}
                </span>
              </button>
            )
          })}
        </div>

        {/* Разбор выбранного перехода */}
        <div
          className="card mt-5 p-6 sm:p-8"
          role="tabpanel"
          id="climb-panel"
          aria-labelledby={`climb-tab-${i}`}
          aria-live="polite"
        >
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="data-mono text-lg font-semibold text-blue-deep">
              L{t.from} → L{t.to}
            </span>
            <h3 className="text-xl font-semibold text-ink">{t.title}</h3>
          </div>
          <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-ink">{t.whatChanges}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-card border border-line bg-surface-2 p-4 min-h-[6.5rem]" style={{ borderLeft: '3px solid var(--clay)' }}>
              <p className="eyebrow-sm mb-2 flex items-center gap-1.5 text-clay-deep">
                <Lock className="h-3.5 w-3.5" aria-hidden /> узкое место
              </p>
              <p className="text-[0.92rem] leading-relaxed text-ink-soft">{t.gate}</p>
            </div>
            <div className="rounded-card border border-line bg-surface-2 p-4 min-h-[6.5rem]" style={{ borderLeft: '3px solid var(--care)' }}>
              <p className="eyebrow-sm mb-2 flex items-center gap-1.5 text-care-deep">
                <Check className="h-3.5 w-3.5" aria-hidden /> готов дальше, когда
              </p>
              <p className="text-[0.92rem] leading-relaxed text-ink-soft">{t.exit}</p>
            </div>
            <div className="rounded-card border border-line bg-surface-2 p-4 min-h-[6.5rem]" style={{ borderLeft: '3px solid var(--clay-deep)' }}>
              <p className="eyebrow-sm mb-2 flex items-center gap-1.5 text-clay-deep">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden /> ловушка
              </p>
              <p className="text-[0.92rem] leading-relaxed text-ink-soft">{t.trap}</p>
            </div>
          </div>
        </div>

        {/* Узкое место двигается */}
        <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2">
          <span className="eyebrow-sm mr-1 text-ink-soft">узкое место двигается:</span>
          {bottlenecks.map((b, idx) => (
            <span key={b} className="flex items-center gap-2">
              <span className="chip">{b}</span>
              {idx < bottlenecks.length - 1 && (
                <span className="data-mono text-ink-soft" aria-hidden>
                  →
                </span>
              )}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
