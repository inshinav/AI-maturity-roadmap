import { useState } from 'react'
import { BarChart3, Boxes, Megaphone, PenTool, type LucideIcon } from 'lucide-react'
import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './Reveal'
import LayerDots from './LayerDots'
import { funcs, matrix, type FuncKey, type IconKey } from '../data/matrix'
import { levels } from '../data/levels'

const iconFor: Record<IconKey, LucideIcon> = {
  megaphone: Megaphone,
  boxes: Boxes,
  chart: BarChart3,
  pen: PenTool,
}

// Колонки матрицы — уровни L1…L5 (L0 = «ИИ нет», в матрице функций нет смысла).
const cols = levels.slice(1)

type Sel = { fn: FuncKey; li: number }

// 04 · Интерактивная матрица: 4 функции × 5 уровней. Клетка → панель с сутью
// уровня для функции и иллюстрацией в контексте Ясно.
export default function Matrix() {
  const [sel, setSel] = useState<Sel>({ fn: 'marketing', li: 2 })

  const selFunc = funcs.find((f) => f.key === sel.fn)!
  const selLevel = cols[sel.li]
  const selCell = matrix[sel.fn][sel.li]

  return (
    <Section id="matrix">
      <SectionHeader
        index="04"
        kicker="матрица · 4 функции × 5 уровней"
        title="Как один и тот же уровень выглядит в каждой функции"
        intro="Зрелость неравномерна: маркетинг может быть на 4, аналитика на 2 — это норма. Наведи или выбери клетку: что значит уровень для функции и как он выглядит на примере Ясно. Заливка плотнее — уровень выше."
      />

      <Reveal className="mt-10 lg:mt-14">
        {/* Сетка прокручивается по горизонтали на узких экранах */}
        <div className="-mx-2 overflow-x-auto px-2 pb-2">
          <div className="min-w-[680px]">
            {/* Шапка: угол + 5 уровней */}
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: 'minmax(132px,1.1fr) repeat(5, minmax(108px,1fr))' }}
            >
              <div className="flex items-end pb-1">
                <span className="eyebrow-sm">функция / уровень</span>
              </div>
              {cols.map((lv) => (
                <div key={lv.n} className="flex items-center gap-2 pb-1">
                  <span
                    className="h-3 w-3 rounded-[4px]"
                    style={{ background: lv.tint }}
                    aria-hidden
                  />
                  <span className="data-mono text-sm font-semibold text-ink">L{lv.n}</span>
                  <span className="text-xs text-ink-soft">{lv.name}</span>
                </div>
              ))}

              {/* Строки функций */}
              {funcs.map((fn) => {
                const Icon = iconFor[fn.icon]
                return (
                  <div key={fn.key} className="contents">
                    <div className="flex items-center gap-2.5 py-1">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-blue-deep">
                        <Icon className="h-[18px] w-[18px]" aria-hidden />
                      </span>
                      <span className="text-[0.95rem] font-semibold leading-tight text-ink">
                        {fn.label}
                      </span>
                    </div>

                    {cols.map((lv, li) => {
                      const cell = matrix[fn.key][li]
                      const isSel = sel.fn === fn.key && sel.li === li
                      return (
                        <button
                          key={lv.n}
                          type="button"
                          aria-pressed={isSel}
                          aria-label={`${fn.label}, ${lv.full}: ${cell.short}`}
                          onMouseEnter={() => setSel({ fn: fn.key, li })}
                          onFocus={() => setSel({ fn: fn.key, li })}
                          onClick={() => setSel({ fn: fn.key, li })}
                          className={`min-h-[58px] rounded-xl border px-3 py-2.5 text-left text-[0.82rem] font-medium leading-snug transition-[transform,box-shadow] duration-200 ease-soft hover:-translate-y-0.5 ${
                            isSel
                              ? 'border-blue ring-2 ring-blue'
                              : 'border-transparent hover:border-line'
                          }`}
                          style={{
                            background: lv.tint,
                            color: lv.light ? '#fff' : 'var(--ink)',
                          }}
                        >
                          {cell.short}
                        </button>
                      )
                    })}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <p className="mt-2 text-center text-xs text-ink-soft sm:hidden" aria-hidden>
          ← листай матрицу →
        </p>

        {/* Панель разбора выбранной клетки */}
        <div
          className="card mt-5 p-6"
          role="status"
          aria-live="polite"
          style={{ borderLeft: `3px solid ${selLevel.tint}` }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow-sm text-ink">
              {selFunc.label}
              <span className="mx-2 opacity-40">·</span>
              <span className="text-blue-deep">{selLevel.full}</span>
            </p>
            <span className="flex items-center gap-2">
              <LayerDots count={selLevel.layers} />
              <span className="data-mono text-xs text-ink-soft">{selLevel.layers}/5 слоёв</span>
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-[1.05rem] font-medium leading-relaxed text-ink">
            {selCell.detail}
          </p>
          <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-ink-soft">
            <span className="chip mr-2 align-middle">пример · ясно</span>
            {selCell.example}
          </p>
        </div>
      </Reveal>
    </Section>
  )
}
