// Геометрия восходящей ЛЕСТНИЦЫ зрелости — сигнатура сайта. 6 ступеней L0…L5,
// высота и заливка растут с уровнем. Геометрия намеренно «лестничная» — отлична
// от воронки (Growth OS), пути-змейки (CRM) и кругового маховика (Growth-
// стратегия): у каждого сайта семьи — своя сигнатура.

export const VIEW = { w: 520, h: 376 }
export const N = 6 // L0…L5

const PAD_L = 30
const PAD_R = 30
export const BASELINE = 300
const H_MIN = 34 // высота ступени L0
const H_MAX = 246 // высота ступени L5
export const BAR_W = 50

export const DOTS_Y = 322 // ряд точек-слоёв агентности под базовой линией
export const NAME_Y = 348 // подписи коротких имён уровней

const slotW = (VIEW.w - PAD_L - PAD_R) / N

export type Step = {
  i: number // 0..5 (= номер уровня)
  cx: number // центр ступени по X
  x: number // левый край бара
  w: number // ширина бара
  h: number // высота бара
  top: number // верх бара (Y)
  cxPct: number // центр в % ширины VIEW (для HTML-оверлея)
}

export const steps: Step[] = Array.from({ length: N }, (_, i) => {
  const cx = PAD_L + slotW * (i + 0.5)
  const h = Math.round(H_MIN + (H_MAX - H_MIN) * (i / (N - 1)))
  return {
    i,
    cx,
    x: cx - BAR_W / 2,
    w: BAR_W,
    h,
    top: BASELINE - h,
    cxPct: (cx / VIEW.w) * 100,
  }
})

// Ширина слота в % — для попадаемых кнопок HTML-оверлея.
export const slotPct = (slotW / VIEW.w) * 100

// Точки-слои агентности под ступенью: count = номер уровня (L0 → 0 точек).
export function layerDots(i: number): { x: number; y: number }[] {
  if (i === 0) return []
  const gap = 9
  const startX = steps[i].cx - ((i - 1) * gap) / 2
  return Array.from({ length: i }, (_, k) => ({ x: startX + k * gap, y: DOTS_Y }))
}

// Ломаная по верхам ступеней — «маршрут наверх».
export const ridgePoints = steps.map((s) => `${s.cx.toFixed(1)},${s.top.toFixed(1)}`).join(' ')
