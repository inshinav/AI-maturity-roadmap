import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Ladder from './Ladder'
import { hero } from '../data/meta'
import { levels } from '../data/levels'
import { soft } from '../lib/motion'

export default function Hero() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)
  const lv = active !== null ? levels[active] : null

  const goToLevels = () => {
    const el = document.getElementById('levels')
    el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <header className="relative overflow-hidden">
      <div className="paper-grain absolute inset-0" aria-hidden />
      {/* Мягкое свечение за лестницей — характер, не декор */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-6%] top-[2%] h-[520px] w-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, var(--glow-trust), var(--glow-outcome), transparent)',
        }}
      />

      <div className="shell relative">
        <div className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:py-24">
          {/* Тезис */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: soft, delay: 0.3 }}
          >
            <p className="eyebrow mb-6">{hero.eyebrow}</p>
            <h1 className="text-[clamp(2.2rem,5.2vw,3.7rem)] font-semibold leading-[1.02]">
              <span>Уровень нельзя купить.</span>
              <br />
              <span>
                Его <span className="text-blue-deep">зарабатывают</span>{' '}
                <span className="text-care-deep">готовностью</span>.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">{hero.lead}</p>
            <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">{hero.sub}</p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={goToLevels}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-blue-deep px-5 py-3 text-sm font-medium text-white shadow-btn transition-transform duration-300 ease-soft hover:-translate-y-0.5"
              >
                {hero.scrollHint}
                <ArrowDown
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </button>
              <span className="data-mono text-xs text-ink-soft">
                5 уровней · 4 функции · от ассистента к агентам
              </span>
            </div>
          </motion.div>

          {/* Сигнатура — лестница */}
          <div className="mx-auto w-full max-w-[520px]">
            <Ladder active={active} onHover={setActive} onSelect={goToLevels} />
            <p className="mt-3 min-h-[3.5rem] text-center text-sm text-ink-soft" aria-live="polite">
              {lv ? (
                <span>
                  <span className="data-mono mr-1 text-ink">{`L${lv.n}`}</span>
                  <span className="font-medium text-ink">{lv.name}</span> — {lv.essence}
                  {lv.gate && (
                    <span className="mt-1 block text-xs text-clay-deep">
                      чтобы подняться: {lv.gate}
                    </span>
                  )}
                </span>
              ) : (
                hero.ladderCaption
              )}
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
