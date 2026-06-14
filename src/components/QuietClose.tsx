import { Reveal } from './Reveal'
import { closing } from '../data/meta'

// Тихое закрытие — рекап тезиса. Без CTA, контактов и призывов.
export default function QuietClose() {
  return (
    <section className="shell">
      <div className="hairline" aria-hidden />
      <Reveal className="py-20 sm:py-28">
        <p className="eyebrow">ai-зрелость · ясно</p>
        <p className="mt-5 max-w-3xl font-display text-2xl font-medium leading-tight tracking-tight text-ink sm:text-[2rem]">
          {closing}
        </p>
      </Reveal>
    </section>
  )
}
