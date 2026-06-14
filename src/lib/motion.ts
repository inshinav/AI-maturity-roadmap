import type { Variants } from 'framer-motion'

// Дисциплинированный язык движения — одна семья с Growth OS, CRM и Growth-
// стратегией. Перебор анимации читается как AI-генерация. prefers-reduced-motion
// гасится глобально через <MotionConfig reducedMotion="user"> и в каждом
// reveal-компоненте отдельно (статичный финальный кадр).

// Мягкий «бумажный» easing — тот же, что в transitionTimingFunction.soft.
export const soft = [0.22, 1, 0.36, 1] as [number, number, number, number]

// Один сильный fade + small-y. Без параллакса-ради-параллакса.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: soft } },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: soft } },
}

// Контейнер для stagger дочерних элементов.
export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

// whileInView — один раз, чуть раньше центра экрана.
export const viewportOnce = { once: true, margin: '-12% 0px -12% 0px' } as const
