import { useLang } from '../i18n'
import { Reveal } from './ui'

function Entry({
  period,
  title,
  organisation,
  detail,
  accent,
}: {
  period: string
  title: string
  organisation: string
  detail?: string
  accent: 'navy' | 'forest'
}) {
  return (
    <div className="group relative grid gap-2 pb-9 pl-8 last:pb-0 sm:grid-cols-[8.5rem_1fr] sm:gap-6 sm:pl-0">
      <span
        aria-hidden="true"
        className={`absolute top-2 left-0 h-2 w-2 rounded-full border transition-colors sm:top-2.5 sm:left-[8.9rem] ${
          accent === 'navy'
            ? 'border-navy/40 bg-ivory group-hover:border-navy group-hover:bg-navy'
            : 'border-forest/50 bg-ivory group-hover:border-forest group-hover:bg-forest'
        }`}
      />
      <span
        aria-hidden="true"
        className="absolute top-6 bottom-0 left-[3.5px] w-px bg-navy/12 sm:left-[9.4rem] sm:group-last:hidden"
      />
      <span className="font-serif text-[0.9375rem] tracking-wide text-gold sm:text-right sm:pr-8">{period}</span>
      <div className="sm:pl-4">
        <h3 className="text-lg leading-snug text-navy">{title}</h3>
        <p className="mt-1 text-[0.875rem] text-charcoal/65">{organisation}</p>
        {detail && <p className="mt-2 text-[0.875rem] leading-relaxed text-charcoal/55">{detail}</p>}
      </div>
    </div>
  )
}

export default function AcademicProfile() {
  const { cv, t } = useLang()
  const { positions, researchStays, timeline } = cv

  return (
    <section id="profile" className="bg-white" aria-labelledby="profile-title">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-navy/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label mb-4 text-gold">{t.profile.eyebrow}</p>
              <h2 id="profile-title" className="max-w-2xl text-3xl leading-[1.15] text-navy sm:text-4xl lg:text-[2.75rem]">
                {t.profile.title}
              </h2>
            </div>
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-charcoal/60">
              {t.profile.intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <h3 className="label mb-8 flex items-center gap-3 text-forest">
                <span className="h-px w-8 bg-forest/40" aria-hidden="true" />
                {t.profile.positions}
              </h3>
            </Reveal>
            <ol>
              {positions.map((item, index) => (
                <Reveal as="li" key={item.title + item.period} delay={index * 40}>
                  <Entry {...item} accent="forest" />
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <Reveal>
              <h3 className="label mb-8 flex items-center gap-3 text-navy">
                <span className="h-px w-8 bg-navy/25" aria-hidden="true" />
                {t.profile.degrees}
              </h3>
            </Reveal>
            <ol>
              {timeline.map((item, index) => (
                <Reveal as="li" key={item.title + item.period} delay={index * 40}>
                  <Entry {...item} accent="navy" />
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-16 border-t border-navy/12 pt-10">
          <Reveal>
            <h3 className="label mb-6 flex items-baseline gap-2 text-forest">
              {t.profile.stays}
              <span className="text-charcoal/35">({researchStays.length})</span>
            </h3>
          </Reveal>
          <ol className="grid gap-x-14 gap-y-6 sm:grid-cols-2">
            {researchStays.map((stay, index) => (
              <Reveal as="li" key={`${stay.year}-${index}`} delay={Math.min(index, 6) * 25}>
                <article className="border-b border-navy/10 pb-5">
                  <p className="flex items-baseline gap-3">
                    <span className="font-serif text-[0.9375rem] text-gold">{stay.year}</span>
                    <span className="label text-[0.5625rem] text-charcoal/40">{stay.period}</span>
                  </p>
                  <h4 className="mt-1.5 text-[0.9375rem] leading-snug text-navy">{stay.title}</h4>
                  <p className="mt-1 text-[0.8125rem] leading-relaxed text-charcoal/55">{stay.place}</p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
