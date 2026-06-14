type Props = {
  /** сколько слоёв агентности горит */
  count: number
  total?: number
}

// Ряд точек: сколько из 5 слоёв агентности активно на уровне. Общий для
// карточек уровней и панели матрицы.
export default function LayerDots({ count, total = 5 }: Props) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: i < count ? 'var(--blue)' : 'var(--line)' }}
        />
      ))}
    </span>
  )
}
