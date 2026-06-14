import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { levels } from '../data/levels'
import { transitions } from '../data/transitions'
import { soft } from '../lib/motion'
import {
  VIEW,
  BASELINE,
  NAME_Y,
  steps,
  slotPct,
  layerDots,
  ridgePoints,
} from '../lib/ladderGeometry'

type Props = {
  active: number | null
  onHover?: (n: number | null) => void
  onSelect?: (n: number) => void
}

const stepsParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}
const stepIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: soft } },
}
const ridgeDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 0.5, transition: { duration: 1, ease: soft, delay: 0.4 } },
}

// Восходящая лестница уровней. Наведение/фокус ступени поднимает active вверх
// (caption живёт в Hero, как у маховика). Клик — скролл к разбору уровней.
export default function Ladder({ active, onHover, onSelect }: Props) {
  const reduce = useReducedMotion()
  const mount = reduce
    ? { animate: 'show' as const }
    : { initial: 'hidden' as const, animate: 'show' as const }

  return (
    <div className="relative w-full" style={{ aspectRatio: `${VIEW.w} / ${VIEW.h}` }}>
      <svg
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        className="absolute inset-0 h-full w-full overflow-visible"
        role="presentation"
      >
        {/* Базовая линия — «пол» лестницы */}
        <line
          x1={steps[0].x - 10}
          y1={BASELINE}
          x2={steps[steps.length - 1].x + steps[steps.length - 1].w + 10}
          y2={BASELINE}
          stroke="var(--ink)"
          strokeOpacity={0.12}
          strokeWidth={1.5}
        />

        {/* Маршрут наверх — ломаная по верхам ступеней */}
        <motion.polyline
          points={ridgePoints}
          fill="none"
          stroke="var(--blue)"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="2 5"
          variants={reduce ? undefined : ridgeDraw}
          {...(reduce ? {} : mount)}
          style={reduce ? { opacity: 0.4 } : undefined}
        />

        {/* Ступени */}
        <motion.g variants={reduce ? undefined : stepsParent} {...(reduce ? {} : mount)}>
          {steps.map((s) => {
            const lv = levels[s.i]
            const isActive = active === s.i
            const dim = active !== null && !isActive
            return (
              <motion.g key={`step-${s.i}`} variants={reduce ? undefined : stepIn}>
                <g style={{ opacity: dim ? 0.36 : 1, transition: 'opacity 0.3s' }}>
                  {/* кольцо активной ступени */}
                  {isActive && (
                    <rect
                      x={s.x - 4}
                      y={s.top - 4}
                      width={s.w + 8}
                      height={s.h + 4}
                      rx={8}
                      fill="none"
                      stroke="var(--blue)"
                      strokeWidth={1.75}
                    />
                  )}
                  {/* ступень */}
                  <rect x={s.x} y={s.top} width={s.w} height={s.h} rx={6} fill={lv.tint} />
                  {/* верхняя кромка — лёгкая «грань» */}
                  <rect x={s.x} y={s.top} width={s.w} height={3} rx={1.5} fill="var(--blue)" fillOpacity={0.55} />
                  {/* номер уровня над ступенью */}
                  <text
                    x={s.cx}
                    y={s.top - 12}
                    textAnchor="middle"
                    className="data-mono"
                    fontSize={13}
                    fontWeight={isActive ? 700 : 500}
                    fill={isActive ? 'var(--ink)' : 'var(--ink-soft)'}
                  >
                    L{s.i}
                  </text>
                  {/* точки-слои агентности */}
                  {layerDots(s.i).map((d, k) => (
                    <circle
                      key={k}
                      cx={d.x}
                      cy={d.y}
                      r={2.6}
                      fill="var(--blue)"
                      fillOpacity={isActive ? 0.95 : 0.5}
                    />
                  ))}
                  {/* короткое имя уровня */}
                  <text
                    x={s.cx}
                    y={NAME_Y}
                    textAnchor="middle"
                    fontSize={9}
                    fill={isActive ? 'var(--ink)' : 'var(--ink-soft)'}
                  >
                    {lv.name}
                  </text>
                </g>
              </motion.g>
            )
          })}
        </motion.g>

        {/* Узкое место перехода — clay-сегмент от предыдущей ступени к активной */}
        {active !== null && active > 0 && (
          <GateMark from={active - 1} to={active} />
        )}
      </svg>

      {/* HTML-оверлей: фокусируемые кнопки на каждую ступень (тап-таргет на слот) */}
      <div className="absolute inset-0">
        {steps.map((s) => {
          const lv = levels[s.i]
          const isActive = active === s.i
          const topPct = (32 / VIEW.h) * 100
          const heightPct = ((NAME_Y + 8 - 32) / VIEW.h) * 100
          return (
            <button
              key={`btn-${s.i}`}
              type="button"
              aria-label={lv.full}
              aria-pressed={isActive}
              onMouseEnter={() => onHover?.(s.i)}
              onMouseLeave={() => onHover?.(null)}
              onFocus={() => onHover?.(s.i)}
              onClick={() => onSelect?.(s.i)}
              className="absolute -translate-x-1/2 rounded-md"
              style={{
                left: `${s.cxPct}%`,
                top: `${topPct}%`,
                width: `${slotPct}%`,
                height: `${heightPct}%`,
              }}
            />
          )
        })}
      </div>

      <span className="sr-only">
        Лестница AI-зрелости: шесть восходящих ступеней от Уровня 0 (ИИ нет) до Уровня 5
        (автономный). Высота и заливка ступени, а также число точек-слоёв агентности под ней растут
        с уровнем.
      </span>
    </div>
  )
}

// Clay-сегмент «подъёма» с подписью узкого места — рисуется между двумя ступенями.
function GateMark({ from, to }: { from: number; to: number }) {
  const a = steps[from]
  const b = steps[to]
  const label = transitions[to - 1]?.gateLabel ?? ''
  const midX = (a.cx + b.cx) / 2
  const midY = (a.top + b.top) / 2
  const angle = (Math.atan2(b.top - a.top, b.cx - a.cx) * 180) / Math.PI
  return (
    <g>
      <line
        x1={a.cx}
        y1={a.top}
        x2={b.cx}
        y2={b.top}
        stroke="var(--clay)"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      {/* наконечник к верхней ступени */}
      <path
        d="M -5 -4 L 5 0 L -5 4 Z"
        fill="var(--clay)"
        transform={`translate(${b.cx} ${b.top}) rotate(${angle})`}
      />
      {/* ярлык узкого места */}
      <text
        x={midX}
        y={midY - 10}
        textAnchor="middle"
        className="data-mono"
        fontSize={9.5}
        fontWeight={600}
        fill="var(--clay-deep)"
      >
        ↑ {label}
      </text>
    </g>
  )
}
