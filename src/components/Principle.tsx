import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Stagger, StaggerItem } from './Reveal'
import { layers } from '../data/layers'

// 02 · Рамка: уровень не покупают, его зарабатывают. Линза — 5 слоёв агентности.
export default function Principle() {
  return (
    <Section id="principle">
      <SectionHeader
        index="02"
        kicker="рамка · слои агентности"
        title="Уровень — это не подписка на ИИ, а сколько он умеет сам"
        intro="Уровень = сколько из пяти слоёв агентности устойчиво работает в проде, а не сколько у нас лицензий. Каждый следующий уровень зажигает на один слой больше. Поэтому перепрыгнуть нельзя: команда с одним слоем, купившая «агента», получит тот же слой — только дороже."
      />

      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-14 lg:grid-cols-5">
        {layers.map((layer) => (
          <StaggerItem key={layer.n} className="h-full">
            <div className="card flex h-full flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="data-mono text-2xl font-semibold text-blue-deep">{layer.n}</span>
                <span className="chip">L{layer.unlock}+</span>
              </div>
              <h3 className="mt-4 text-[1.02rem] font-semibold leading-snug text-ink">
                {layer.name}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{layer.blurb}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-soft">
        Читай так: на каждом уровне горят все слои до его номера включительно. Чип «L3+» —
        слой начинает устойчиво работать с третьего уровня и выше.
      </p>
    </Section>
  )
}
